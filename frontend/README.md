# Practice Management System

A comprehensive healthcare practice management system built with **FastAPI** (backend) and **Next.js** (frontend) with **HMS Design System**, **TailwindCSS** and **Material-UI**, designed to streamline and automate various tasks related to managing a medical practice.

## 🎨 HMS Design System

This frontend implementation follows the HMS (Healthcare Management System) design patterns and principles:

- **Professional Color Palette**: Primary (#00A76F), Secondary (#8E33FF), with semantic colors for success, warning, and error states
- **Typography System**: Public Sans (primary) and Barlow (secondary) fonts with consistent hierarchy
- **Component Library**: Custom HMS components built with TypeScript and TailwindCSS
- **Layout System**: Professional dashboard layout with sidebar navigation and responsive design
- **Accessibility**: WCAG compliant with proper contrast ratios and semantic HTML

## 🚀 Live Demo

Access the application at `http://localhost:3000` after setup.

**Demo Credentials:**
- **Admin**: admin@practice.com / admin123
- **Doctor**: doctor@practice.com / doctor123
- **Nurse**: nurse@practice.com / nurse123
- **Receptionist**: receptionist@practice.com / reception123

## ✨ Features

### 🏥 Core Modules
- **Patient Management**: Complete patient records, medical history, and demographics
- **Appointment Scheduling**: Calendar-based scheduling with conflict detection
- **Billing & Invoicing**: Invoice generation, payment tracking, and insurance claims
- **Staff Management**: Employee profiles, scheduling, and role-based access
- **Reports & Analytics**: Comprehensive reporting and data visualization
- **Settings & Configuration**: Practice customization and system preferences

### 📊 Dashboard Features
- Real-time practice overview with key metrics
- Today's appointments and patient information
- Financial summaries and pending payments
- Quick action buttons for common tasks
- Recent patient registrations
- System alerts and notifications

### 🎨 Modern UI/UX
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **TailwindCSS**: Utility-first CSS framework for rapid UI development
- **Shadcn/ui**: High-quality, accessible React components
- **Dark/Light Mode**: Theme switching capability
- **Real-time Updates**: WebSocket integration for live data updates

## 🛠️ Technology Stack

### Backend (FastAPI)
- **FastAPI**: Modern, fast web framework for building APIs
- **SQLAlchemy**: SQL toolkit and ORM
- **PostgreSQL**: Primary database
- **Alembic**: Database migration tool
- **JWT Authentication**: Secure user authentication
- **Pydantic**: Data validation using Python type annotations
- **Redis**: Caching and session management
- **Celery**: Background task processing

### Frontend (Next.js)
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **TailwindCSS**: Utility-first CSS framework
- **Shadcn/ui**: Modern React component library
- **TanStack Query**: Data fetching and caching
- **React Hook Form**: Performant forms with easy validation
- **Zod**: TypeScript-first schema validation
- **Axios**: HTTP client for API requests
- **Socket.io**: Real-time communication

## 📁 Project Structure

```
hms/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/v1/         # API routes and endpoints
│   │   ├── core/           # Core functionality (auth, config, database)
│   │   ├── models/         # SQLAlchemy models
│   │   └── schemas/        # Pydantic schemas
│   ├── alembic/            # Database migrations
│   ├── main.py             # FastAPI application entry point
│   ├── start.py            # Setup script with sample data
│   └── requirements.txt    # Python dependencies
└── frontend/               # Next.js frontend
    ├── src/
    │   ├── app/            # Next.js app router pages
    │   │   ├── api/        # Next.js API routes
    │   │   ├── dashboard/  # Dashboard page
    │   │   ├── patients/   # Patient management
    │   │   ├── appointments/ # Appointment scheduling
    │   │   └── login/      # Authentication
    │   ├── components/     # Reusable React components
    │   │   ├── ui/         # Shadcn/ui components
    │   │   └── layout/     # Layout components
    │   ├── contexts/       # React contexts (Auth, etc.)
    │   ├── hooks/          # Custom React hooks
    │   └── lib/            # Utility functions and configurations
    ├── package.json        # Node.js dependencies
    └── tailwind.config.js  # TailwindCSS configuration
```

## 🚀 Quick Start


### Option :  Setup

#### Prerequisites
- Python 3.8+
- Node.js 18+
- PostgreSQL 12+
- npm or yarn

#### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create virtual environment:**
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Configure environment:**
```bash
cp .env.example .env
# Edit .env with your database credentials
```

5. **Setup database:**
```bash
createdb practice_db
python start.py  # Creates tables and sample data
```

6. **Start backend server:**
```bash
uvicorn main:app --reload
```

#### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

## 🌐 Access Points

- **Frontend Application**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Alternative API Docs**: http://localhost:8000/redoc

## 🔐 Authentication & Authorization

### User Roles
- **Admin**: Full system access
- **Doctor**: Patient records, appointments, medical records
- **Nurse**: Patient care, appointment assistance
- **Receptionist**: Appointment scheduling, patient registration
- **Billing**: Invoice management, payment processing

### Security Features
- JWT-based authentication with secure token handling
- Role-based access control (RBAC)
- Password hashing with bcrypt
- CORS configuration for frontend integration
- Input validation with Pydantic schemas
- SQL injection prevention with SQLAlchemy ORM

## 📊 Key Features Implementation

### Patient Management
- **Auto-generated Patient IDs** (P000001, P000002, etc.)
- **Complete Demographics** with medical history
- **Insurance Provider Tracking**
- **Emergency Contact Information**
- **Advanced Search and Filter** capabilities
- **Export Functionality** for patient data

### Appointment System
- **Conflict Detection** prevents double-booking
- **Multiple Appointment Types** (Consultation, Follow-up, Check-up, Procedure, Emergency)
- **Provider-specific Scheduling**
- **Status Workflow Management** (Scheduled → Confirmed → In-Progress → Completed)
- **Duration Tracking** and customization
- **Automated Reminders** (email/SMS)

### Billing Integration
- **Invoice Generation** with itemization
- **Multiple Payment Methods** (Cash, Card, Check, Insurance, Bank Transfer)
- **Tax Calculations** with configurable rates
- **Overdue Tracking** with automated notifications
- **Payment Status Management**
- **Insurance Claims Processing**

### Dashboard Analytics
- **Real-time Statistics** (Today's appointments, Total patients, Pending invoices, Monthly revenue)
- **Recent Appointments Overview**
- **Financial Summaries** with trend analysis
- **Quick Action Shortcuts**
- **System Alerts** and notifications
- **Performance Metrics** visualization

## 🎨 UI/UX Features

### Modern Design System
- **Consistent Color Palette** with CSS custom properties
- **Typography Scale** for hierarchical content
- **Spacing System** using TailwindCSS utilities
- **Component Variants** with class-variance-authority
- **Responsive Breakpoints** for all screen sizes

### Interactive Components
- **Toast Notifications** for user feedback
- **Modal Dialogs** for forms and confirmations
- **Data Tables** with sorting and pagination
- **Search and Filter** interfaces
- **Loading States** and skeleton screens
- **Error Boundaries** for graceful error handling

### Accessibility
- **ARIA Labels** and semantic HTML
- **Keyboard Navigation** support
- **Screen Reader** compatibility
- **Color Contrast** compliance
- **Focus Management** for modals and forms

## 🔧 Development

### Adding New Features

1. **Backend API Endpoint:**
```python
# app/api/v1/endpoints/new_feature.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ...core.database import get_db

router = APIRouter()

@router.get("/")
async def get_items(db: Session = Depends(get_db)):
    return {"items": []}
```

2. **Frontend Page:**
```tsx
// src/app/new-feature/page.tsx
'use client';
import MainLayout from '@/components/layout/MainLayout';

export default function NewFeaturePage() {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold">New Feature</h1>
      </div>
    </MainLayout>
  );
}
```

3. **Database Model:**
```python
# app/models/new_model.py
from sqlalchemy import Column, Integer, String
from ..core.database import Base

class NewModel(Base):
    __tablename__ = "new_models"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
```

### Database Migrations

```bash
# Create migration
alembic revision --autogenerate -m "Add new feature"

# Apply migration
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

### Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

## 🚀 Production Deployment

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Manual Deployment

#### Backend (FastAPI)
```bash
# Install production dependencies
pip install gunicorn

# Run with Gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

#### Frontend (Next.js)
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Environment Variables

**Backend (.env):**
```env
DATABASE_URL=postgresql://user:password@localhost/practice_db
SECRET_KEY=your-super-secret-key-here
REDIS_URL=redis://localhost:6379
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000
```

## 📈 Performance Optimization

### Backend Optimizations
- **Database Indexing** on frequently queried fields
- **Query Optimization** with SQLAlchemy
- **Caching** with Redis for frequently accessed data
- **Background Tasks** with Celery for heavy operations
- **Connection Pooling** for database connections

### Frontend Optimizations
- **Code Splitting** with Next.js dynamic imports
- **Image Optimization** with Next.js Image component
- **Bundle Analysis** with webpack-bundle-analyzer
- **Caching Strategies** with TanStack Query
- **Lazy Loading** for non-critical components

## 🔍 Monitoring & Analytics

### Health Checks
- **API Health Endpoint**: `/health`
- **Database Connection** monitoring
- **Redis Connection** status
- **External Service** availability

### Logging
- **Structured Logging** with JSON format
- **Error Tracking** with stack traces
- **Performance Metrics** collection
- **User Activity** logging (HIPAA compliant)

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow **TypeScript** best practices
- Use **ESLint** and **Prettier** for code formatting
- Write **unit tests** for new features
- Update **documentation** for API changes
- Follow **conventional commits** for commit messages



## 🙏 Acknowledgments

- **FastAPI** team for the excellent web framework
- **Next.js** team for the React framework
- **Shadcn** for the beautiful UI components
- **TailwindCSS** team for the utility-first CSS framework
- **Healthcare professionals** who provided requirements and feedback