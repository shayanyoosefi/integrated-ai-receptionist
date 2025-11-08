
# users/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, status
from rest_framework.pagination import PageNumberPagination
from django.db.models import Q
from .models import User
from .serializers import CustomerSerializer, UserRoleSerializer

class CustomerListView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user

        # Get query params
        search = request.query_params.get("search", "")
        page_number = request.query_params.get("page", 1)
        page_size = request.query_params.get("page_size", 20)

        # Base queryset: customers of the current user
        qs = User.objects.filter(customer_of=user)

        # Search by username or name
        if search:
            qs = qs.filter(
                Q(username__icontains=search) |
                Q(first_name__icontains=search) |
                Q(last_name__icontains=search)
            )

        # Pagination
        paginator = PageNumberPagination()
        paginator.page_size = page_size
        result_page = paginator.paginate_queryset(qs, request)
        serializer = CustomerSerializer(result_page, many=True)
        return paginator.get_paginated_response(serializer.data)


class UserRolesView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserRoleSerializer(request.user)
        return Response(serializer.data)

