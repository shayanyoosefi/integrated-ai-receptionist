from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions,generics
from retell import Retell
from django.conf import settings
import json
from django.http import JsonResponse
from django.db import transaction
from apps.calls.permissions import IsAgentCreatedOrAssigned
from .models import Agent, AgentPromptSettings, Call
from apps.accounts.models import Role, User
import dataclasses
from .serializers import AgentSerializer, CallSerializer
from django.db.models import Q

class AgentListView(generics.ListAPIView):
    serializer_class = AgentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        all_requested = self.request.query_params.get("all", "false").lower() == "true"

        if all_requested and user.has_role("Admin"):
            return Agent.objects.all()
        
        created_agents = Agent.objects.filter(created_by=user)

        assigned_agent = Agent.objects.filter(pk=user.agent_id) if user.agent_id else Agent.objects.none()

        return (created_agents | assigned_agent).distinct()


class CreateWebCallAPIView(APIView):
    # Allow both authenticated and unauthenticated users
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        user = request.user
        requested_agent_id = request.data.get("agent_id")

        agent_id = None

        if user.is_authenticated:
            # --- Case 1: Client role ---
            if user.has_role("Client"):
                if user.agent:  # client has fixed assigned agent
                    agent_id = user.agent.agent_id
                else:
                    return Response(
                        {"error": "Client has no assigned agent."},
                        status=status.HTTP_400_BAD_REQUEST
                    )
            # --- Case 2: Admin or Sales-Agent ---
            elif user.has_any_role(["Admin", "Sales-Agent"]) and requested_agent_id:
                try:
                    agent = Agent.objects.get(agent_id=requested_agent_id)
                    # Check ownership: created_by user OR assigned to this user
                    if agent.created_by_id == user.id or agent in user.agents_created.all():
                        agent_id = agent.agent_id
                    else:
                        # not owned -> fallback
                        agent_id = settings.RETELL_AGENT_ID
                except Agent.DoesNotExist:
                    agent_id = settings.RETELL_AGENT_ID
            
            # --- Case 3: Other authenticated users ---
            else:
                agent_id = settings.RETELL_AGENT_ID
            
        if not agent_id:
            return Response(
                {"error": "No agent available."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            # Initialize Retell client with API key from settings
            client = Retell(api_key=settings.RETELL_API_KEY)

            # Create web call using the resolved agent_id
            web_call_response = client.call.create_web_call(agent_id=agent_id)

            return Response({
                "call_type": "web_call",
                "access_token": web_call_response.access_token,
                "call_id": web_call_response.call_id,
                "agent_id": web_call_response.agent_id,
                "agent_version": getattr(web_call_response, "agent_version", 1),
                "call_status": getattr(web_call_response, "call_status", "registered")
            }, status=status.HTTP_200_OK)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        

class AgentDetailView(APIView):
    permission_classes = [permissions.IsAuthenticated,IsAgentCreatedOrAssigned]

    def get(self, request):
        user = request.user
        agent_id_param = request.query_params.get("agent_id")

        # If agent_id is provided in query, validate ownership
        if agent_id_param:
            try:
                # Only fetch the agent once
                agent = Agent.objects.select_related('created_by').get(agent_id=agent_id_param)
            except Agent.DoesNotExist:
                return Response(
                    {"error": "Agent not found."},
                    status=404
                )

            # Check object-level permission
            if not IsAgentCreatedOrAssigned().has_object_permission(request, self, agent):
                return Response(
                    {"error": "You do not have permission to view this agent."},
                    status=403
                )
        else:
            # Fall back to the user's assigned agent
            if not hasattr(user, "agent") or not user.agent:
                return Response(
                    {"error": "User does not have an assigned agent."},
                    status=400
                )
            agent = user.agent

        client = Retell(api_key=settings.RETELL_API_KEY)

        try:
            agent_response = client.agent.retrieve(agent_id=agent.agent_id)
            # convert to dict
            agent_data = agent_response.__dict__  # or agent_response.to_dict() if the SDK provides it

            # add phone number
            agent_data["agent_phone"] = agent.phone_number
            return Response(agent_data, status=200)
        except Exception as e:
            return Response(
                {"error": f"Failed to retrieve agent: {str(e)}"},
                status=500
            )

class LLMDetailView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        agent_id_param = request.query_params.get("agent_id")

        # Step 0: Get the agent, validating ownership if agent_id is provided
        if agent_id_param:
            try:
                agent = Agent.objects.get(
                    agent_id=agent_id_param
                )
                # Check if user is allowed
                if agent.created_by != user and getattr(user, "agent", None) != agent:
                    return Response(
                        {"error": "Agent not found or you do not have permission to view it."},
                        status=403
                    )
            except Agent.DoesNotExist:
                return Response(
                    {"error": "Agent not found"},
                    status=403
                )
        else:
            if not hasattr(user, "agent") or not user.agent:
                return Response(
                    {"error": "User does not have an assigned agent."},
                    status=400
                )
            agent = user.agent

        client = Retell(api_key=settings.RETELL_API_KEY)

        try:
            # Step 1: Fetch agent details
            agent_response = client.agent.retrieve(agent_id=agent.agent_id)
            response_engine = getattr(agent_response, "response_engine", None)

            if not response_engine or not hasattr(response_engine, "llm_id"):
                return Response(
                    {"error": "Agent does not have an associated LLM."},
                    status=404
                )

            llm_id = response_engine.llm_id

            # Step 2: Fetch LLM details
            llm_response = client.llm.retrieve(llm_id=llm_id)
            # Convert to dict
            if dataclasses.is_dataclass(llm_response):
                llm_data = dataclasses.asdict(llm_response)
            else:
                llm_data = vars(llm_response)

            # Replace general_prompt with short_prompt if available
            short_prompt = ""
            if hasattr(agent, "prompt_settings") and agent.prompt_settings:
                short_prompt = getattr(agent.prompt_settings, "short_prompt", "") or ""

            llm_data["general_prompt"] = short_prompt

            return Response({"data": llm_data}, status=200)

        except Exception as e:
            return Response(
                {"error": f"Failed to retrieve LLM details: {str(e)}"},
                status=500
            )


class UpdatePromptView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, *args, **kwargs):
        try:
            body = json.loads(request.body)
            short_prompt = body.get("general_prompt", "").strip()
            agent_id_param = body.get("agent_id")  # optionally allow updating specific agent

            if not short_prompt:
                return JsonResponse({"error": "Additional roles cannot be empty"}, status=400)

            user = request.user

            if agent_id_param:
                try:
                    agent = user.agents_created.get(agent_id=agent_id_param)
                except Agent.DoesNotExist:
                    return JsonResponse({"error": "Agent not found or does not belong to you"}, status=404)
            else:
                if not user.agent:
                    return JsonResponse({"error": "User does not have an assigned agent"}, status=400)
                agent = user.agent

            # Step 1: Update local prompt settings
            prompt_settings, created = AgentPromptSettings.objects.get_or_create(agent=agent)
            prompt_settings.short_prompt = short_prompt
            long_template = prompt_settings.long_prompt or ""
            full_prompt = long_template.replace("{short_prompt}", short_prompt)
            prompt_settings.save()

            # Step 2: Initialize Retell client
            client = Retell(api_key=settings.RETELL_API_KEY)

            # Step 3: Fetch agent to get llm_id
            agent_response = client.agent.retrieve(agent_id=agent.agent_id)
            response_engine = getattr(agent_response, "response_engine", None)

            if not response_engine or not hasattr(response_engine, "llm_id"):
                return JsonResponse(
                    {"error": "Agent does not have an associated LLM."},
                    status=404
                )

            llm_id = response_engine.llm_id

            # Step 4: Update the LLM prompt
            llm_response = client.llm.update(
                llm_id=llm_id,
                general_prompt=full_prompt,
            )

            return JsonResponse({
                "success": True,
                "llm_response": {
                    "llm_id": llm_response.llm_id,
                    "general_prompt": full_prompt
                }
            })

        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON"}, status=400)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)


class UpdateBeginMessageView(APIView):
    permission_classes = [permissions.IsAuthenticated,IsAgentCreatedOrAssigned]

    def post(self, request, *args, **kwargs):
        try:
            body = json.loads(request.body)
            begin_message = body.get("begin_message", "").strip()
            agent_id_param = body.get("agent_id", None)  # optional agent_id from request

            if not begin_message:
                return JsonResponse({"error": "begin_message cannot be empty"}, status=400)

            user = request.user

            # Determine the agent: either from param or the user's default agent
            if agent_id_param:
                try:
                    # Only fetch the agent once
                    agent = Agent.objects.select_related('created_by').get(agent_id=agent_id_param)
                except Agent.DoesNotExist:
                    return Response(
                        {"error": "Agent not found."},
                        status=404
                    )

                # Check object-level permission
                if not IsAgentCreatedOrAssigned().has_object_permission(request, self, agent):
                    return Response(
                        {"error": "You do not have permission to view this agent."},
                        status=403
                    )
            else:
                if not user.agent:
                    return JsonResponse({"error": "User does not have an assigned agent"}, status=400)
                agent = user.agent

            # Initialize Retell client
            client = Retell(api_key=settings.RETELL_API_KEY)

            # Fetch agent to get llm_id
            agent_response = client.agent.retrieve(agent_id=agent.agent_id)
            response_engine = getattr(agent_response, "response_engine", None)

            if not response_engine or not hasattr(response_engine, "llm_id"):
                return JsonResponse({"error": "Agent does not have an associated LLM."}, status=404)

            llm_id = response_engine.llm_id

            # Update the LLM begin_message
            llm_response = client.llm.update(
                llm_id=llm_id,
                begin_message=begin_message,
            )

            return JsonResponse({
                "success": True,
                "llm_response": {
                    "llm_id": llm_response.llm_id,
                    "begin_message": begin_message
                }
            })

        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON"}, status=400)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

class GetVoiceIdView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        agent_id_param = request.query_params.get("agent_id", None)

        try:
            # Determine the agent
            if agent_id_param:
                try:
                    agent = Agent.objects.get(
                        agent_id=agent_id_param
                    )
                    # Check if user is allowed
                    if agent.created_by != user and getattr(user, "agent", None) != agent:
                        return Response(
                            {"error": "Agent not found or you do not have permission to view it."},
                            status=403
                        )
                except Agent.DoesNotExist:
                    return JsonResponse({"error": "Agent not found or does not belong to user"}, status=404)
            else:
                if not user.agent:
                    return JsonResponse({"error": "User does not have an assigned agent"}, status=400)
                agent = user.agent

            # Fetch voice_id from Retell
            client = Retell(api_key=settings.RETELL_API_KEY)
            agent_response = client.agent.retrieve(agent_id=agent.agent_id)
            voice_id = getattr(agent_response, "voice_id", None)

            if not voice_id:
                return JsonResponse({"error": "Voice ID not set for this agent"}, status=404)

            return JsonResponse({"voice_id": voice_id})

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)


