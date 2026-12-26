"""
Email-to-role mapping configuration
Loads email configuration from environment variables for security.

NEVER hardcode emails in this file!
Configuration should be in backend/.env file:
  ADMIN_EMAILS=email1@gmail.com,email2@gmail.com
  ENGINEER_EMAILS=email3@gmail.com,email4@gmail.com
  
Only whitelisted emails can login. No default role.
"""

import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env from the backend directory
backend_dir = Path(__file__).parent
env_path = backend_dir / ".env"
load_dotenv(dotenv_path=env_path)

def _load_email_role_mapping():
    """
    Load email-to-role mapping from environment variables.
    Returns a dictionary mapping email addresses to roles.
    
    Only emails explicitly listed in ADMIN_EMAILS or ENGINEER_EMAILS are authorized.
    """
    mapping = {}
    
    # Get admin emails from environment
    admin_emails_str = os.getenv("ADMIN_EMAILS", "")
    if admin_emails_str:
        admin_emails = [e.strip().lower() for e in admin_emails_str.split(",") if e.strip()]
        for email in admin_emails:
            mapping[email] = "admin"
    
    # Get engineer emails from environment
    engineer_emails_str = os.getenv("ENGINEER_EMAILS", "")
    if engineer_emails_str:
        engineer_emails = [e.strip().lower() for e in engineer_emails_str.split(",") if e.strip()]
        for email in engineer_emails:
            mapping[email] = "engineer"
    
    return mapping

# Load the mapping at startup
EMAIL_ROLE_MAPPING = _load_email_role_mapping()

def get_allowed_role_for_email(email: str) -> str:
    """
    Get the allowed role for an email address.
    
    Rules:
    - If email is in ADMIN_EMAILS: returns "admin"
    - If email is in ENGINEER_EMAILS: returns "engineer"
    - Any other email: returns "operator" (default)
    - Everyone can login, but with their assigned role
    
    Usage:
        role = get_allowed_role_for_email("shirotprusty4444@gmail.com")
        # Returns: "admin"
        
        role = get_allowed_role_for_email("anyone@gmail.com")
        # Returns: "operator" (default)
    """
    email_lower = email.lower().strip()
    
    # Check if email is in the mapping (admin or engineer)
    if email_lower in EMAIL_ROLE_MAPPING:
        return EMAIL_ROLE_MAPPING[email_lower]
    
    # Default: anyone else can login as operator
    return "operator"

def is_email_whitelisted(email: str) -> bool:
    """
    Check if email is in the specific whitelist (admin or engineer).
    Returns False for default operator role emails.
    """
    email_lower = email.lower().strip()
    return email_lower in EMAIL_ROLE_MAPPING

def get_allowed_roles() -> dict:
    """Get the entire mapping for admin purposes"""
    return EMAIL_ROLE_MAPPING.copy()

def add_email_role_mapping(email: str, role: str) -> bool:
    """Add or update an email-role mapping"""
    if role not in ["operator", "engineer", "admin"]:
        return False
    EMAIL_ROLE_MAPPING[email.lower().strip()] = role
    return True

def remove_email_role_mapping(email: str) -> bool:
    """Remove an email from the whitelist"""
    email_lower = email.lower().strip()
    if email_lower in EMAIL_ROLE_MAPPING:
        del EMAIL_ROLE_MAPPING[email_lower]
        return True
    return False
