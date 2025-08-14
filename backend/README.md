# Practice Management System - Backend

FastAPI-based backend for the Practice Management System.

## Features

- **FastAPI Framework**: Modern, fast web framework for building APIs
- **SQLAlchemy ORM**: Database abstraction layer
- **JWT Authentication**: Secure user authentication and authorization
- **Role-based Access Control**: Different user roles (Admin, Doctor, Nurse, etc.)
- **PostgreSQL Database**: Robust relational database
- **Alembic Migrations**: Database schema versioning
- **Pydantic Validation**: Request/response data validation
- **CORS Support**: Cross-origin resource sharing
- **API Documentation**: Auto-generated Swagger/OpenAPI docs

## API Endpoints

### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration

### Users
- `GET /api/v1/users/me` - Get current user info
- `GET /api/v1/users/` - List all users
- `GET /api/v1/users/{user_id}` - Get specific user

### Patients
- `POST /api/v1/patients/` - Create new patient
- `GET /api/v1/patients/` - List patients (with search)
- `GET /api/v1/patients/{patient_id}` - Get specific patient
- `PUT /api/v1/patients/{patient_id}` - Update patient

### Appointments
- `POST /api/v1/appointments/` - Create appointment
- `GET /api/v1/appointments/` - List appointments (with filters)
- `PUT /api/v1/appointments/{appointment_id}` - Update appointment

### Invoices
- `GET /api/v1/invoices/` - List invoices

### Dashboard
- `GET /api/v1/dashboard/stats` - Get dashboard statistics
- `GET /api/v1/dashboard/recent-appointments` - Get recent appointments

## Database Models

### User
- Authentication and user management
- Role-based permissions (Admin, Doctor, Nurse, Receptionist, Billing)

### Patient
- Complete patient information
- Medical history and demographics
- Insurance details

### Appointment
- Scheduling system
- Provider assignment
- Status tracking

### Invoice & InvoiceItem
- Billing and payment tracking
- Service itemization

### MedicalRecord
- Patient visit records
- Treatment documentation

## Setup Instructions

1. **Install Dependencies**:
```bash
pip install -r requirements.txt
```

2. **Environment Configuration**:
```bash
cp .env.example .env
# Edit .env with your settings
```

3. **Database Setup**:
```bash
# Create database
createdb practice_db

# Run migrations
alembic upgrade head
```

4. **Start Development Server**:
```bash
uvicorn main:app --reload
```

## Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost/practice_db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ALLOWED_HOSTS=["http://localhost:3000"]
```

## Database Migrations

```bash
# Create new migration
alembic revision --autogenerate -m "Description"

# Apply migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

## Testing

```bash
# Run tests
pytest

# Run with coverage
pytest --cov=app tests/
```

## Production Deployment

1. **Use Production Database**: Configure PostgreSQL for production
2. **Environment Variables**: Set secure values for all environment variables
3. **WSGI Server**: Use Gunicorn or similar for production serving
4. **Reverse Proxy**: Configure Nginx or similar for SSL and load balancing

```bash
# Production server with Gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```