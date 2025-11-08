import requests
from django.core.mail import EmailMessage
from rest_framework.status import is_success
from django.core.exceptions import ValidationError

import json
from pathlib import Path
import os
from dotenv import load_dotenv

load_dotenv()

COOKIE_FILE = os.getenv("COOKIE_FILE", "runtime/cookies.json")  # Default fallback

def save_cookies(context):
    cookies = context.cookies()
    cookie_path = Path(COOKIE_FILE)

    cookie_path.parent.mkdir(parents=True, exist_ok=True)

    with cookie_path.open("w") as f:
        json.dump(cookies, f)


def load_cookies(context):
    cookie_path = Path(COOKIE_FILE)

    if cookie_path.exists():
        with cookie_path.open("r") as f:
            cookies = json.load(f)
        context.add_cookies(cookies)
        return True
    return False


def send_mail(subject, text, to, from_email, attachment=None, is_html=True, attachment2=None, usage=None):

    mail = EmailMessage(subject, body=text, to=[to, ], from_email=from_email)

    if is_html:
        mail.content_subtype = "html"

    if attachment:
        mail.attach_file(attachment)

    if attachment2:
        mail.attach_file(attachment2)

    result = False
    try:
        mail.send()
        result = True
    except ConnectionRefusedError as cerr:
        print("==================== Error")
        print(cerr.strerror)
        result = False
    except Exception as err:
        print("==================== Error General")
        print(err)
        result = False
    finally:
        return result


def send_mail_more_attach(subject, text, to, from_email, attachments=None, is_html=True, usage=None):
    mail = EmailMessage(subject, body=text, to=[to, ], from_email=from_email)

    if is_html:
        mail.content_subtype = "html"

    if attachments:
        for attachment in attachments:
            mail.attach_file(attachment)

    result = False
    try:
        mail.send()
        result = True
    except ConnectionRefusedError as cerr:
        print("==================== Error")
        print(cerr.strerror)
        result = False
    except Exception as err:
        print("==================== Error General")
        print(err)
        result = False
    finally:
        return result


def send_sms(phone_number, message):

    payload = {
        "username": "razzaghi229",
        "to": phone_number,
        "message": message,
        "password": "@NadGroup@",
        # "from": "50001717000595",
        # "from": "50001717600",
        "from": "30007227000595",
    }

    r = requests.post("http://tsms.ir/url/tsmshttp.php", params=payload)  # send sms
    if is_success(r.status_code):
        # sms sended successfully
        return True, "DONE"
    else:
        return False, "FAIL"

def validate_time_range(start_time, end_time):
    """Validate that end time is after start time."""
    if start_time and end_time and end_time <= start_time:
        raise ValidationError("End time must be after start time.")
    

import re

def convert_to_e164(phone_number, country_code):
    # Remove all non-digit characters except '+'
    clean_phone_number = re.sub(r'[^\d+]', '', phone_number)
    
    # If the number starts with a '+', check if it is in the correct E.164 format
    if clean_phone_number.startswith('+'):
        # Check if the number has a country code (e.g., +1, +44, etc.)
        if len(clean_phone_number) > 1 and clean_phone_number[1:].isdigit():
            return clean_phone_number  # It's already in E.164 format, return as-is
        else:
            return "Error: Invalid phone number format (not a valid E.164 number)"
    
    # If the number does not start with '+', prepend the country code
    elif clean_phone_number.isdigit():
        return f"+{country_code}{clean_phone_number}"
    
    # If the number is neither valid nor in the correct format, return an error message
    else:
        return "Error: Invalid phone number format"
    
from rest_framework.pagination import PageNumberPagination
class StandardResultsSetPagination(PageNumberPagination):
    page_size = 10  # default
    page_size_query_param = 'page_size'
    max_page_size = 100