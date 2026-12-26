"""
Role validation and enforcement logic
Validates that users can only access their assigned roles
"""

from fastapi import HTTPException, status
from email_roles import get_allowed_role_for_email, is_email_whitelisted
from sqlalchemy.orm import Session
from database import Base
from sqlalchemy import Column, String, DateTime
from datetime import datetime
import uuid

class UserRole(Base):
    """Store user role assignments and enforce consistency"""
    __tablename__ = "user_roles"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, nullable=False, index=True)
    assigned_role = Column(String, nullable=False)  # operator, engineer, admin
    assigned_at = Column(DateTime, default=datetime.utcnow)
    assigned_by = Column(String, default="system")  # admin email or "system"
    is_locked = Column(String, default=True)  # Role cannot be changed once assigned

def validate_email_and_role(email: str, requested_role: str) -> tuple[bool, str]:
    """
    Validate that the email is allowed to have the requested role.
    
    Returns: (is_valid, error_message)
    """
    email_lower = email.lower().strip()
    
    # Check if email is whitelisted
    allowed_role = get_allowed_role_for_email(email_lower)
    
    if allowed_role is None:
        return False, f"Email '{email}' is not authorized to access this system. Contact your administrator."
    
    # Check if requested role matches allowed role
    if requested_role.lower() != allowed_role.lower():
        return False, f"Email '{email}' can only access as '{allowed_role}', not '{requested_role}'. Contact your administrator."
    
    return True, ""

def enforce_role_on_registration(email: str, requested_role: str, db: Session) -> tuple[bool, str]:
    """
    Enforce role assignment during user registration.
    Email must be whitelisted and role must match.
    
    Returns: (is_valid, error_message)
    """
    is_valid, error_msg = validate_email_and_role(email, requested_role)
    
    if not is_valid:
        return False, error_msg
    
    # Check if user already has a role assigned
    existing = db.query(UserRole).filter(UserRole.email == email.lower()).first()
    if existing:
        # User already registered, verify they're using the same role
        if existing.assigned_role != requested_role.lower():
            return False, f"User already registered with role '{existing.assigned_role}'. Cannot change roles."
        return True, ""
    
    # Create new role assignment
    allowed_role = get_allowed_role_for_email(email.lower())
    user_role = UserRole(
        email=email.lower(),
        assigned_role=allowed_role,
        assigned_by="system"
    )
    db.add(user_role)
    db.commit()
    
    return True, ""

def enforce_role_on_login(email: str, login_role: str, db: Session) -> tuple[bool, str]:
    """
    Enforce role on login. Email must match allowed role.
    
    Returns: (is_valid, error_message)
    """
    is_valid, error_msg = validate_email_and_role(email, login_role)
    
    if not is_valid:
        return False, error_msg
    
    # Check database for existing role assignment
    existing = db.query(UserRole).filter(UserRole.email == email.lower()).first()
    
    if existing and existing.assigned_role != login_role.lower():
        return False, f"Your account has role '{existing.assigned_role}', but you're trying to login as '{login_role}'."
    
    return True, ""

def get_user_role(email: str, db: Session) -> str | None:
    """Get the assigned role for a user"""
    user_role = db.query(UserRole).filter(UserRole.email == email.lower()).first()
    if user_role:
        return user_role.assigned_role
    
    # Fallback to email_roles mapping
    return get_allowed_role_for_email(email)

def raise_unauthorized_role(email: str, requested_role: str, allowed_role: str):
    """Raise an HTTPException for unauthorized role access"""
    raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail=f"Unauthorized: Email '{email}' is assigned role '{allowed_role}', not '{requested_role}'."
    )
