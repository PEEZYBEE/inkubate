import os
from pathlib import Path

from dotenv import load_dotenv


load_dotenv(Path(__file__).resolve().parents[1] / ".env")


class Config:
	SECRET_KEY = os.getenv("SECRET_KEY", "inkubate-dev-secret")
	JSON_SORT_KEYS = False
	API_TITLE = "Inkubate API"
	API_VERSION = "1.0.0"
	CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")
	CONTACT_EMAIL = os.getenv("CONTACT_EMAIL", "info@inkubate.co.ke")
	MAIL_SERVER = os.environ.get("MAIL_SERVER", "smtp.sendgrid.net")
	MAIL_PORT = int(os.environ.get("MAIL_PORT", 587))
	MAIL_USE_TLS = os.environ.get("MAIL_USE_TLS", "True") == "True"
	MAIL_USERNAME = os.environ.get("MAIL_USERNAME", "apikey")
	MAIL_PASSWORD = os.environ.get("MAIL_PASSWORD") or os.environ.get("SENDGRID_API_KEY")
	MAIL_DEFAULT_SENDER = os.environ.get("MAIL_DEFAULT_SENDER") or os.environ.get("SENDGRID_FROM_EMAIL")
	CONTACT_RECIPIENT = os.environ.get("CONTACT_RECIPIENT", CONTACT_EMAIL)
