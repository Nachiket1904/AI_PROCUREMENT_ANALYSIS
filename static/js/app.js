/* ═══════════════════════════════════════════════════════════
   ProcureAI — Main Application JavaScript
   Vanilla JS, no framework needed — data fetched from Flask
═══════════════════════════════════════════════════════════ */

"use strict";

/* ─── Colours (mirrors CSS vars for SVG / dynamic colour) ─── */
const C = {
  accent: "#00c9a7", blue: "#3b82f6", orange: "#f59e0b",
  red: "#ef4444", muted: "#64748b", text: "#e2e8f0",
  cardBorder: "#1e2d45", bg: "#0a0f1e",
};

/* ─── State ─── */
let priceData   = {};
let vendorData  = [];
let activeMatl  = "Steel";
let vendorSort  = "score";

/* ══════════════════════════════════════════════════════════════
   MODULE NAVIGATION
══════════════════════════════════════════════════════════════ */
function initNav() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const mod = btn.dataset.module;
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".module").forEach(s => s.classList.add("hidden"));
      document.getElementById(`mod-${mod}`).classList.remove("hidden");
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   SPARKLINE (inline SVG)
══════════════════════════════════════════════════════════════ */
function sparklineSVG(data, color = C.accent, w = 120, h = 40) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * h;
    return `${x},${y}`;
  }).join(" ");
  return `<svg width="${w}" height="${h}"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/></svg>`;
}

/* ══════════════════════════════════════════════════════════════
   DASHBOARD MODULE
══════════════════════════════════════════════════════════════ */
function buildDashboard() {
  const stats = [
    { label: "Cost Savings This Month", value: "₹3.2L",  sub: "↑ 18% vs last month",           color: C.accent, spark: [2.1,2.4,2.0,2.8,3.2] },
    { label: "Active Vendors",           value: "47",     sub: "12 newly onboarded",             color: C.blue,   spark: [30,35,38,42,47] },
    { label: "Contracts Drafted",        value: "134",    sub: "AI-generated, compliance checked",color: C.orange, spark: [80,95,110,120,134] },
    { label: "Avg. Price Accuracy",      value: "94.2%",  sub: "AI prediction score",            color: C.accent, spark: [88,90,91,93,94] },
  ];

  document.getElementById("dashStats").innerHTML = stats.map(s => `
    <div class="stat-card">
      <span class="stat-label">${s.label}</span>
      <div class="stat-row">
        <span class="stat-value" style="color:${s.color}">${s.value}</span>
        ${sparklineSVG(s.spark, s.color)}
      </div>
      <span class="stat-sub">${s.sub}</span>
    </div>`).join("");

  const alerts = [
    { msg: "Steel prices expected to rise 12% in next 30 days — stock now", icon: "⚠️", time: "2 min ago" },
    { msg: "Vendor 'Rajesh Metals' flagged for delayed delivery (3 incidents)", icon: "🔴", time: "1 hr ago" },
    { msg: "Optimal cotton procurement window: Next 7 days (harvest season)", icon: "✅", time: "3 hr ago" },
    { msg: "Contract #CR-2041 auto-renewed. GST clause updated per new rules", icon: "ℹ️", time: "Yesterday" },
  ];

  document.getElementById("alertList").innerHTML = alerts.map(a => `
    <div class="alert-item">
      <span class="alert-icon">${a.icon}</span>
      <div>
        <p class="alert-msg">${a.msg}</p>
        <div class="alert-time">${a.time}</div>
      </div>
    </div>`).join("");

  const spend = [
    { name: "Raw Materials", pct: 62, color: C.accent },
    { name: "Packaging",     pct: 18, color: C.blue },
    { name: "Logistics",     pct: 12, color: C.orange },
    { name: "Services",      pct: 8,  color: C.muted },
  ];

  document.getElementById("spendChart").innerHTML = spend.map(c => `
    <div class="spend-row">
      <div class="spend-meta">
        <span class="spend-name">${c.name}</span>
        <span class="spend-pct" style="color:${c.color}">${c.pct}%</span>
      </div>
      <div class="spend-track">
        <div class="spend-fill" style="width:${c.pct}%;background:${c.color}"></div>
      </div>
    </div>`).join("");
}

