#!/usr/bin/env python
"""Django's command-line utility for administrative tasks."""
import os
import sys

from dotenv import load_dotenv  # Add this import


def main():
    """Run administrative tasks."""
    load_dotenv()  # Load variables from .env file

    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc

    if len(sys.argv) >= 2 and sys.argv[1] == "runserver":
        if len(sys.argv) == 2:
            default_port = os.environ.get("DJANGO_RUNSERVER_PORT", "8000")
            sys.argv.append(default_port)
    execute_from_command_line(sys.argv)


if __name__ == "__main__":
    main()
