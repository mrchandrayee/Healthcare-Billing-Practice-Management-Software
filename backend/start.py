#!/usr/bin/env python3
"""
Startup script for Practice Management System
Creates initial admin user and sample data
"""

import asyncio
from sqlalchemy.orm import Session
from app.core.database import SessionLocal, engine, Base
from app.core.auth import get_password_hash
from app.models.user import User, UserRole
from app.models.patient import Patient, Gender
from datetime import date

def create_tables():
    """Create all database tables"""
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created")

def create_admin_user(db: Session):
    """Create default admin user"""
    admin_email = "admin@practice.com"
    existing_admin = db.query(User).filter(User.email == admin_email).first()
    
    if not existing_admin:
        admin_user = User(
            email=admin_email,
            hashed_password=get_password_hash("admin123"),
            first_name="Admin",
            last_name="User",
            role=UserRole.ADMIN,
            phone="555-0001"
        )
        db.add(admin_user)
        db.commit()
        print(f"✅ Admin user created: {admin_email} / admin123")
    else:
        print("ℹ️  Admin user already exists")

def create_sample_users(db: Session):
    """Create sample users for different roles"""
    sample_users = [
        {
            "email": "doctor@practice.com",
            "password": "doctor123",
            "first_name": "Dr. John",
            "last_name": "Smith",
            "role": UserRole.DOCTOR,
            "phone": "555-0002"
        },
        {
            "email": "nurse@practice.com", 
            "password": "nurse123",
            "first_name": "Jane",
            "last_name": "Doe",
            "role": UserRole.NURSE,
            "phone": "555-0003"
        },
        {
            "email": "receptionist@practice.com",
            "password": "reception123", 
            "first_name": "Mary",
            "last_name": "Johnson",
            "role": UserRole.RECEPTIONIST,
            "phone": "555-0004"
        }
    ]
    
    for user_data in sample_users:
        existing_user = db.query(User).filter(User.email == user_data["email"]).first()
        if not existing_user:
            user = User(
                email=user_data["email"],
                hashed_password=get_password_hash(user_data["password"]),
                first_name=user_data["first_name"],
                last_name=user_data["last_name"],
                role=user_data["role"],
                phone=user_data["phone"]
            )
            db.add(user)
            print(f"✅ Created user: {user_data['email']} / {user_data['password']}")
    
    db.commit()

def create_sample_patients(db: Session):
    """Create sample patients"""
    sample_patients = [
        {
            "patient_id": "P000001",
            "first_name": "Alice",
            "last_name": "Wilson",
            "date_of_birth": date(1985, 3, 15),
            "gender": Gender.FEMALE,
            "phone": "555-1001",
            "email": "alice.wilson@email.com",
            "address": "123 Main St, City, State 12345"
        },
        {
            "patient_id": "P000002", 
            "first_name": "Bob",
            "last_name": "Brown",
            "date_of_birth": date(1978, 7, 22),
            "gender": Gender.MALE,
            "phone": "555-1002",
            "email": "bob.brown@email.com",
            "address": "456 Oak Ave, City, State 12345"
        },
        {
            "patient_id": "P000003",
            "first_name": "Carol",
            "last_name": "Davis",
            "date_of_birth": date(1992, 11, 8),
            "gender": Gender.FEMALE,
            "phone": "555-1003",
            "email": "carol.davis@email.com",
            "address": "789 Pine Rd, City, State 12345"
        }
    ]
    
    for patient_data in sample_patients:
        existing_patient = db.query(Patient).filter(Patient.patient_id == patient_data["patient_id"]).first()
        if not existing_patient:
            patient = Patient(**patient_data)
            db.add(patient)
            print(f"✅ Created patient: {patient_data['first_name']} {patient_data['last_name']}")
    
    db.commit()

def main():
    """Main setup function"""
    print("🚀 Starting Practice Management System setup...")
    
    # Create tables
    create_tables()
    
    # Create database session
    db = SessionLocal()
    
    try:
        # Create users
        create_admin_user(db)
        create_sample_users(db)
        
        # Create sample patients
        create_sample_patients(db)
        
        print("\n🎉 Setup completed successfully!")
        print("\n📋 Login Credentials:")
        print("Admin: admin@practice.com / admin123")
        print("Doctor: doctor@practice.com / doctor123")
        print("Nurse: nurse@practice.com / nurse123")
        print("Receptionist: receptionist@practice.com / reception123")
        print("\n🌐 Access the application:")
        print("Backend API: http://localhost:8000")
        print("API Docs: http://localhost:8000/docs")
        print("Frontend: http://localhost:3000")
        
    except Exception as e:
        print(f"❌ Error during setup: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    main()