/* ══════════════════════════════════════════════════════════════
   PRICE INTELLIGENCE MODULE
══════════════════════════════════════════════════════════════ */
async function loadPriceData() {
  if (Object.keys(priceData).length) return;
  try {
    const r = await fetch("/api/price-data");
    priceData = await r.json();
  } catch {
    priceData = {};
  }
}

function buildPriceModule() {
  const mats = Object.keys(priceData);
  if (!mats.length) return;

  // Material pills
  document.getElementById("materialPills").innerHTML = mats.map(m => `
    <button class="pill ${m === activeMatl ? "active-accent" : ""}"
            onclick="selectMaterial('${m}')">${m}</button>`).join("");

  renderPriceData();
}

function selectMaterial(m) {
  activeMatl = m;
  document.querySelectorAll("#materialPills .pill").forEach(p => {
    p.classList.toggle("active-accent", p.textContent === m);
  });
  renderPriceData();
}

function renderPriceData() {
  const mat = priceData[activeMatl];
  if (!mat) return;

  const fmtVal = v => mat.unit === "₹/MT"
    ? "₹" + (v / 1000).toFixed(1) + "K"
    : "₹" + v;

  const pctChange = (((mat.predicted - mat.current) / mat.current) * 100).toFixed(1);
  const rising = mat.trend === "up";

  // Stats
  document.getElementById("priceStats").innerHTML = `
    <div class="stat-card">
      <span class="stat-label">Current Market Price</span>
      <div class="stat-row"><span class="stat-value" style="color:${C.text}">${fmtVal(mat.current)}</span></div>
      <span class="stat-sub">${mat.unit}</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">30-Day AI Prediction</span>
      <div class="stat-row"><span class="stat-value" style="color:${rising ? C.red : C.accent}">${fmtVal(mat.predicted)}</span></div>
      <span class="stat-sub">${rising ? "📈 Rising trend" : "📉 Falling trend"}</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Prediction Confidence</span>
      <div class="stat-row"><span class="stat-value" style="color:${C.orange}">${mat.confidence}%</span></div>
      <span class="stat-sub">Based on 3yr historical + macro data</span>
    </div>`;

  // SVG Trend Chart
  document.getElementById("priceTrendTitle").textContent = `Price Trend — ${activeMatl}`;
  const svg = document.getElementById("priceTrendSvg");
  const h = mat.history;
  const min = Math.min(...h) * 0.98;
  const max = Math.max(...h) * 1.02;
  const toX = i => (i / (h.length - 1)) * 580 + 10;
  const toY = v => 150 - ((v - min) / (max - min)) * 130;

  let inner = `<line x1="580" y1="0" x2="580" y2="160" stroke="${C.orange}" stroke-width="1.5" stroke-dasharray="4"/>
               <text x="585" y="20" fill="${C.orange}" font-size="10">Predicted</text>`;

  h.forEach((v, i) => {
    if (i > 0) {
      inner += `<line x1="${toX(i-1)}" y1="${toY(h[i-1])}" x2="${toX(i)}" y2="${toY(v)}" stroke="${C.accent}" stroke-width="2.5"/>`;
    }
    const label = mat.unit === "₹/MT" ? (v / 1000).toFixed(0) + "K" : v;
    inner += `<circle cx="${toX(i)}" cy="${toY(v)}" r="5" fill="${C.accent}"/>
              <text x="${toX(i)}" y="${toY(v) - 10}" fill="${C.muted}" font-size="10" text-anchor="middle">${label}</text>`;
  });
  svg.innerHTML = inner;

  // AI Recommendation
  const savings = Math.abs(mat.predicted - mat.current) * 5 / 100;
  const rec = rising
    ? `Prices for <strong>${activeMatl}</strong> are projected to rise <strong>${pctChange}%</strong> in 30 days. Recommend bulk procurement within the next 7–10 days to lock in current rates. Potential savings: <strong>₹${savings.toFixed(0)}</strong> per 5MT order.`
    : `Prices for <strong>${activeMatl}</strong> are expected to fall <strong>${Math.abs(pctChange)}%</strong> in 30 days. Defer bulk purchasing. Maintain minimum inventory levels and renegotiate vendor contracts closer to the dip.`;

  document.getElementById("priceAiTip").innerHTML = `
    <div class="ai-tip-title">🤖 AI Recommendation</div>
    <div class="ai-tip-body">${rec}</div>`;
}

