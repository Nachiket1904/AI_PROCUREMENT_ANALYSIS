"""
ProcureAI - AI-Based Smart Procurement Platform for MSMEs
Flask Backend
"""

import os
import json
import requests
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "procureai-msme-secret-2024")

ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "")

# ─────────────────────────────────────────────────────────────────────────────
# Routes
# ─────────────────────────────────────────────────────────────────────────────

@app.route("/")
def index():
    """Main dashboard page."""
    return render_template("index.html")


@app.route("/api/generate-contract", methods=["POST"])
def generate_contract():
    """
    Backend proxy for AI contract generation.
    Keeps the API key server-side (never exposed to browser).
    """
    if not ANTHROPIC_API_KEY:
        return jsonify({"error": "ANTHROPIC_API_KEY not configured on server."}), 500

    data = request.get_json()
    vendor   = data.get("vendor", "")
    material = data.get("material", "")
    qty      = data.get("qty", "")
    price    = data.get("price", "")
    delivery = data.get("delivery", "")
    terms    = data.get("terms", "")

    try:
        total_value = float(qty) * float(price)
    except (ValueError, TypeError):
        total_value = 0

    prompt = f"""You are a procurement contract specialist for Indian MSMEs. Draft a professional 
procurement contract with the following details:
- Vendor: {vendor}
- Material: {material}
- Quantity: {qty} MT
- Unit Price: ₹{price}/MT
- Total Value: ₹{total_value:,.0f}
- Delivery Days: {delivery} days
- Payment Terms: {terms}

Include these sections: Parties, Scope of Supply, Price & Payment Terms, Delivery Schedule, 
Quality Standards, Penalty Clause, GST Compliance (CGST/SGST breakup), Dispute Resolution 
(per Indian Arbitration & Conciliation Act 1996), Governing Law (Indian jurisdiction).
Keep it concise but legally sound. Use professional contract language."""

    headers = {
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
    }
    payload = {
        "model": "claude-opus-4-5",
        "max_tokens": 1500,
        "messages": [{"role": "user", "content": prompt}],
    }

    resp = requests.post(
        "https://api.anthropic.com/v1/messages",
        headers=headers,
        json=payload,
        timeout=60,
    )

    if resp.status_code != 200:
        return jsonify({"error": f"Anthropic API error: {resp.status_code}", "detail": resp.text}), 502

    result = resp.json()
    contract_text = result["content"][0]["text"]
    return jsonify({"contract": contract_text})


@app.route("/api/price-data", methods=["GET"])
def price_data():
    """Return raw material price data (mock — replace with live API)."""
    data = {
        "Steel":   {"current": 68500, "predicted": 76800, "trend": "up",   "confidence": 91,
                    "history": [62000, 64000, 66000, 65000, 68500], "unit": "₹/MT"},
        "Cotton":  {"current": 58200, "predicted": 54000, "trend": "down", "confidence": 87,
                    "history": [60000, 62000, 59000, 58200, 57000], "unit": "₹/Quintal"},
        "Plastic": {"current": 112,   "predicted": 118,   "trend": "up",   "confidence": 78,
                    "history": [100, 105, 108, 110, 112], "unit": "₹/Kg"},
        "Copper":  {"current": 785,   "predicted": 760,   "trend": "down", "confidence": 83,
                    "history": [820, 800, 790, 785, 778], "unit": "₹/Kg"},
        "Cement":  {"current": 385,   "predicted": 400,   "trend": "up",   "confidence": 89,
                    "history": [360, 370, 375, 382, 385], "unit": "₹/Bag"},
    }
    return jsonify(data)


@app.route("/api/vendors", methods=["GET"])
def vendors():
    """Return vendor list (mock — replace with DB query)."""
    data = [
        {"name": "Kumar Steel Works",  "location": "Pune",    "rating": 4.7, "price": 67800, "delivery": 5,  "quality": 96, "compliance": 98, "score": 94},
        {"name": "Bharat Alloys Ltd",  "location": "Surat",   "rating": 4.5, "price": 65500, "delivery": 7,  "quality": 91, "compliance": 95, "score": 89},
        {"name": "Shree Metal Traders","location": "Mumbai",   "rating": 4.2, "price": 69000, "delivery": 3,  "quality": 94, "compliance": 90, "score": 87},
        {"name": "Global Supply Co.",  "location": "Chennai",  "rating": 3.9, "price": 64000, "delivery": 10, "quality": 85, "compliance": 88, "score": 79},
        {"name": "Rajesh Metals",      "location": "Delhi",    "rating": 3.5, "price": 63000, "delivery": 12, "quality": 82, "compliance": 80, "score": 71},
    ]
    return jsonify(data)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