class ListVoicesView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        try:
            client = Retell(api_key=settings.RETELL_API_KEY)
            voices = client.voice.list()
            # Convert to JSON-friendly format if needed
            voices_data = [voice.__dict__ for voice in voices]
            return Response({"voices": voices_data})
        except Exception as e:
            return Response({"error": str(e)}, status=500)

class UpdateVoiceView(APIView):
    permission_classes = [permissions.IsAuthenticated,IsAgentCreatedOrAssigned]

    def post(self, request, *args, **kwargs):
        try:
            body = json.loads(request.body)
            voice_id = body.get("voice_id", "").strip()
            agent_id_param = body.get("agent_id")

            if not voice_id:
                return JsonResponse({"error": "voice_id cannot be empty"}, status=400)

            user = request.user

            # Determine the agent
            if agent_id_param:
                try:
                    # Only fetch the agent once
                    agent = Agent.objects.select_related('created_by').get(agent_id=agent_id_param)
                except Agent.DoesNotExist:
                    return Response(
                        {"error": "Agent not found."},
                        status=404
                    )

                # Check object-level permission
                if not IsAgentCreatedOrAssigned().has_object_permission(request, self, agent):
                    return Response(
                        {"error": "You do not have permission to view this agent."},
                        status=403
                    )
            else:
                if not user.agent:
                    return JsonResponse({"error": "User does not have an assigned agent"}, status=400)
                agent = user.agent

            # Initialize Retell client and update voice
            client = Retell(api_key=settings.RETELL_API_KEY)
            agent_response = client.agent.update(
                agent_id=agent.agent_id,
                voice_id=voice_id
            )

            return JsonResponse({
                "success": True,
                "agent_response": {
                    "voice_id": getattr(agent_response, "voice_id", voice_id)
                }
            })

        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON"}, status=400)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)