/* ══════════════════════════════════════════════════════════════
   VENDOR SELECTION MODULE
══════════════════════════════════════════════════════════════ */
async function loadVendorData() {
  if (vendorData.length) return;
  try {
    const r = await fetch("/api/vendors");
    vendorData = await r.json();
  } catch {
    vendorData = [];
  }
}

function buildVendorModule() {
  const sorts = ["score", "price", "delivery", "quality"];

  document.getElementById("vendorSortPills").innerHTML = sorts.map(s => `
    <button class="pill ${s === vendorSort ? "active-blue" : ""}"
            onclick="sortVendors('${s}')">${s.charAt(0).toUpperCase() + s.slice(1)}</button>`).join("");

  renderVendors();
}

function sortVendors(key) {
  vendorSort = key;
  document.querySelectorAll("#vendorSortPills .pill").forEach(p => {
    p.classList.toggle("active-blue", p.textContent.toLowerCase() === key);
    p.classList.remove("active-accent");
  });
  renderVendors();
}

function scoreColor(s) {
  return s >= 90 ? C.accent : s >= 80 ? C.orange : C.red;
}

function renderVendors() {
  if (!vendorData.length) return;
  const sorted = [...vendorData].sort((a, b) => {
    if (vendorSort === "price" || vendorSort === "delivery") return a[vendorSort] - b[vendorSort];
    return b[vendorSort] - a[vendorSort];
  });

  document.getElementById("vendorList").innerHTML = sorted.map((v, i) => `
    <div class="vendor-card ${i === 0 ? "top" : ""}">
      ${i === 0 ? '<span class="badge badge-green">🏆 AI RECOMMENDED</span>' : ""}
      <div class="vendor-top-row">
        <div>
          <h4 class="vendor-name">${v.name}</h4>
          <div class="vendor-meta">📍 ${v.location} &nbsp;·&nbsp; ⭐ ${v.rating}/5</div>
        </div>
        <div class="vendor-metrics">
          <div class="metric">
            <div class="metric-val">₹${(v.price/1000).toFixed(1)}K</div>
            <div class="metric-lbl">Price/MT</div>
          </div>
          <div class="metric">
            <div class="metric-val">${v.delivery} days</div>
            <div class="metric-lbl">Lead Time</div>
          </div>
          <div class="metric">
            <div class="metric-val">${v.quality}%</div>
            <div class="metric-lbl">Quality Score</div>
          </div>
          <div class="metric">
            <div class="metric-val">${v.compliance}%</div>
            <div class="metric-lbl">Compliance</div>
          </div>
          <div class="metric">
            <div class="score-val" style="color:${scoreColor(v.score)}">${v.score}</div>
            <div class="metric-lbl">AI Score</div>
          </div>
        </div>
      </div>
    </div>`).join("");
}

