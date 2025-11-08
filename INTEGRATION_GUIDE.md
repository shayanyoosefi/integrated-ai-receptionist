# AI Receptionist Integration Guide

This guide outlines the steps to integrate the AI-Receptionist dashboard with the Donya backend.

## Project Structure

```
integrated-ai-receptionist/
├── backend/               # Django backend from donya-back
│   ├── apps/             # Django apps
│   │   ├── accounts/     # User authentication
│   │   ├── calls/        # Call management
│   │   └── restaurant/   # New app for restaurant features
│   ├── config/           # Django settings
│   └── core/             # Core functionality
├── frontend/             # React frontend from AI-Receptionist
    ├── src/
    ├── public/
    └── package.json

```

## Integration Steps

### 1. Backend Setup (Django)

1. Copy the entire `donya-back` project into the `backend` directory
2. Install additional requirements:
   ```bash
   pip install retell-sdk supabase-py
   ```
3. Create a new Django app for restaurant features:
   ```bash
   python manage.py startapp restaurant
   ```
4. Add the following models to `restaurant/models.py`:
   - Restaurant
   - MenuItem
   - Order
   - Customer
   - Feedback

### 2. Frontend Setup (React)

1. Copy the AI-Receptionist dashboard into the `frontend` directory
2. Update API endpoints to use Django backend
3. Replace Supabase authentication with Django JWT auth
4. Update environment variables

### 3. Authentication Integration

1. Use Django's JWT authentication system
2. Update frontend AuthContext to work with Django endpoints
3. Map user roles between systems

### 4. Data Migration

1. Create Django models for all CSV data
2. Write migration scripts to import existing CSV data
3. Update frontend to use new API endpoints

### 5. Retell Integration

1. Move Retell SDK integration from Node.js to Django
2. Create Django views for Retell webhook endpoints
3. Update frontend to use Django Retell endpoints

## API Endpoints

### Authentication
- POST /api/auth/login/
- POST /api/auth/register/
- POST /api/auth/refresh/

### Restaurant Management
- GET /api/restaurants/
- POST /api/restaurants/
- GET /api/restaurants/{id}/menu/
- POST /api/restaurants/{id}/menu/

### Orders
- GET /api/orders/
- POST /api/orders/
- GET /api/orders/{id}/

### Calls
- GET /api/calls/
- POST /api/calls/
- GET /api/calls/{id}/

## Environment Setup

1. Backend (.env):
```
DEBUG=True
SECRET_KEY=your-secret-key
DATABASE_URL=postgres://user:pass@localhost:5432/db
RETELL_API_KEY=your-retell-api-key
```

2. Frontend (.env):
```
VITE_API_URL=http://localhost:8000/api
VITE_RETELL_API_URL=/api/retell
```

## Running the Project

1. Backend:
```bash
cd backend
python manage.py migrate
python manage.py runserver
```

2. Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Security Considerations

1. Implement CORS properly in Django settings
2. Secure all API endpoints with proper authentication
3. Use environment variables for sensitive data
4. Implement rate limiting for API endpoints

## Testing

1. Write tests for new Django models and views
2. Update frontend tests to work with new backend
3. Test authentication flow end-to-end
4. Test Retell integration thoroughly