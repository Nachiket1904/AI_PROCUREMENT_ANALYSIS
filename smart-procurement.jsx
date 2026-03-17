import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0a0f1e",
  card: "#111827",
  cardBorder: "#1e2d45",
  accent: "#00c9a7",
  accentDim: "#00c9a720",
  blue: "#3b82f6",
  blueDim: "#3b82f620",
  orange: "#f59e0b",
  orangeDim: "#f59e0b20",
  red: "#ef4444",
  redDim: "#ef444420",
  text: "#e2e8f0",
  muted: "#64748b",
  sidebar: "#0d1526",
};

const MODULES = [
  { id: "dashboard", label: "Dashboard", icon: "⬡" },
  { id: "price", label: "Price Intelligence", icon: "📈" },
  { id: "vendor", label: "Vendor Selection", icon: "🏭" },
  { id: "contract", label: "Contract AI", icon: "📄" },
  { id: "compliance", label: "Compliance", icon: "✅" },
  { id: "pricing", label: "SaaS Pricing", icon: "💎" },
];

// ─── Mini chart using SVG ───────────────────────────────────────────────────
function SparkLine({ data, color = COLORS.accent, width = 120, height = 40 }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / (max - min || 1)) * height;
    return `${x},${y}`;
  });
  return (
    <svg width={width} height={height}>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Stat Card ──────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, color = COLORS.accent, spark }) {
  return (
    <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 12, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
      <span style={{ color: COLORS.muted, fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>{label}</span>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <span style={{ color, fontSize: 28, fontWeight: 700, fontFamily: "'Courier Prime', monospace" }}>{value}</span>
        {spark && <SparkLine data={spark} color={color} />}
      </div>
      {sub && <span style={{ color: COLORS.muted, fontSize: 12 }}>{sub}</span>}
    </div>
  );
}

// ─── Badge ──────────────────────────────────────────────────────────────────
function Badge({ text, color = COLORS.accent }) {
  return (
    <span style={{ background: color + "25", color, border: `1px solid ${color}50`, borderRadius: 6, padding: "2px 10px", fontSize: 11, fontWeight: 600, letterSpacing: 0.5 }}>
      {text}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// DASHBOARD MODULE
// ═══════════════════════════════════════════════════════════════════════════
function Dashboard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: 0 }}>Procurement Overview</h2>
        <p style={{ color: COLORS.muted, marginTop: 4 }}>Real-time intelligence for your supply chain</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        <StatCard label="Cost Savings This Month" value="₹3.2L" sub="↑ 18% vs last month" color={COLORS.accent} spark={[2.1,2.4,2.0,2.8,3.2]} />
        <StatCard label="Active Vendors" value="47" sub="12 newly onboarded" color={COLORS.blue} spark={[30,35,38,42,47]} />
        <StatCard label="Contracts Drafted" value="134" sub="AI-generated, compliance checked" color={COLORS.orange} spark={[80,95,110,120,134]} />
        <StatCard label="Avg. Price Accuracy" value="94.2%" sub="AI prediction score" color={COLORS.accent} spark={[88,90,91,93,94]} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 12, padding: 24 }}>
          <h3 style={{ color: COLORS.text, margin: "0 0 16px", fontSize: 15 }}>Recent AI Procurement Alerts</h3>
          {[
            { msg: "Steel prices expected to rise 12% in next 30 days — stock now", level: "warning", time: "2 min ago" },
            { msg: "Vendor 'Rajesh Metals' flagged for delayed delivery (3 incidents)", level: "danger", time: "1 hr ago" },
            { msg: "Optimal cotton procurement window: Next 7 days (harvest season)", level: "success", time: "3 hr ago" },
            { msg: "Contract #CR-2041 auto-renewed. GST clause updated per new rules", level: "info", time: "Yesterday" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 0", borderBottom: i < 3 ? `1px solid ${COLORS.cardBorder}` : "none" }}>
              <span style={{ fontSize: 18 }}>{a.level === "warning" ? "⚠️" : a.level === "danger" ? "🔴" : a.level === "success" ? "✅" : "ℹ️"}</span>
              <div style={{ flex: 1 }}>
                <p style={{ color: COLORS.text, margin: 0, fontSize: 13 }}>{a.msg}</p>
                <span style={{ color: COLORS.muted, fontSize: 11 }}>{a.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 12, padding: 24 }}>
          <h3 style={{ color: COLORS.text, margin: "0 0 16px", fontSize: 15 }}>Spend by Category</h3>
          {[
            { name: "Raw Materials", pct: 62, color: COLORS.accent },
            { name: "Packaging", pct: 18, color: COLORS.blue },
            { name: "Logistics", pct: 12, color: COLORS.orange },
            { name: "Services", pct: 8, color: COLORS.muted },
          ].map((c, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ color: COLORS.text, fontSize: 12 }}>{c.name}</span>
                <span style={{ color: c.color, fontSize: 12, fontWeight: 700 }}>{c.pct}%</span>
              </div>
              <div style={{ background: "#1e2d45", borderRadius: 4, height: 6 }}>
                <div style={{ width: `${c.pct}%`, background: c.color, height: 6, borderRadius: 4, transition: "width 1s ease" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// PRICE INTELLIGENCE MODULE
// ═══════════════════════════════════════════════════════════════════════════
function PriceIntelligence() {
  const [selected, setSelected] = useState("Steel");
  const materials = {
    Steel: { current: 68500, predicted: 76800, trend: "up", confidence: 91, history: [62000, 64000, 66000, 65000, 68500], unit: "₹/MT" },
    Cotton: { current: 58200, predicted: 54000, trend: "down", confidence: 87, history: [60000, 62000, 59000, 58200, 57000], unit: "₹/Quintal" },
    Plastic: { current: 112, predicted: 118, trend: "up", confidence: 78, history: [100, 105, 108, 110, 112], unit: "₹/Kg" },
    Copper: { current: 785, predicted: 760, trend: "down", confidence: 83, history: [820, 800, 790, 785, 778], unit: "₹/Kg" },
    Cement: { current: 385, predicted: 400, trend: "up", confidence: 89, history: [360, 370, 375, 382, 385], unit: "₹/Bag" },
  };

  const mat = materials[selected];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: 0 }}>AI Price Intelligence</h2>
        <p style={{ color: COLORS.muted, marginTop: 4 }}>Predict raw material price fluctuations using ML models trained on market data</p>
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {Object.keys(materials).map(m => (
          <button key={m} onClick={() => setSelected(m)} style={{ background: selected === m ? COLORS.accent : COLORS.card, color: selected === m ? "#000" : COLORS.muted, border: `1px solid ${selected === m ? COLORS.accent : COLORS.cardBorder}`, borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
            {m}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        <StatCard label="Current Market Price" value={`${mat.unit === "₹/MT" ? "₹" + (mat.current / 1000).toFixed(1) + "K" : "₹" + mat.current}`} sub={mat.unit} color={COLORS.text} />
        <StatCard label="30-Day AI Prediction" value={`${mat.unit === "₹/MT" ? "₹" + (mat.predicted / 1000).toFixed(1) + "K" : "₹" + mat.predicted}`} sub={mat.trend === "up" ? "📈 Rising trend" : "📉 Falling trend"} color={mat.trend === "up" ? COLORS.red : COLORS.accent} />
        <StatCard label="Prediction Confidence" value={`${mat.confidence}%`} sub="Based on 3yr historical + macro data" color={COLORS.orange} />
      </div>

      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 12, padding: 24 }}>
        <h3 style={{ color: COLORS.text, margin: "0 0 20px", fontSize: 15 }}>Price Trend — {selected}</h3>
        <svg width="100%" height="160" viewBox="0 0 600 160" preserveAspectRatio="none">
          {mat.history.map((v, i) => {
            const min = Math.min(...mat.history) * 0.98;
            const max = Math.max(...mat.history) * 1.02;
            const x = (i / (mat.history.length - 1)) * 580 + 10;
            const y = 150 - ((v - min) / (max - min)) * 130;
            return (
              <g key={i}>
                {i > 0 && (
                  <line
                    x1={(((i - 1) / (mat.history.length - 1)) * 580 + 10)}
                    y1={150 - ((mat.history[i - 1] - min) / (max - min)) * 130}
                    x2={x} y2={y}
                    stroke={COLORS.accent} strokeWidth="2.5"
                  />
                )}
                <circle cx={x} cy={y} r="5" fill={COLORS.accent} />
                <text x={x} y={y - 10} fill={COLORS.muted} fontSize="10" textAnchor="middle">
                  {mat.unit === "₹/MT" ? (v / 1000).toFixed(0) + "K" : v}
                </text>
              </g>
            );
          })}
          <line x1="580" y1="0" x2="580" y2="160" stroke={COLORS.orange} strokeWidth="1.5" strokeDasharray="4" />
          <text x="585" y="20" fill={COLORS.orange} fontSize="10">Predicted</text>
        </svg>
      </div>

      <div style={{ background: COLORS.accentDim, border: `1px solid ${COLORS.accent}40`, borderRadius: 12, padding: 20 }}>
        <p style={{ color: COLORS.accent, fontWeight: 700, margin: "0 0 6px" }}>🤖 AI Recommendation</p>
        <p style={{ color: COLORS.text, margin: 0, fontSize: 14 }}>
          {mat.trend === "up"
            ? `Prices for ${selected} are projected to rise ${(((mat.predicted - mat.current) / mat.current) * 100).toFixed(1)}% in 30 days. Recommend bulk procurement within the next 7-10 days to lock in current rates. Potential savings: ₹${((mat.predicted - mat.current) * 5 / 100).toFixed(0)} per 5MT order.`
            : `Prices for ${selected} are expected to fall ${(((mat.current - mat.predicted) / mat.current) * 100).toFixed(1)}% in 30 days. Defer bulk purchasing. Maintain minimum inventory levels and renegotiate vendor contracts closer to the dip.`}
        </p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// VENDOR SELECTION MODULE
// ═══════════════════════════════════════════════════════════════════════════
function VendorSelection() {
  const [sorted, setSorted] = useState("score");
  const vendors = [
    { name: "Kumar Steel Works", location: "Pune", rating: 4.7, price: 67800, delivery: 5, quality: 96, compliance: 98, score: 94 },
    { name: "Bharat Alloys Ltd", location: "Surat", rating: 4.5, price: 65500, delivery: 7, quality: 91, compliance: 95, score: 89 },
    { name: "Shree Metal Traders", location: "Mumbai", rating: 4.2, price: 69000, delivery: 3, quality: 94, compliance: 90, score: 87 },
    { name: "Global Supply Co.", location: "Chennai", rating: 3.9, price: 64000, delivery: 10, quality: 85, compliance: 88, score: 79 },
    { name: "Rajesh Metals", location: "Delhi", rating: 3.5, price: 63000, delivery: 12, quality: 82, compliance: 80, score: 71 },
  ].sort((a, b) => b[sorted] - a[sorted]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: 0 }}>AI Vendor Selection</h2>
        <p style={{ color: COLORS.muted, marginTop: 4 }}>Multi-factor AI scoring for optimal vendor recommendation</p>
      </div>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <span style={{ color: COLORS.muted, fontSize: 13 }}>Sort by:</span>
        {["score", "price", "delivery", "quality"].map(s => (
          <button key={s} onClick={() => setSorted(s)} style={{ background: sorted === s ? COLORS.blue : COLORS.card, color: sorted === s ? "#fff" : COLORS.muted, border: `1px solid ${sorted === s ? COLORS.blue : COLORS.cardBorder}`, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 12, textTransform: "capitalize" }}>
            {s}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {vendors.map((v, i) => (
          <div key={v.name} style={{ background: COLORS.card, border: `1px solid ${i === 0 ? COLORS.accent : COLORS.cardBorder}`, borderRadius: 12, padding: 20, position: "relative" }}>
            {i === 0 && <Badge text="🏆 AI RECOMMENDED" color={COLORS.accent} />}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: i === 0 ? 12 : 0, flexWrap: "wrap", gap: 12 }}>
              <div>
                <h4 style={{ color: COLORS.text, margin: 0, fontSize: 15 }}>{v.name}</h4>
                <span style={{ color: COLORS.muted, fontSize: 12 }}>📍 {v.location} · ⭐ {v.rating}/5</span>
              </div>
              <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: COLORS.text, fontWeight: 700 }}>₹{(v.price / 1000).toFixed(1)}K</div>
                  <div style={{ color: COLORS.muted, fontSize: 11 }}>Price/MT</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: COLORS.text, fontWeight: 700 }}>{v.delivery} days</div>
                  <div style={{ color: COLORS.muted, fontSize: 11 }}>Lead Time</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: COLORS.text, fontWeight: 700 }}>{v.quality}%</div>
                  <div style={{ color: COLORS.muted, fontSize: 11 }}>Quality Score</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: COLORS.text, fontWeight: 700 }}>{v.compliance}%</div>
                  <div style={{ color: COLORS.muted, fontSize: 11 }}>Compliance</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: v.score >= 90 ? COLORS.accent : v.score >= 80 ? COLORS.orange : COLORS.red, fontWeight: 800, fontSize: 20 }}>{v.score}</div>
                  <div style={{ color: COLORS.muted, fontSize: 11 }}>AI Score</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// CONTRACT AI MODULE
// ═══════════════════════════════════════════════════════════════════════════
function ContractAI() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ vendor: "Kumar Steel Works", material: "Steel", qty: "50", price: "67800", delivery: "15", terms: "NET30" });
  const [contract, setContract] = useState("");
  const [loading, setLoading] = useState(false);

  const generateContract = async () => {
    setLoading(true);
    setStep(2);
    const prompt = `You are a procurement contract specialist for Indian MSMEs. Draft a professional procurement contract with the following details:
- Vendor: ${form.vendor}
- Material: ${form.material}
- Quantity: ${form.qty} MT
- Unit Price: ₹${form.price}/MT
- Total Value: ₹${(parseFloat(form.qty) * parseFloat(form.price)).toLocaleString()}
- Delivery Days: ${form.delivery} days
- Payment Terms: ${form.terms}
Include: parties, scope, price & payment, delivery, quality standards, penalty clause, GST compliance, dispute resolution (Indian Arbitration Act). Keep it concise but legally sound.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] }),
      });
      const data = await res.json();
      setContract(data.content[0].text);
    } catch (e) {
      setContract("Error generating contract. Please check your API connection.");
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: 0 }}>AI Contract Drafting</h2>
        <p style={{ color: COLORS.muted, marginTop: 4 }}>Auto-generate legally compliant procurement contracts with GST & Indian law compliance</p>
      </div>

      {step < 2 && (
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 12, padding: 28 }}>
          <h3 style={{ color: COLORS.text, margin: "0 0 20px", fontSize: 15 }}>Contract Parameters</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { key: "vendor", label: "Vendor Name" },
              { key: "material", label: "Material" },
              { key: "qty", label: "Quantity (MT)" },
              { key: "price", label: "Unit Price (₹)" },
              { key: "delivery", label: "Delivery Days" },
              { key: "terms", label: "Payment Terms" },
            ].map(f => (
              <div key={f.key}>
                <label style={{ color: COLORS.muted, fontSize: 12, display: "block", marginBottom: 6 }}>{f.label}</label>
                <input
                  value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  style={{ width: "100%", background: "#0a0f1e", border: `1px solid ${COLORS.cardBorder}`, borderRadius: 8, padding: "10px 12px", color: COLORS.text, fontSize: 14, boxSizing: "border-box" }}
                />
              </div>
            ))}
          </div>
          <button onClick={generateContract} style={{ marginTop: 24, background: COLORS.accent, color: "#000", border: "none", borderRadius: 8, padding: "12px 28px", cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
            🤖 Generate Contract with AI
          </button>
        </div>
      )}

      {step === 2 && (
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 12, padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ color: COLORS.text, margin: 0, fontSize: 15 }}>AI-Generated Contract</h3>
            <div style={{ display: "flex", gap: 10 }}>
              <Badge text="GST Compliant" color={COLORS.accent} />
              <Badge text="Indian Law" color={COLORS.blue} />
              <button onClick={() => { setStep(0); setContract(""); }} style={{ background: "transparent", border: `1px solid ${COLORS.cardBorder}`, color: COLORS.muted, borderRadius: 8, padding: "4px 12px", cursor: "pointer", fontSize: 12 }}>
                New Contract
              </button>
            </div>
          </div>
          {loading ? (
            <div style={{ textAlign: "center", padding: 40, color: COLORS.accent }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>⚙️</div>
              <p>AI is drafting your contract...</p>
            </div>
          ) : (
            <pre style={{ color: COLORS.text, fontSize: 12, lineHeight: 1.8, whiteSpace: "pre-wrap", fontFamily: "'Courier Prime', monospace", background: "#0a0f1e", padding: 20, borderRadius: 8, maxHeight: 400, overflowY: "auto" }}>
              {contract}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPLIANCE MODULE
// ═══════════════════════════════════════════════════════════════════════════
function Compliance() {
  const checks = [
    { name: "GST Registration Valid", status: "pass", detail: "GSTIN verified with GSTN portal" },
    { name: "MSME Udyam Registration", status: "pass", detail: "Category: Small Enterprise" },
    { name: "PAN Verification", status: "pass", detail: "Active, linked to GSTIN" },
    { name: "Trade License", status: "warn", detail: "Expires in 45 days — renewal required" },
    { name: "Quality Certification (ISO)", status: "pass", detail: "ISO 9001:2015 valid till Dec 2025" },
    { name: "E-Way Bill Compliance", status: "pass", detail: "All shipments above ₹50K covered" },
    { name: "TDS Compliance (194C)", status: "warn", detail: "3 payments pending TDS deduction" },
    { name: "Payment Gateway KYC", status: "fail", detail: "KYC documents expired — update required" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: 0 }}>Compliance Dashboard</h2>
        <p style={{ color: COLORS.muted, marginTop: 4 }}>Real-time compliance monitoring for GST, MSME, and Indian regulatory requirements</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        <StatCard label="Checks Passing" value="5/8" color={COLORS.accent} />
        <StatCard label="Warnings" value="2" color={COLORS.orange} />
        <StatCard label="Critical Failures" value="1" color={COLORS.red} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {checks.map((c, i) => (
          <div key={i} style={{ background: COLORS.card, border: `1px solid ${c.status === "fail" ? COLORS.red + "60" : c.status === "warn" ? COLORS.orange + "60" : COLORS.cardBorder}`, borderRadius: 10, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 20 }}>{c.status === "pass" ? "✅" : c.status === "warn" ? "⚠️" : "❌"}</span>
            <div style={{ flex: 1 }}>
              <p style={{ color: COLORS.text, margin: 0, fontWeight: 600, fontSize: 14 }}>{c.name}</p>
              <p style={{ color: COLORS.muted, margin: "2px 0 0", fontSize: 12 }}>{c.detail}</p>
            </div>
            <Badge text={c.status.toUpperCase()} color={c.status === "pass" ? COLORS.accent : c.status === "warn" ? COLORS.orange : COLORS.red} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SAAS PRICING MODULE
// ═══════════════════════════════════════════════════════════════════════════
function SaaSPricing() {
  const plans = [
    {
      name: "Starter",
      price: 2999,
      target: "Micro enterprises (< ₹1Cr turnover)",
      features: ["Up to 10 vendors", "Basic price alerts", "5 AI contracts/month", "Email support"],
      color: COLORS.blue,
    },
    {
      name: "Growth",
      price: 7999,
      target: "Small enterprises (₹1–10Cr turnover)",
      features: ["Up to 50 vendors", "Advanced price prediction", "Unlimited AI contracts", "Compliance dashboard", "Priority support"],
      color: COLORS.accent,
      popular: true,
    },
    {
      name: "Enterprise",
      price: 19999,
      target: "Medium enterprises (₹10Cr+ turnover)",
      features: ["Unlimited vendors", "Custom ML models", "API integration (ERP/Tally)", "Dedicated CSM", "SLA guarantee", "Custom compliance rules"],
      color: COLORS.orange,
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 700, margin: 0 }}>SaaS Pricing Model</h2>
        <p style={{ color: COLORS.muted, marginTop: 4 }}>Subscription + 0.3% transaction commission on procurement orders above ₹1L</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {plans.map(p => (
          <div key={p.name} style={{ background: COLORS.card, border: `2px solid ${p.popular ? p.color : COLORS.cardBorder}`, borderRadius: 16, padding: 28, position: "relative" }}>
            {p.popular && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: COLORS.accent, color: "#000", padding: "3px 14px", borderRadius: 20, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>MOST POPULAR</div>}
            <h3 style={{ color: p.color, margin: "0 0 4px", fontSize: 18 }}>{p.name}</h3>
            <p style={{ color: COLORS.muted, fontSize: 11, margin: "0 0 20px" }}>{p.target}</p>
            <div style={{ marginBottom: 20 }}>
              <span style={{ color: COLORS.text, fontSize: 32, fontWeight: 800 }}>₹{p.price.toLocaleString()}</span>
              <span style={{ color: COLORS.muted, fontSize: 13 }}>/month</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {p.features.map((f, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <span style={{ color: p.color, fontSize: 14 }}>✓</span>
                  <span style={{ color: COLORS.text, fontSize: 13 }}>{f}</span>
                </div>
              ))}
            </div>
            <button style={{ marginTop: 24, width: "100%", background: p.popular ? p.color : "transparent", color: p.popular ? "#000" : p.color, border: `1px solid ${p.color}`, borderRadius: 8, padding: "11px 0", cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
              Start Free Trial
            </button>
          </div>
        ))}
      </div>

      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 12, padding: 24 }}>
        <h3 style={{ color: COLORS.text, margin: "0 0 16px", fontSize: 15 }}>Financial Projections (Year 1–3)</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {[
            { year: "Year 1", subs: 500, arr: "₹3.6Cr", breakeven: "Month 14", color: COLORS.blue },
            { year: "Year 2", subs: 2000, arr: "₹14.4Cr", breakeven: "Profitable", color: COLORS.orange },
            { year: "Year 3", subs: 6000, arr: "₹48Cr", breakeven: "3x ROI", color: COLORS.accent },
          ].map(y => (
            <div key={y.year} style={{ background: "#0a0f1e", borderRadius: 10, padding: 20, textAlign: "center" }}>
              <div style={{ color: y.color, fontWeight: 800, fontSize: 18 }}>{y.year}</div>
              <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 4 }}>{y.subs} subscribers</div>
              <div style={{ color: COLORS.text, fontSize: 24, fontWeight: 700, marginTop: 8 }}>{y.arr}</div>
              <div style={{ color: COLORS.muted, fontSize: 12 }}>ARR</div>
              <Badge text={y.breakeven} color={y.color} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [active, setActive] = useState("dashboard");

  const renderModule = () => {
    switch (active) {
      case "dashboard": return <Dashboard />;
      case "price": return <PriceIntelligence />;
      case "vendor": return <VendorSelection />;
      case "contract": return <ContractAI />;
      case "compliance": return <Compliance />;
      case "pricing": return <SaaSPricing />;
      default: return <Dashboard />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: COLORS.bg, fontFamily: "'Segoe UI', system-ui, sans-serif", overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: COLORS.sidebar, borderRight: `1px solid ${COLORS.cardBorder}`, display: "flex", flexDirection: "column", padding: "0 0 20px" }}>
        <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid ${COLORS.cardBorder}` }}>
          <div style={{ color: COLORS.accent, fontWeight: 800, fontSize: 16, letterSpacing: 0.5 }}>⬡ ProcureAI</div>
          <div style={{ color: COLORS.muted, fontSize: 11, marginTop: 2 }}>MSME Smart Procurement</div>
        </div>
        <nav style={{ padding: "12px 0", flex: 1 }}>
          {MODULES.map(m => (
            <button key={m.id} onClick={() => setActive(m.id)}
              style={{ width: "100%", background: active === m.id ? COLORS.accentDim : "transparent", color: active === m.id ? COLORS.accent : COLORS.muted, border: "none", borderLeft: `3px solid ${active === m.id ? COLORS.accent : "transparent"}`, padding: "12px 20px", textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: active === m.id ? 600 : 400 }}>
              <span>{m.icon}</span> {m.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "0 16px" }}>
          <div style={{ background: COLORS.accentDim, border: `1px solid ${COLORS.accent}30`, borderRadius: 10, padding: "12px 14px" }}>
            <div style={{ color: COLORS.accent, fontSize: 11, fontWeight: 700 }}>GROWTH PLAN</div>
            <div style={{ color: COLORS.muted, fontSize: 11, marginTop: 2 }}>Trial ends in 14 days</div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflowY: "auto", padding: 32 }}>
        {renderModule()}
      </div>
    </div>
  );
}
