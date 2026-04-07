from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

VALID_USERNAME = "admin"
VALID_PASSWORD = "hotel123"

@app.route("/check_backend")
def check_backend():
    return jsonify({"status": "Backend connected"}), 200

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    if data.get("username") == VALID_USERNAME and data.get("password") == VALID_PASSWORD:
        return jsonify({"message": "Login successful"}), 200
    else:
        return jsonify({"message": "Invalid credentials"}), 401

if __name__ == "__main__":
    app.run(debug=True)
