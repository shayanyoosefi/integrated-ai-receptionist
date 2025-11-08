import requests
import json
from django.conf import settings
from rest_framework.status import is_success
from requests_toolbelt import MultipartEncoder


class BaseClient:
    HOST = ""
    SCHEMA = ""
    HEADERS = {}

    @classmethod
    def make_request(cls, method: str, url: str, data: dict) -> (bool, dict):
        resp = requests.post(url=url, data=json.dumps(data), headers=cls.HEADERS)
        try:
            body = resp.json()
        except:
            body = resp.text
        return is_success(resp.status_code), body


class AuthClient(BaseClient):
    HOST = settings.AUTH_SERVICE_HOST
    SCHEMA = "http"

    @classmethod
    def create_token(cls, user_id: int) -> (bool, dict):
        url = f"{cls.SCHEMA}://{cls.HOST}:8000/api/tokens/"
        data = {"UserID": int(user_id)}

        is_success, resp = cls.make_request(method="POST", url=url, data=data)

        return is_success, resp


class StreamClient(BaseClient):
    HOST = settings.STREAM_SERVICE_HOST
    SCHEMA = "http"

    @classmethod
    def upload_file(cls, filename):
        url = f"{cls.SCHEMA}://{cls.HOST}:8000/upload/"
        data = {"FilePath": filename}
        is_successful, resp = cls.make_request(method='POST', url=url, data=data)
        return is_successful, resp


class DispatcherClient(BaseClient):
    HOST = settings.DISPATCHER_HOST
    SCHEMA = "http"
    HEADERS = {
        "Authorization": f"Token {settings.DISPATCHER_APIKEY}"
    }

    @classmethod
    def send_message_to_room(cls, room_id: str, msg: str) -> (bool, dict):
        api = f"{cls.SCHEMA}://{cls.HOST}:8000/private/broadcaster/send/"
        data = {
            "id": room_id,
            "data": str(msg),
        }
        is_success, resp = cls.make_request(method='POST', url=api, data=data)
        return is_success, resp


class ChatClient(BaseClient):
    HOST = settings.CHAT_HOST
    SCHEMA = "http"

    @classmethod
    def create_room(cls):
        api = f"{cls.SCHEMA}://{cls.HOST}:8000/rooms/"
        data = {}
        is_success, resp = cls.make_request(method='POST', url=api, data=data)
        return is_success, resp

    @classmethod
    def join_client(cls, room_id: str):
        api = f"{cls.SCHEMA}://{cls.HOST}:8000/clients/"
        data = {
            "roomID": str(room_id)
        }
        is_success, resp = cls.make_request(method='POST', url=api, data=data)
        return is_success, resp
