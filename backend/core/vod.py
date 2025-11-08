import os
import requests
import json
from django.conf import settings
from requests.api import post

# from rest_framework.status import is_success
import base64
from tusclient import client


def is_success(code):
    return 200 <= code <= 299


class ArvanVod:
    BASE_API = "https://napi.arvancloud.com/vod/2.0"

    def __init__(self, token=None) -> None:
        self.session = requests.Session()
        self.session.headers.update({"Authorization": token or settings.ARVAN_APIKEY})

    def get_api(self, endpoint):
        return f"{self.BASE_API}/{endpoint}"

    def make_request(self, url, data, method="POST", headers={}):
        h = self.session.headers
        h.update(headers)
        print("===========REQUEST")
        print(url)
        if method == "POST":
            resp = self.session.post(url, data=data, headers=h)
        elif method == "GET":
            resp = self.session.get(url, data=data, headers=h)
        print(resp.status_code, resp.text)
        print("DONE========REQUEST")

        if is_success(resp.status_code):
            return True, resp

        print(resp.status_code, resp.text)
        print("error in response arvan vod")
        return False, {}

    def create_channel(self, title):
        data = {"title": title}
        url = self.get_api("/channels")
        is_success, resp = self.make_request(url, data, method="POST")
        if is_success:
            result = resp.json()
            return result["data"]["id"]

        return None

    def b64encode(self, s):
        return base64.b64encode(s.encode("utf8")).decode()

    def create_file(self, filename, filetype, length, channel_id):
        data = {}
        headers = {
            "upload-length": length,
            "upload-metadata": f"filename {self.b64encode(filename)},filetype {self.b64encode(filetype)}",
        }
        url = self.get_api(f"/channels/{channel_id}/files")

        is_success, resp = self.make_request(url, data, method="POST", headers=headers)
        if is_success:
            return resp.headers.get("Location")
        return None

    def upload_file(self, path, channel_id, filename, filetype, length):
        print("=======in upload video")
        url = self.get_api(f"/channels/{channel_id}/files")
        metadata = {
            "filename": "filename.mp4",
            "filetype": filetype,
        }
        tus_client = client.TusClient(
            url,
            headers=self.session.headers,
        )
        # fs = open(path)
        kilobyte = 1000
        uploader = tus_client.uploader(
            path, chunk_size=1000 * kilobyte, retries=10, metadata=metadata
        )
        # uploader.offset = 0
        print(f"stop at {uploader.stop_at}")
        while uploader.offset < uploader.stop_at:
            uploader.upload_chunk()
            print(
                f"offset: {uploader.offset}, remaining: {uploader.stop_at - uploader.offset} response status code {uploader.request.status_code}"
            )

        print("DONE=======in upload video")
        return uploader.url

    def create_video(self, title, channel_id, file_id):
        data = {"title": title, "file_id": file_id, "convert_mode": "auto"}
        url = self.get_api(f"/channels/{channel_id}/videos")
        is_success, resp = self.make_request(url, data, method="POST")
        if is_success:
            return resp.json().get("data", {}).get("id", None)
        return None

    def generate_video_streams(self, title, path, channel_id):
        filename = path.split("/")[-1].split(".")[0]
        url = self.upload_file(
            path=path,
            channel_id=channel_id,
            filename=filename,
            filetype="video/mp4",
            length=str(os.path.getsize(path)),
        )

        if url:
            file_id = url.split("/")[-1]
            return self.create_video(
                title=title, channel_id=channel_id, file_id=file_id
            )
        else:
            print("upload file failed")

        return False

    def get_video_hls_playlist(self, video_id):
        url = self.get_api(f"/videos/{video_id}")
        is_success, resp = self.make_request(url, data={}, method="GET")
        if is_success:
            data = resp.json().get("data")
            if data.get("status") == "complete":
                return data.get("hls_playlist")
        return None


if __name__ == "__main__":
    ar = ArvanVod(token="Apikey 50ad8d3d-0e0e-4c60-9fd2-c9e947c7b25e")
    channel_id = ar.create_channel("test")
    ar.generate_video_streams(
        title="new test", path="file_example_MP4_1920_18MG.mp4", channel_id=channel_id
    )
