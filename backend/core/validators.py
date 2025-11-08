from django.core.validators import RegexValidator


phone_number_regex_validator = RegexValidator(
    regex=r"^09\d{9}$",
    message="فرمت شماره تلفن صحیح نمی باشد.",
)

email_regex_validator = RegexValidator(
    regex=r"^.+[@]\w+[.]\w+$",
    message="فرمت ایمیل صحیح نمی باشد.",
)
