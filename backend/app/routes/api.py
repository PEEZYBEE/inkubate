from flask import Blueprint, current_app, jsonify, request
from flask_mail import Message

from app import mail
from app.models import as_payload
from app.utils.email import persist_contact_message


api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.get("/health")
def health_check():
	return jsonify({"ok": True, "service": "inkubate-api"}), 200


@api_bp.get("/content")
def content():
	return jsonify(as_payload()), 200


@api_bp.post("/contact")
def contact():
	data = request.get_json(silent=True) or {}
	required_fields = ["name", "email", "message"]
	missing = [field for field in required_fields if not str(data.get(field, "")).strip()]

	if missing:
		return (
			jsonify(
				{
					"ok": False,
					"error": "Validation failed",
					"missing": missing,
				}
			),
			400,
		)

	name = data["name"].strip()
	sender_email = data["email"].strip()
	phone = str(data.get("phone", "")).strip()
	service_interest = str(data.get("service_interest", "")).strip()
	message_body = data["message"].strip()

	saved_to = persist_contact_message(
		{
			"name": name,
			"email": sender_email,
			"phone": phone,
			"service_interest": service_interest,
			"message": message_body,
		}
	)

	recipient = current_app.config.get("CONTACT_RECIPIENT")
	email_sent = False
	if recipient:
		message = Message(
			subject=f"New Contact Form Submission from {name}",
			recipients=[recipient],
			reply_to=sender_email,
			body=f"""New contact form submission received.

Name: {name}
Email: {sender_email}
Phone: {phone or 'Not provided'}
Service Interest: {service_interest or 'Not specified'}

Message:
{message_body}
""",
		)
		try:
			mail.send(message)
			email_sent = True
		except Exception:
			current_app.logger.exception("Failed to send contact notification email")

	return (
		jsonify(
			{
				"ok": True,
				"message": "Thank you. Your request has been received.",
				"savedTo": str(saved_to),
				"emailSent": email_sent,
			}
		),
		201,
	)