class CreateAgentView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        try:
            body = json.loads(request.body)
            
            # Extract form data
            name = body.get("name", "").strip()
            email = body.get("email", "").strip()
            password = body.get("password", "").strip()
            confirm_password = body.get("confirmPassword", "").strip()
            agent_type = body.get("agentType", "General").strip()
            has_phone_number = body.get("hasPhoneNumber", False)
            
            # Validate required fields
            if not name:
                return JsonResponse({"error": "Customer name is required"}, status=400)
            if not email:
                return JsonResponse({"error": "Customer email is required"}, status=400)

            if not password or not confirm_password:
                return JsonResponse({"error": "Password and Confirm Password are required"}, status=400)
            if password != confirm_password:
                return JsonResponse({"error": "Passwords do not match"}, status=400)
            
            
            # Check if RETELL_API_KEY is configured
            if not settings.RETELL_API_KEY:
                return JsonResponse({"error": "Retell API key not configured"}, status=500)

            if User.objects.filter(username=email).exists():
                return JsonResponse({"error": "User with this email already exists"}, status=400)

            
            created_user = User.objects.create_user(
                username=email,  # your model uses `username` field
                email=email,
                first_name=name,
                password=password,
                customer_of = request.user
            )
            client_role = get_object_or_404(Role, name="Client")
            created_user.roles.add(client_role)
            
            
            # Initialize Retell client
            client = Retell(api_key=settings.RETELL_API_KEY)
        

            llm_response = client.llm.create(
                model="gpt-4o",
                general_prompt=f"You are a {agent_type} AI assistant. Your name is {name}. You are professional, helpful, and knowledgeable in your field. Always be polite and provide accurate information."
            )
            llm_id = llm_response.llm_id
            
            # Create agent using Retell API
            agent_response = client.agent.create(
                response_engine={
                    "llm_id": llm_id,
                    "type": "retell-llm",
                },
                voice_id="11labs-Adrian",
                webhook_url = settings.N8N_WEBHOOK_URL
            )
            phone_number = ""

            if has_phone_number:
                phone_number_response = client.phone_number.create(
                    inbound_agent_id = agent_response.agent_id,
                    outbound_agent_id = agent_response.agent_id
                )
                phone_number = phone_number_response.phone_number
            
            # Create local Agent record
            
            agent = Agent.objects.create(
                agent_id=agent_response.agent_id,
                title=name,
                phone_number = phone_number,
                created_by = request.user
            )
            
            # Create default prompt settings
            default_long_prompt = f"You are a {agent_type} AI assistant. Your name is {name}. You are professional, helpful, and knowledgeable in your field. Always be polite and provide accurate information."
            AgentPromptSettings.objects.create(
                agent=agent,
                long_prompt=default_long_prompt,
                short_prompt=""
            )
            
            # Assign agent to user
            # user = request.user
            created_user.agent = agent
            created_user.save()
            
            return JsonResponse({
                "success": True,
                "agent": {
                    "id": agent.id,
                    "agent_id": agent.agent_id,
                    "title": agent.title,
                    "type": agent_type,
                    "email": email,
                    "phone_number": phone_number
                }
            })
            
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON"}, status=400)
        except Exception as e:
            print(f"Error creating agent: {str(e)}")
            return JsonResponse({"error": f"Failed to create agent: {str(e)}"}, status=500)


