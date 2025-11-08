import random
import string

def is_email(username: str):
    if username.__contains__("@"):
        return True
    return False

# account/utils.py

import random

def generate_otp(length=4):
    """
    Generates a random OTP of the specified length (default is 4 digits).
    """
    if length <= 0:
        raise ValueError("Length of OTP should be a positive integer.")

    # Generate a random OTP with the specified length
    otp = ''.join([str(random.randint(0, 9)) for _ in range(length)])
    return otp

def generate_random_password(length=12):
    """Generate a random password with letters and numbers"""
    characters = string.ascii_letters + string.digits
    return ''.join(random.choice(characters) for _ in range(length))
