# ProcureAI — AI-Based Smart Procurement Platform for MSMEs

> **"Intelligence for India's Supply Chain"**

A Flask-based AI procurement platform tailored for Indian MSMEs, featuring:

- 📈 **Price Intelligence** — ML-powered raw material price forecasting
- 🏭 **Vendor Selection** — Multi-factor AI scoring to find the best vendors
- 📄 **Contract AI** — Auto-draft GST-compliant contracts (via Claude API)
- ✅ **Compliance** — Real-time MSME/GST/regulatory compliance monitoring
- 💎 **SaaS Pricing** — Subscription tiers + financial projections

---

## Quick Start

### 1. Install dependencies

```bash
pip install -r requirements.txt
```

### 2. Configure environment

```bash
copy .env.example .env
# Edit .env and set your ANTHROPIC_API_KEY
```

### 3. Run the app

```bash
python app.py
```

Then open **http://localhost:5000** in your browser.

---

## Project Structure

```
Rtutja_work/
├── app.py                  # Flask app & API routes
├── requirements.txt        # Python dependencies
├── .env.example            # Environment variable template
├── .env                    # Your local secrets (git-ignored)
├── templates/
│   └── index.html          # Main HTML template
└── static/
    ├── css/
    │   └── style.css       # Dark-theme design system
    └── js/
        └── app.js          # Vanilla JS application logic
```

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Main dashboard |
| POST | `/api/generate-contract` | AI contract generation (server-side proxy) |
| GET | `/api/price-data` | Raw material price data |
| GET | `/api/vendors` | Vendor list |

---

## Revenue Model (Business Plan)

| Stream | Model | Details |
|--------|-------|---------|
| Subscription | SaaS | Starter ₹2,999 / Growth ₹7,999 / Enterprise ₹19,999 per month |
| Transaction Commission | 0.3% | On orders > ₹1L |

### Financial Projections

| Year | Subscribers | ARR |
|------|-------------|-----|
| Y1 | 500 | ₹3.6 Cr |
| Y2 | 2,000 | ₹14.4 Cr |
| Y3 | 6,000 | ₹48 Cr |

Break-even: **Month 14**

---

## Tech Stack

- **Backend**: Python 3.11+, Flask 3.x
- **AI**: Anthropic Claude (contract drafting)
- **Frontend**: Vanilla HTML/CSS/JS (zero build step)
- **Fonts**: Inter, JetBrains Mono (Google Fonts)

---

## Target Market

- **Primary**: Indian MSMEs (63M+ registered, manufacturing sector)
- **Geography**: Pan-India, Phase 1 focus: Maharashtra, Gujarat, Tamil Nadu
- **Buyer personas**: Procurement managers, MSME owners, finance heads