/* ══════════════════════════════════════════════════════════════
   CONTRACT AI MODULE
══════════════════════════════════════════════════════════════ */
async function generateContract() {
  const f = {
    vendor:   document.getElementById("f-vendor").value,
    material: document.getElementById("f-material").value,
    qty:      document.getElementById("f-qty").value,
    price:    document.getElementById("f-price").value,
    delivery: document.getElementById("f-delivery").value,
    terms:    document.getElementById("f-terms").value,
  };

  // Show output card with loading state
  const outCard   = document.getElementById("contractOutput");
  const loading   = document.getElementById("contractLoading");
  const pre       = document.getElementById("contractText");
  const genBtn    = document.getElementById("genContractBtn");

  outCard.classList.remove("hidden");
  loading.classList.remove("hidden");
  pre.classList.add("hidden");
  pre.textContent = "";
  genBtn.disabled = true;
  genBtn.textContent = "⏳ Generating…";

  try {
    const resp = await fetch("/api/generate-contract", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(f),
    });
    const data = await resp.json();

    if (data.error) {
      pre.textContent = `Error: ${data.error}\n\nDetail: ${data.detail || ""}`;
    } else {
      pre.textContent = data.contract;
    }
  } catch (e) {
    pre.textContent = "Network error — check server is running and ANTHROPIC_API_KEY is set.";
  }

  loading.classList.add("hidden");
  pre.classList.remove("hidden");
  genBtn.disabled = false;
  genBtn.textContent = "🤖 Generate Contract with AI";
}

function resetContract() {
  document.getElementById("contractOutput").classList.add("hidden");
  document.getElementById("contractText").textContent = "";
}

/* ══════════════════════════════════════════════════════════════
   COMPLIANCE MODULE
══════════════════════════════════════════════════════════════ */
function buildCompliance() {
  const checks = [
    { name: "GST Registration Valid",      status: "pass", detail: "GSTIN verified with GSTN portal" },
    { name: "MSME Udyam Registration",     status: "pass", detail: "Category: Small Enterprise" },
    { name: "PAN Verification",            status: "pass", detail: "Active, linked to GSTIN" },
    { name: "Trade License",               status: "warn", detail: "Expires in 45 days — renewal required" },
    { name: "Quality Certification (ISO)", status: "pass", detail: "ISO 9001:2015 valid till Dec 2025" },
    { name: "E-Way Bill Compliance",       status: "pass", detail: "All shipments above ₹50K covered" },
    { name: "TDS Compliance (194C)",       status: "warn", detail: "3 payments pending TDS deduction" },
    { name: "Payment Gateway KYC",         status: "fail", detail: "KYC documents expired — update required" },
  ];

  const pass = checks.filter(c => c.status === "pass").length;
  const warn = checks.filter(c => c.status === "warn").length;
  const fail = checks.filter(c => c.status === "fail").length;

  document.getElementById("complianceStats").innerHTML = `
    <div class="stat-card">
      <span class="stat-label">Checks Passing</span>
      <div class="stat-row"><span class="stat-value" style="color:${C.accent}">${pass}/${checks.length}</span></div>
    </div>
    <div class="stat-card">
      <span class="stat-label">Warnings</span>
      <div class="stat-row"><span class="stat-value" style="color:${C.orange}">${warn}</span></div>
    </div>
    <div class="stat-card">
      <span class="stat-label">Critical Failures</span>
      <div class="stat-row"><span class="stat-value" style="color:${C.red}">${fail}</span></div>
    </div>`;

  const icon = s => s === "pass" ? "✅" : s === "warn" ? "⚠️" : "❌";
  const badgeCls = s => s === "pass" ? "badge-green" : s === "warn" ? "badge-orange" : "badge-red";
  const borderCls = s => s === "fail" ? "fail-border" : s === "warn" ? "warn-border" : "";

  document.getElementById("complianceList").innerHTML = checks.map(c => `
    <div class="compliance-item ${borderCls(c.status)}">
      <span class="compliance-icon">${icon(c.status)}</span>
      <div class="compliance-info">
        <p class="compliance-name">${c.name}</p>
        <p class="compliance-detail">${c.detail}</p>
      </div>
      <span class="badge ${badgeCls(c.status)}">${c.status.toUpperCase()}</span>
    </div>`).join("");
}

