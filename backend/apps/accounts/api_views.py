from rest_framework import status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from apps.accounts.models import User
from apps.accounts.serializers import LoginWithPasswordSerializer
from core.views.base import BaseView
from .utils import generate_otp
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.decorators import permission_classes
from rest_framework.views import APIView
from django.contrib.auth import authenticate
from rest_framework.decorators import api_view
from django.contrib.auth import update_session_auth_hash
from django.core.cache import cache 


class LoginWithPasswordView(APIView):
    permission_classes = [AllowAny]

    """
    Login the user using email and password.
    """
    def post(self, request, *args, **kwargs):
        print("Host Header:", request.get_host())
        serializer = LoginWithPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        username = serializer.validated_data["username"]
        password = serializer.validated_data["password"]

        user = authenticate(username=username, password=password)

        if user is None:
            return Response({"message": "Invalid email or password"}, status=status.HTTP_401_UNAUTHORIZED)

        refresh = RefreshToken.for_user(user)

        data = {
            "first_name": user.first_name,
            "last_name": user.last_name,
            "username": user.username,
            "refresh": str(refresh),
            "access_token": str(refresh.access_token),
        }

        return Response(data, status=status.HTTP_200_OK)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password(request):
    """
    API endpoint to change the user's password.
    Requires JWT token for authentication.
    """
    user = request.user 
    current_password = request.data.get('current_password')
    new_password = request.data.get('new_password')
    confirm_password = request.data.get('confirm_password')

    if not current_password or not new_password or not confirm_password:
        return Response({'error': 'Please provide current password, new password and confirm password.'},
                        status=status.HTTP_400_BAD_REQUEST)

    if new_password != confirm_password:
        return Response({'error': 'New password and confirm password do not match.'},
                        status=status.HTTP_400_BAD_REQUEST)
    
    if current_password == new_password:
        return Response({'error': 'New password must be different from the current password.'},
                        status=status.HTTP_400_BAD_REQUEST)

    user = authenticate(username=user.username, password=current_password)
    if user is None:
        return Response({'error': 'Current password is incorrect.'},
                        status=status.HTTP_400_BAD_REQUEST)

    user.set_password(new_password)
    user.save()

    # Optionally, update the session auth hash to prevent logouts
    update_session_auth_hash(request, user)

    return Response({'message': 'Password changed successfully.'}, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def request_password_reset(request):
    email = request.data.get('email')

    # Check if user exists
    try:
        user = User.objects.get(username=email)
    except User.DoesNotExist:
        return Response({'error': f"User with this email({email}) does not exist."}, status=status.HTTP_400_BAD_REQUEST)

    # Generate OTP (6-digit code)
    otp = generate_otp(length=6)

    # Store OTP in Redis (expires in 10 minutes)
    cache.set(f'password_reset_otp_{email}', otp, timeout=600)

    # send_confirmation_code_email(user,otp)

    return Response({'message': 'OTP sent to your email.'}, status=status.HTTP_200_OK)

@api_view(['POST'])
@permission_classes([AllowAny])
def reset_password(request):
    email = request.data.get('email')
    otp = request.data.get('otp')
    new_password = request.data.get('new_password')
    confirm_password = request.data.get('confirm_password')

    if not email or not otp or not new_password or not confirm_password:
        return Response({'error': 'All fields are required.'}, status=status.HTTP_400_BAD_REQUEST)

    if new_password != confirm_password:
        return Response({'error': 'Passwords do not match.'}, status=status.HTTP_400_BAD_REQUEST)

    # Retrieve OTP from Redis
    stored_otp = cache.get(f'password_reset_otp_{email}')

    if stored_otp is None or str(stored_otp) != str(otp):
        return Response({'error': 'Invalid or expired OTP.'}, status=status.HTTP_400_BAD_REQUEST)

    # Get user and reset password
    try:
        user = User.objects.get(username=email)
    except User.DoesNotExist:
        return Response({'error': 'User not found.'}, status=status.HTTP_400_BAD_REQUEST)

    user.set_password(new_password)
    user.save()

    # Delete OTP from Redis after successful password reset
    cache.delete(f'password_reset_otp_{email}')

    return Response({'message': 'Password reset successfully.'}, status=status.HTTP_200_OK)


class AuthView(BaseView):
    """
    Custom Auth View for handling OTP-based login, profile management, and logout.
    """
    action_permissions = {
        "logout": IsAuthenticated,
    }

    def logout(self, request, *args, **kwargs):
        """
        Logout the user and invalidate the JWT token.
        """
        try:
            if request.user.is_authenticated:

                refresh_token = request.data.get("refresh")
                if not refresh_token:
                    return Response({"error": "Refresh token is required"}, status=status.HTTP_400_BAD_REQUEST)
                
                
                token = RefreshToken(refresh_token)
                # token.blacklist()  # Optional if blacklisting is enabled; otherwise, you can skip this step.

                request.user.devices.update(is_active=False)

                return Response({"message": "Logged out successfully"}, status=status.HTTP_200_OK)
            else:
                return Response({'error': 'User is not authenticated'}, status=status.HTTP_401_UNAUTHORIZED)
        
        except Exception as e:
            return Response({"error": f"Something went wrong: {str(e)}"}, status=status.HTTP_400_BAD_REQUEST)
        