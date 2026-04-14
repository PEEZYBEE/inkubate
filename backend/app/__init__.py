from flask import Flask, jsonify
from flask_cors import CORS
from flask_mail import Mail

from app.config import Config


mail = Mail()

from app.routes.admin import admin_bp
from app.routes.api import api_bp


def create_app() -> Flask:
	app = Flask(__name__)
	app.config.from_object(Config)

	CORS(app, resources={r"/*": {"origins": app.config["CORS_ORIGINS"]}})
	mail.init_app(app)

	app.register_blueprint(api_bp)
	app.register_blueprint(admin_bp)

	@app.get("/")
	def root():
		return jsonify({"service": app.config["API_TITLE"], "version": app.config["API_VERSION"]})

	return app
