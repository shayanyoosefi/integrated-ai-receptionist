# Donya Django Backend

This is a Django backend project for Donya, providing RESTful APIs and admin interfaces for user authentication, call management, and integrations with external services.

## Main Features

- **User Authentication:** Custom user model, JWT login, password reset via OTP.
- **Call Management:** APIs for creating and managing calls, agent and voice settings.
- **Admin Panel:** Custom admin views and mixins for managing models.
- **External Integrations:** Clients for streaming and dispatcher services.
- **Environment Config:** Example `.env.example` for environment variables.
- **Migration Utilities:** Scripts for resetting and deleting migrations.

## Setup Instructions

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd donya
   ```

2. **Create a virtual environment:**
   ```sh
   python -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```sh
   pip install -r requirements.txt
   ```

4. **Configure environment variables:**
   - Copy `.env.example` to `.env` and update values as needed.

5. **Apply migrations:**
   ```sh
   python manage.py migrate
   ```

6. **Create a superuser:**
   ```sh
   python manage.py createsuperuser
   ```

7. **Run the development server:**
   ```sh
   python manage.py runserver
   ```

## Useful Scripts

- **Reset migrations:**  
  Run `reset-migrations.sh` to clean migration files in all apps.
- **Delete migrations for an app:**  
  Use `delete_migrations.py` with the app name.

## Environment Variables

See `.env.example` for all required variables, including database, Redis, and API keys.
