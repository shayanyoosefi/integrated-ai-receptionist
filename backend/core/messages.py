import re

from bs4 import BeautifulSoup

from config import settings
from core.constants import choice
from django.core.mail import send_mail
from bs4 import BeautifulSoup
import re



# def send_register_email(user):
#     user_language = user.primary_language
#     lang_id = 1
#     if user_language:
#         lang_id = user_language.id

#     msg_conf = MessageConfig.objects.filter(type=choice.MESSAGE_CONFIG_TYPE_REGISTER,
#                                             language_id=lang_id).last()

#     title = msg_conf.title
#     from_email = msg_conf.from_email

#     body = msg_conf.body

#     customer_name = str(user.full_name)
#     customer_email = str(user.username)

#     # context = {}
#     # context['publication_title'] = str(order.publication)

#     # order_html = BeautifulSoup(render_to_string("admin/email/order_renew_item.html", context))

#     html_body = BeautifulSoup(body)
#     customer_target = html_body.find_all(text=re.compile(r'{customer_name}'))
#     customer_email_target = html_body.find_all(text=re.compile(r'{email}'))
#     for v in customer_target:
#         v.replace_with(v.replace('{customer_name}', customer_name))
#     for v in customer_email_target:
#         v.replace_with(v.replace('{email}', customer_email))

#     email = user.username

#     if send_mail(
#             title, str(html_body), to=[email], from_email=from_email
#     ):
#         return True
#     else:
#         return False


# def send_confirmation_code_email(user, verify_code):
#     from core.utils import send_mail
#     user_language = user.primary_language
#     lang_id = 1
#     if user_language:
#         lang_id = user_language.id

#     msg_conf = MessageConfig.objects.filter(type=choice.MESSAGE_CONFIG_TYPE_VERIFY,
#                                             language_id=lang_id).last()

#     customer_name = str(user.full_name)
#     email = str(user.username)

#     # print(msg_conf)
#     if msg_conf is not None:
#         title = msg_conf.title
#         from_email = msg_conf.from_email

#         body = msg_conf.body   
#         html_body = BeautifulSoup(body)
#         customer_target = html_body.find_all(text=re.compile(r'{customer_name}'))
#         verify_code_target = html_body.find_all(text=re.compile(r'{verify_code}'))
#         for v in customer_target:
#             v.replace_with(v.replace('{customer_name}', customer_name))
#         for v in verify_code_target:
#             v.replace_with(v.replace('{verify_code}', verify_code))
     
#     else:
#         body = """
#             Dear user: {customer_name}

#             Your confirmation code is: {verify_code}

#             UVIMS.com
#             Support Team
#         """

#         title = "UVIMS Verify Code"
#         from_email = settings.DEFAULT_FROM_EMAIL
#         html_body = body.format(customer_name=customer_name, verify_code=verify_code)

#     if send_mail(
#             title, str(html_body), to=email, from_email=from_email
#     ):
#         return True
#     else:
#         return False
