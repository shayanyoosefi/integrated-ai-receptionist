from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework.exceptions import APIException
from core.constants import choice
from .http import APIError


def api_error_exception_handler(exc, context):
    # Call REST framework's default exception handler first,
    # to get the standard error response.

    if isinstance(exc, APIError):
        data = exc.get_full_details()
        response = Response(data, status=exc.status_code)
    else:
        response = exception_handler(exc, context)

    return response