class CallCreateView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        try:
            body = json.loads(request.body)

            # Extract parameters
            call_id = body.get("call_id")
            call_type = body.get("call_type", "web_call")  # default inbound
            agent_id = body.get("agent_id")
            call_status = body.get("call_status", "ended")  # default ongoing
            start_timestamp = body.get("start_timestamp")
            end_timestamp = body.get("end_timestamp")
            duration_ms = body.get("duration_ms")
            transcript = body.get("transcript", "")

            if not call_id or not agent_id:
                return Response(
                    {"error": "call_id and agent_id are required"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            # Ensure agent exists (get or create)
            agent, created = Agent.objects.get_or_create(
                agent_id=agent_id,
                defaults={
                    "title": f"Agent {agent_id}",
                },
            )

            # Create Call
            call = Call.objects.create(
                call_id=call_id,
                call_type=call_type,
                agent=agent,
                call_status=call_status,
                start_timestamp=start_timestamp,
                end_timestamp=end_timestamp,
                duration_ms=duration_ms,
                transcript=transcript,
            )

            return Response(
                {
                    "message": "Call created successfully",
                    "call": {
                        "id": call.id,
                        "call_id": call.call_id,
                        "call_type": call.call_type,
                        "agent": call.agent.agent_id,
                        "call_status": call.call_status,
                        "start_timestamp": call.start_timestamp,
                        "end_timestamp": call.end_timestamp,
                        "duration_ms": call.duration_ms,
                        "transcript": call.transcript,
                    },
                },
                status=status.HTTP_201_CREATED,
            )

        except Exception as e:
            return Response(
                {"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class AgentCallHistoryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, agent_id):
        user = request.user

        # Get the agent, ensure it's either created by or assigned to this user
        agent = get_object_or_404(
            Agent,
            Q(agent_id=agent_id) & (Q(created_by=user) | Q(users=user))
        )

        calls = Call.objects.filter(agent=agent).order_by("-start_timestamp")

        serializer = CallSerializer(calls, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class CallDetailView(APIView):
    """
    Retrieve a single call detail from Retell API using callId.
    """
    def get(self, request, call_id, *args, **kwargs):

        user = request.user

        # Get the call if authorized
        call = get_object_or_404(
            Call,
            call_id=call_id,
            agent__in=list(filter(None, [user.agent])) + list(user.agents_created.all())
        )


        try:
            client = Retell(api_key=settings.RETELL_API_KEY)
            call_response = client.call.retrieve(call_id)
            return Response(call_response, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)


class DeleteAgentAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):
        user = request.user
        requested_agent_id = request.data.get("agent_id")
        agent_id = None  # final resolved agent_id

        if user.is_authenticated:
            # --- Case 1: Client role ---
            if user.has_role("Client"):
                return Response(
                    {"error": "You Can not delete an agent."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            # --- Case 2: Admin or Sales-Agent ---
            elif user.has_any_role(["Admin", "Sales-Agent"]) and requested_agent_id:
                try:
                    agent = Agent.objects.get(agent_id=requested_agent_id)
                    # ownership check
                    if agent.created_by_id == user.id or agent in user.agents_created.all():
                        agent_id = agent.agent_id
                    else:
                        return Response(
                            {"error": "You do not own this agent."},
                            status=status.HTTP_403_FORBIDDEN,
                        )
                except Agent.DoesNotExist:
                    return Response(
                        {"error": "Agent not found."},
                        status=status.HTTP_404_NOT_FOUND,
                    )

            else:
                return Response(
                    {"error": "No agent available."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

        if not agent_id:
            return Response(
                {"error": "No agent resolved."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            # Delete from Retell
            client = Retell(api_key=settings.RETELL_API_KEY)
            client.agent.delete(agent_id)

            # Delete from local DB
             # --- Delete agent and assigned client(s) ---
            with transaction.atomic():
                # Find all users assigned to this agent with role 'Client'
                clients_to_delete = User.objects.filter(agent=agent, roles__name="Client")

                # Delete clients first
                clients_to_delete.delete()

                # Delete agent
                agent.delete()

            return Response(
                {"success": f"Agent {requested_agent_id} and {clients_to_delete.count()} client(s) deleted."},
                status=status.HTTP_200_OK
            )

        except Exception as e:
            return Response(
                {"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

