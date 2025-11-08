from rest_framework import authentication
from rest_framework import exceptions

from .models import User
from rest_framework.permissions import BasePermission
from rest_framework.exceptions import PermissionDenied


class UserAuthentication(authentication.BaseAuthentication):
    def authenticate(self, request):
        user_id = request.META.get('HTTP_X_AUTH_USER')
        user = self.authenticate_credentials(user_id=user_id)
        return (user, None)

    def authenticate_credentials(self, user_id):
        """
        Check if key match with user id return user object
        """
        if not user_id: # no UserID passed in request headers
            return None # authentication did not succeed
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            raise exceptions.AuthenticationFailed('Authentication credentials were not provided')

        return user
