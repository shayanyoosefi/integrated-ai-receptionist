
from celery import shared_task
from apps.general.models import Device
from core.sms import send_sms


@shared_task
def send_sms_to_user(phone_number, text):
    send_sms(phone_number, text)