/* ══════════════════════════════════════════════════════════════
   SAAS PRICING MODULE
══════════════════════════════════════════════════════════════ */
function buildPricing() {
  const plans = [
    {
      name: "Starter", price: 2999, popular: false, color: C.blue,
      target: "Micro enterprises (< ₹1Cr turnover)",
      features: ["Up to 10 vendors", "Basic price alerts", "5 AI contracts/month", "Email support"],
    },
    {
      name: "Growth", price: 7999, popular: true, color: C.accent,
      target: "Small enterprises (₹1–10Cr turnover)",
      features: ["Up to 50 vendors", "Advanced price prediction", "Unlimited AI contracts", "Compliance dashboard", "Priority support"],
    },
    {
      name: "Enterprise", price: 19999, popular: false, color: C.orange,
      target: "Medium enterprises (₹10Cr+ turnover)",
      features: ["Unlimited vendors", "Custom ML models", "API integration (ERP/Tally)", "Dedicated CSM", "SLA guarantee", "Custom compliance rules"],
    },
  ];

  document.getElementById("pricingGrid").innerHTML = plans.map(p => `
    <div class="pricing-card ${p.popular ? "popular" : ""}">
      ${p.popular ? '<div class="popular-badge">MOST POPULAR</div>' : ""}
      <div class="plan-name" style="color:${p.color}">${p.name}</div>
      <div class="plan-target">${p.target}</div>
      <div class="plan-price">
        <span class="plan-amount">₹${p.price.toLocaleString("en-IN")}</span>
        <span class="plan-period">/month</span>
      </div>
      <div class="plan-features">
        ${p.features.map(f => `
          <div class="feature-item">
            <span class="feature-check" style="color:${p.color}">✓</span>
            <span class="feature-text">${f}</span>
          </div>`).join("")}
      </div>
      <button class="btn-plan"
        style="background:${p.popular ? p.color : "transparent"};color:${p.popular ? "#000" : p.color};border:1px solid ${p.color}">
        Start Free Trial
      </button>
    </div>`).join("");

  const projections = [
    { year: "Year 1", subs: 500,  arr: "₹3.6Cr",  note: "Month 14",   color: C.blue },
    { year: "Year 2", subs: 2000, arr: "₹14.4Cr", note: "Profitable", color: C.orange },
    { year: "Year 3", subs: 6000, arr: "₹48Cr",   note: "3× ROI",     color: C.accent },
  ];

  const badgeCls = c => c === C.accent ? "badge-green" : c === C.orange ? "badge-orange" : "badge-blue";

  document.getElementById("projectionGrid").innerHTML = projections.map(y => `
    <div class="projection-card">
      <div class="proj-year" style="color:${y.color}">${y.year}</div>
      <div class="proj-subs">${y.subs.toLocaleString("en-IN")} subscribers</div>
      <div class="proj-arr" style="color:${C.text}">${y.arr}</div>
      <div class="proj-arr-lbl">ARR</div>
      <div class="proj-badge"><span class="badge ${badgeCls(y.color)}">${y.note}</span></div>
    </div>`).join("");
}

/* ══════════════════════════════════════════════════════════════
   LAZY MODULE LOADER
   Load/render each module when its nav button is clicked
══════════════════════════════════════════════════════════════ */
function initModuleLoader() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const mod = btn.dataset.module;
      switch (mod) {
        case "price":
          await loadPriceData();
          buildPriceModule();
          break;
        case "vendor":
          await loadVendorData();
          buildVendorModule();
          break;
        case "compliance":
          buildCompliance();
          break;
        case "pricing":
          buildPricing();
          break;
        // dashboard & contract are built eagerly
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   BOOT
══════════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initModuleLoader();
  buildDashboard();   // render immediately
  buildCompliance();  // static — render immediately
  buildPricing();     // static — render immediately

  // Pre-fetch data in background
  loadPriceData().then(buildPriceModule);
  loadVendorData().then(buildVendorModule);
});
