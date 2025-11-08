import requests
from rest_framework.status import is_success


def send_sms(phone_number, msg):
    payload = {
        "username": "razzaghi229",
        "to": phone_number,
        "message": msg,
        "password": "@NadGroup@",
        # "from": "50001717600",
        # "from": "50001717000595",
        "from": "30007227000595",
    }
    r = requests.post("http://tsms.ir/url/tsmshttp.php", params=payload)  # send sms
    if is_success(r.status_code):
        # sms sended successfully
        return True, "DONE"
    else:
        return False, "FAIL"

def send_sms_3000(phone_number, msg):
    payload = {
        "username": "razzaghi229",
        "to": phone_number,
        "message": msg,
        "password": "@NadGroup@",
        # "from": "50001717000595",
        "from": "30007227000595",
        # "from": "50001717600",
    }
    r = requests.post("http://tsms.ir/url/tsmshttp.php", params=payload)  # send sms
    if is_success(r.status_code):
        # sms sended successfully
        return True, "DONE"
    else:
        return False, "FAIL"
