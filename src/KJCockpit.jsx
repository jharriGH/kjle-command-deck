import { useState, useEffect, useRef, useCallback } from "react";

// ---------------------------------------------------------------------------
// Config — no secrets in source
// ---------------------------------------------------------------------------
const GW_BASE = "https://kj-ai-gateway.onrender.com";
const GW_SESSION_KEY = "gw_key";   // sessionStorage key for gateway API key

// Known vault key names (names only — values never stored client-side)
const VAULT_KEYS = [
  { project: "kj-ai-gateway", key: "ANTHROPIC_API_KEY" },
  { project: "kj-ai-gateway", key: "GATEWAY_KEYS" },
  { project: "kj-ai-gateway", key: "BRAIN_KEY" },
  { project: "kj-ai-gateway", key: "KJE_COSTS_SERVICE_KEY" },
  { project: "kj-ai-gateway", key: "KJE_COSTS_SUPABASE_URL" },
  { project: "kje-mcp",       key: "DISPATCH_KEY" },
  { project: "kje-mcp",       key: "BRAIN_KEY" },
  { project: "empire",        key: "GITHUB_PAT" },
  { project: "empire",        key: "RENDER_API_KEY" },
  { project: "empire",        key: "RAILWAY_TOKEN" },
];

// ---------------------------------------------------------------------------
// Product quick-links — edit this array to add/remove tiles
// ---------------------------------------------------------------------------
const PRODUCT_LINKS = [
  { label: "Brain Cockpit",      url: "https://kjle-command-deck.onrender.com" },
  { label: "CampaignEnginez",    url: "https://campaignenginez.com" },
  { label: "EmpireCalz",         url: "https://empirecalz.com" },
  { label: "AI Comply Kit",      url: "https://aicomplykit.com" },
  { label: "ComplianceMDs scan", url: "https://scan.compliancemds.com" },
  { label: "WebsiteEnginez",     url: "https://websiteenginez.com" },
  { label: "Render dashboard",   url: "https://dashboard.render.com" },
  { label: "Railway (Brain)",    url: "https://railway.app" },
  { label: "Supabase",           url: "https://supabase.com/dashboard" },
  { label: "GitHub (jharriGH)", url: "https://github.com/jharriGH" },
];

// ---------------------------------------------------------------------------
// Quick commands — each button creates a HANDOFF card via POST /brain/cards
// ---------------------------------------------------------------------------
const QUICK_COMMANDS = [
  {
    label: "Restart contact worker",
    slug: "contactenginez",
    subject: "restart contact worker",
    body: "Operator requested: restart the ContactEnginez worker and confirm healthy.",
  },
  {
    label: "Redeploy sender",
    slug: "campaignenginez",
    subject: "redeploy sender",
    body: "Operator requested: redeploy kjle-sender and confirm live.",
  },
  {
    label: "Run empire health check",
    slug: "kje-mcp",
    subject: "empire health check",
    body: "Operator requested: full empire health check (services up, dispatcher, workers) and report.",
  },
  {
    label: "Daily standup digest",
    slug: "kje-mcp",
    subject: "daily standup digest",
    body: "Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card.",
  },
];

// ---------------------------------------------------------------------------
// Global CSS
// ---------------------------------------------------------------------------
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Share+Tech+Mono&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #010810; overflow: hidden; height: 100%; }
#root { height: 100%; }

@keyframes pulse-dot {
  0%, 100% { opacity: 1; box-shadow: 0 0 4px currentColor; }
  50%       { opacity: 0.3; box-shadow: none; }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes slide-down {
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes spin {
  to { transform: rotate(360deg); }
}

.kjle-root {
  font-family: 'Rajdhani', sans-serif;
  background: #010810;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  position: relative;
  color: #e0f4ff;
  display: flex;
  flex-direction: column;
}
.kjle-root::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: radial-gradient(circle, #002233 1px, transparent 1px);
  background-size: 24px 24px;
  pointer-events: none;
  z-index: 0;
  opacity: 0.5;
}
.scanlines {
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg, transparent, transparent 2px,
    rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px
  );
  pointer-events: none;
  z-index: 10;
}

.panel {
  background: #000D1A;
  border: 1px solid #002233;
  box-shadow: inset 0 1px 0 rgba(0,229,255,0.13);
  position: relative;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
  animation: fade-up 0.5s ease both;
  display: flex;
  flex-direction: column;
}
.panel:hover {
  border-color: rgba(0,229,255,0.27);
  box-shadow: inset 0 1px 0 rgba(0,229,255,0.13), 0 0 12px rgba(0,229,255,0.08);
}
.panel::before {
  content: ''; position: absolute; top: -1px; left: -1px;
  width: 6px; height: 6px;
  border-top: 1px solid #00E5FF; border-left: 1px solid #00E5FF; z-index: 5;
}
.panel::after {
  content: ''; position: absolute; bottom: -1px; right: -1px;
  width: 6px; height: 6px;
  border-bottom: 1px solid #00E5FF; border-right: 1px solid #00E5FF; z-index: 5;
}
.panel.gold-corners::before, .panel.gold-corners::after { border-color: #FFD700; }
.panel.green-corners::before, .panel.green-corners::after { border-color: #00FF88; }
.panel.amber-corners::before, .panel.amber-corners::after { border-color: #FFAA00; }

.panel-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 7px 10px 5px; border-bottom: 1px solid #002233; flex-shrink: 0;
}
.panel-label {
  font-family: 'Rajdhani', sans-serif; font-size: 8px; font-weight: 700;
  letter-spacing: 0.2em; text-transform: uppercase; color: #004455;
}
.panel-badge {
  font-family: 'Share Tech Mono', monospace; font-size: 8px; color: #00E5FF; letter-spacing: 0.06em;
}
.panel-badge.gold  { color: #FFD700; }
.panel-badge.green { color: #00FF88; }
.panel-badge.amber { color: #FFAA00; }

.panel-body {
  flex: 1; padding: 7px 10px; overflow-y: auto; overflow-x: hidden;
  scrollbar-width: thin; scrollbar-color: #002233 transparent;
}

.topbar {
  height: 50px; background: #000810;
  border-bottom: 1px solid rgba(255,215,0,0.2);
  display: flex; flex-direction: column;
  animation: slide-down 0.4s ease both; flex-shrink: 0; z-index: 100; position: relative;
}
.topbar-inner {
  flex: 1; display: flex; align-items: center;
  justify-content: space-between; padding: 0 16px;
}
.gold-rule {
  height: 1px;
  background: linear-gradient(90deg,
    transparent 0%, rgba(255,215,0,0.08) 10%,
    rgba(255,215,0,0.65) 50%,
    rgba(255,215,0,0.08) 90%, transparent 100%);
  flex-shrink: 0;
}
.sdot {
  display: inline-block; border-radius: 50%; flex-shrink: 0;
}
.sdot.pulse { animation: pulse-dot 1.8s ease-in-out infinite; }

.bbar {
  height: 24px; background: #000810;
  border-top: 1px solid rgba(255,215,0,0.1);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 14px; flex-shrink: 0; position: relative; z-index: 100;
}

.login-overlay {
  position: fixed; inset: 0; background: rgba(1,8,16,0.97);
  display: flex; align-items: center; justify-content: center;
  z-index: 999;
}
.login-box {
  background: #000D1A; border: 1px solid rgba(0,229,255,0.4);
  padding: 32px 40px; min-width: 320px; text-align: center;
  position: relative;
}
.login-box::before {
  content: ''; position: absolute; top: -1px; left: -1px;
  width: 10px; height: 10px;
  border-top: 2px solid #00E5FF; border-left: 2px solid #00E5FF;
}
.login-box::after {
  content: ''; position: absolute; bottom: -1px; right: -1px;
  width: 10px; height: 10px;
  border-bottom: 2px solid #00E5FF; border-right: 2px solid #00E5FF;
}
.login-input {
  width: 100%; background: #010810; border: 1px solid #002233; color: #e0f4ff;
  font-family: 'Share Tech Mono', monospace; font-size: 13px;
  padding: 8px 12px; margin: 14px 0 10px; letter-spacing: 0.08em;
  outline: none;
}
.login-input:focus { border-color: rgba(0,229,255,0.5); }
.login-btn {
  background: rgba(0,229,255,0.1); border: 1px solid #00E5FF; color: #00E5FF;
  font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 13px;
  letter-spacing: 0.18em; text-transform: uppercase; padding: 7px 24px;
  cursor: pointer; width: 100%; transition: background 0.15s;
}
.login-btn:hover { background: rgba(0,229,255,0.18); }

.spinner {
  display: inline-block; width: 10px; height: 10px;
  border: 1.5px solid rgba(0,229,255,0.2); border-top-color: #00E5FF;
  border-radius: 50%; animation: spin 0.7s linear infinite; vertical-align: middle;
}

.row-item {
  padding: 5px 0; border-bottom: 1px solid rgba(0,34,51,0.8);
  font-size: 11px; line-height: 1.4;
}
.row-item:last-child { border-bottom: none; }

.tag {
  display: inline-block; font-family: 'Share Tech Mono', monospace;
  font-size: 8px; padding: 1px 5px; border-radius: 2px;
  background: rgba(0,229,255,0.1); color: #00E5FF; letter-spacing: 0.06em;
  margin-right: 4px; white-space: nowrap;
}
.tag.gold  { background: rgba(255,215,0,0.1); color: #FFD700; }
.tag.green { background: rgba(0,255,136,0.1); color: #00FF88; }
.tag.amber { background: rgba(255,170,0,0.1); color: #FFAA00; }

.compose-input {
  width: 100%; background: #010810; border: 1px solid #002233; color: #e0f4ff;
  font-family: 'Share Tech Mono', monospace; font-size: 11px;
  padding: 5px 8px; resize: none; outline: none;
}
.compose-input:focus { border-color: rgba(0,229,255,0.4); }

.btn-sm {
  font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 10px;
  letter-spacing: 0.16em; text-transform: uppercase; padding: 4px 10px;
  border: 1px solid; cursor: pointer; transition: background 0.15s;
}
.btn-sm:disabled { opacity: 0.4; cursor: default; }
.btn-cyan  { border-color: #00E5FF; color: #00E5FF; background: rgba(0,229,255,0.07); }
.btn-cyan:hover  { background: rgba(0,229,255,0.16); }
.btn-gold  { border-color: #FFD700; color: #FFD700; background: rgba(255,215,0,0.07); }
.btn-gold:hover  { background: rgba(255,215,0,0.16); }
.btn-green { border-color: #00FF88; color: #00FF88; background: rgba(0,255,136,0.07); }
.btn-green:hover { background: rgba(0,255,136,0.16); }
.btn-amber { border-color: #FFAA00; color: #FFAA00; background: rgba(255,170,0,0.07); }
.btn-amber:hover { background: rgba(255,170,0,0.16); }
.btn-deny {
  font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 10px;
  letter-spacing: 0.16em; text-transform: uppercase; padding: 4px 8px;
  border: 1px solid #FF2244; color: #FF2244; background: rgba(255,34,68,0.07);
  cursor: pointer; transition: background 0.15s;
}
.btn-deny:hover { background: rgba(255,34,68,0.16); }
.btn-deny:disabled { opacity: 0.4; cursor: default; }

.vault-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 4px 0; border-bottom: 1px solid rgba(0,34,51,0.6);
}
.vault-row:last-child { border-bottom: none; }

.ai-bubble { padding: 5px 0; font-size: 11px; line-height: 1.5; }
.ai-bubble.user { color: #00E5FF; }
.ai-bubble.asst { color: #e0f4ff; }
.ai-label {
  font-family: 'Share Tech Mono', monospace; font-size: 8px;
  letter-spacing: 0.1em; margin-bottom: 2px;
}

.lane-row {
  display: flex; align-items: baseline; gap: 6px;
  padding: 4px 0; border-bottom: 1px solid rgba(0,34,51,0.6);
}
.lane-row:last-child { border-bottom: none; }

.error-txt { color: #FF2244; font-family: 'Share Tech Mono', monospace; font-size: 10px; }

/* -------------------------------------------------------------------------
   STATUS STRIP
   ------------------------------------------------------------------------- */
.status-strip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  height: 34px;
  flex-shrink: 0;
  background: #000810;
  border-bottom: 1px solid rgba(0,34,51,0.9);
  position: relative;
  z-index: 50;
  overflow-x: auto;
  scrollbar-width: none;
}
.status-strip::-webkit-scrollbar { display: none; }
.svc-pill {
  display: flex; align-items: center; gap: 4px; flex-shrink: 0;
}
.svc-name {
  font-family: 'Share Tech Mono', monospace; font-size: 8px;
  letter-spacing: 0.1em; color: #004455;
}
.strip-sep {
  width: 1px; height: 14px; background: #002233; flex-shrink: 0; margin: 0 2px;
}
.strip-stat {
  display: flex; align-items: center; gap: 4px; flex-shrink: 0;
}
.strip-label {
  font-family: 'Rajdhani', sans-serif; font-size: 8px; font-weight: 700;
  letter-spacing: 0.14em; text-transform: uppercase; color: #003344;
}
.strip-val {
  font-family: 'Share Tech Mono', monospace; font-size: 10px; font-weight: 700;
  letter-spacing: 0.06em;
}
.strip-val.amber { color: #FFAA00; }
.strip-val.red   { color: #FF2244; }
.strip-val.green { color: #00FF88; }
.strip-val.neutral { color: #004455; }

/* -------------------------------------------------------------------------
   MAIN DASHBOARD GRID  (responsive: 3col → 2col → 1col)
   ------------------------------------------------------------------------- */
.main-grid {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #002233 transparent;
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr minmax(130px, auto);
  grid-template-areas:
    "waiting mail    lanes"
    "waiting activity compose"
    "vault   qlinks  qcmds";
  gap: 8px;
  padding: 8px;
}
@media (max-width: 1100px) {
  .main-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto;
    grid-template-areas:
      "waiting mail"
      "waiting activity"
      "lanes   compose"
      "vault   qlinks"
      "qcmds   qcmds";
  }
}
@media (max-width: 640px) {
  .main-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    grid-template-areas:
      "waiting"
      "mail"
      "activity"
      "lanes"
      "compose"
      "vault"
      "qlinks"
      "qcmds";
    overflow-y: auto;
  }
  html, body, .kjle-root { overflow: auto; }
}

/* -------------------------------------------------------------------------
   CONDENSED WAITING ROWS — single line per item
   ------------------------------------------------------------------------- */
.waiting-row-compact {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px 0;
  border-bottom: 1px solid rgba(0,34,51,0.8);
  min-height: 26px;
  overflow: hidden;
}
.waiting-row-compact:last-child { border-bottom: none; }
.waiting-title {
  flex: 1;
  font-size: 11px;
  font-weight: 700;
  color: #e0f4ff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.reply-inline {
  width: 70px !important;
  flex-shrink: 0 !important;
  font-size: 9px !important;
  padding: 2px 4px !important;
  resize: none !important;
  height: 22px !important;
}

/* -------------------------------------------------------------------------
   QUICK LINKS GRID
   ------------------------------------------------------------------------- */
.quick-links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
  gap: 4px;
}
.quick-link-tile {
  display: block;
  background: rgba(0,229,255,0.04);
  border: 1px solid rgba(0,229,255,0.1);
  color: #00E5FF;
  font-family: 'Rajdhani', sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  padding: 5px 6px;
  text-align: center;
  transition: background 0.15s, border-color 0.15s;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.quick-link-tile:hover {
  background: rgba(0,229,255,0.14);
  border-color: rgba(0,229,255,0.35);
}
`;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function useClock() {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setClock(
        `${String(n.getUTCHours()).padStart(2,"0")}:${String(n.getUTCMinutes()).padStart(2,"0")}:${String(n.getUTCSeconds()).padStart(2,"0")}Z`
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return clock;
}

function Dot({ color, pulse = false, size = 5 }) {
  return (
    <span
      className={`sdot${pulse ? " pulse" : ""}`}
      style={{ width: size, height: size, background: color, boxShadow: `0 0 4px ${color}`, color }}
    />
  );
}

function Panel({ label, badge, badgeClass = "", cornerClass = "", className = "", style = {}, children, refreshing }) {
  return (
    <div className={`panel ${cornerClass} ${className}`} style={style}>
      <div className="panel-header">
        <span className="panel-label">{label}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {refreshing && <span className="spinner" />}
          {badge && <span className={`panel-badge ${badgeClass}`}>{badge}</span>}
        </span>
      </div>
      <div className="panel-body">{children}</div>
    </div>
  );
}

function ago(ts) {
  if (!ts) return "";
  const d = (Date.now() - new Date(ts).getTime()) / 1000;
  if (d < 60) return `${Math.floor(d)}s ago`;
  if (d < 3600) return `${Math.floor(d / 60)}m ago`;
  if (d < 86400) return `${Math.floor(d / 3600)}h ago`;
  return `${Math.floor(d / 86400)}d ago`;
}

// ---------------------------------------------------------------------------
// API hook
// ---------------------------------------------------------------------------
function useApi(gwKey) {
  const call = useCallback(async (method, path, body = null) => {
    const opts = {
      method,
      headers: { "x-api-key": gwKey, "Content-Type": "application/json" },
    };
    if (body) opts.body = JSON.stringify(body);
    const r = await fetch(`${GW_BASE}${path}`, opts);
    return { status: r.status, data: r.status !== 204 ? await r.json().catch(() => null) : null };
  }, [gwKey]);
  return call;
}

// ---------------------------------------------------------------------------
// Login overlay
// ---------------------------------------------------------------------------
function LoginOverlay({ onLogin, wrongKey }) {
  const [val, setVal] = useState("");
  const submit = (e) => { e.preventDefault(); if (val.trim()) onLogin(val.trim()); };
  return (
    <div className="login-overlay">
      <form className="login-box" onSubmit={submit}>
        <div style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 20, color: "#FFD700", letterSpacing: "0.1em" }}>
          👑 KJ BRAIN COCKPIT
        </div>
        <div style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 10, color: "#004455", marginTop: 6, letterSpacing: "0.1em" }}>
          GATEWAY KEY REQUIRED
        </div>
        {wrongKey && (
          <div style={{ marginTop: 10, color: "#FF2244", fontFamily: "'Share Tech Mono',monospace", fontSize: 10 }}>
            WRONG KEY — TRY AGAIN
          </div>
        )}
        <input
          className="login-input"
          type="password"
          placeholder="Enter gateway key…"
          value={val}
          onChange={e => setVal(e.target.value)}
          autoFocus
        />
        <button type="submit" className="login-btn">AUTHENTICATE</button>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Status strip — derives counts from lifted waiting + logs state
// ---------------------------------------------------------------------------
function StatusStrip({ gwOk, waitingCount, errorCount }) {
  const services = [
    { name: "GATEWAY",  up: gwOk === true,  down: gwOk === false },
    { name: "BRAIN",    up: null,            down: null },
    { name: "DISPATCH", up: null,            down: null },
    { name: "SENDER",   up: null,            down: null },
  ];

  const dotColor = (s) => {
    if (s.up === true)   return "#00FF88";
    if (s.down === true) return "#FF2244";
    return "#FFAA00";
  };

  return (
    <div className="status-strip">
      {services.map((s, i) => (
        <div key={s.name} className="svc-pill">
          <Dot color={dotColor(s)} size={5} pulse={s.up === true} />
          <span className="svc-name">{s.name}</span>
          {i < services.length - 1 && <span style={{ width: 1, height: 10, background: "#001a2a", display: "inline-block", marginLeft: 6 }} />}
        </div>
      ))}
      <div className="strip-sep" />
      <div className="strip-stat">
        <span className="strip-label">WAITING</span>
        <span className={`strip-val ${waitingCount > 0 ? "amber" : "neutral"}`}>{waitingCount}</span>
      </div>
      <div className="strip-sep" />
      <div className="strip-stat">
        <span className="strip-label">ERRORS</span>
        <span className={`strip-val ${errorCount > 0 ? "red" : "neutral"}`}>{errorCount}</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Mail panel — /brain/cards
// ---------------------------------------------------------------------------
function MailPanel({ call }) {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [proj, setProj] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setErr(null);
    const path = `/brain/cards?limit=30${proj ? `&project=${encodeURIComponent(proj)}` : ""}`;
    const { status, data } = await call("GET", path).catch(() => ({ status: 0, data: null }));
    setLoading(false);
    if (status === 200) setCards(Array.isArray(data) ? data : (data?.cards ?? []));
    else setErr(`HTTP ${status}`);
  }, [call, proj]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    const id = setInterval(load, 30000);
    return () => clearInterval(id);
  }, [load]);

  return (
    <Panel label="Mail · Brain Cards" badge="30S" badgeClass="amber" cornerClass="amber-corners" style={{ gridArea: "mail" }} refreshing={loading}>
      <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
        <input
          className="compose-input"
          style={{ flex: 1, fontSize: 10, padding: "3px 6px" }}
          placeholder="filter project…"
          value={proj}
          onChange={e => setProj(e.target.value)}
        />
        <button className="btn-sm btn-cyan" onClick={load}>↻</button>
      </div>
      {err && <div className="error-txt">{err}</div>}
      {cards.map((c, i) => (
        <div className="row-item" key={c.id ?? i}>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}>
            {c.project && <span className="tag gold">{c.project}</span>}
            {c.status && <span className={`tag ${c.status === "open" ? "amber" : "green"}`}>{c.status}</span>}
            <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: "#003344" }}>{ago(c.created_at)}</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: 12, color: "#e0f4ff", lineHeight: 1.3 }}>{c.title}</div>
          {c.content && (
            <div style={{ fontSize: 10, color: "#006677", marginTop: 2, fontFamily: "'Share Tech Mono',monospace", whiteSpace: "pre-wrap", maxHeight: 40, overflow: "hidden" }}>
              {c.content}
            </div>
          )}
        </div>
      ))}
      {!loading && !err && cards.length === 0 && (
        <div style={{ color: "#003344", fontSize: 10, fontFamily: "'Share Tech Mono',monospace" }}>no cards</div>
      )}
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Activity panel — /brain/logs (receives lifted state)
// ---------------------------------------------------------------------------
function ActivityPanel({ logs, loading, onRefresh, err }) {
  const levelColor = (l) => ({ error: "#FF2244", warn: "#FFAA00", info: "#00E5FF" }[l] ?? "#004455");

  return (
    <Panel label="Activity · Brain Logs" badge="30S" badgeClass="amber" cornerClass="amber-corners" style={{ gridArea: "activity" }} refreshing={loading}>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 6 }}>
        <button className="btn-sm btn-cyan" onClick={onRefresh}>↻</button>
      </div>
      {err && <div className="error-txt">{err}</div>}
      {logs.map((l, i) => (
        <div className="row-item" key={l.id ?? i}>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}>
            {l.level && (
              <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: levelColor(l.level), letterSpacing: "0.08em" }}>
                [{l.level.toUpperCase()}]
              </span>
            )}
            {l.project && <span className="tag">{l.project}</span>}
            {l.source && <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: "#003344" }}>{l.source}</span>}
            <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: "#003344", marginLeft: "auto" }}>{ago(l.timestamp ?? l.created_at)}</span>
          </div>
          <div style={{ fontSize: 10, color: "#7ab", fontFamily: "'Share Tech Mono',monospace", lineHeight: 1.4, whiteSpace: "pre-wrap", maxHeight: 36, overflow: "hidden" }}>
            {l.content ?? l.summary ?? ""}
          </div>
        </div>
      ))}
      {!loading && !err && logs.length === 0 && (
        <div style={{ color: "#003344", fontSize: 10, fontFamily: "'Share Tech Mono',monospace" }}>no logs</div>
      )}
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Lanes panel — /brain/projects
// ---------------------------------------------------------------------------
function LanesPanel({ call }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const load = useCallback(async () => {
    setLoading(true); setErr(null);
    const { status, data } = await call("GET", "/brain/projects").catch(() => ({ status: 0, data: null }));
    setLoading(false);
    if (status === 200) {
      const arr = Array.isArray(data) ? data : (data?.projects ?? []);
      setProjects(arr);
    } else setErr(`HTTP ${status}`);
  }, [call]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { const id = setInterval(load, 60000); return () => clearInterval(id); }, [load]);

  const statusColor = (s) => {
    if (!s) return "#004455";
    s = s.toLowerCase();
    if (s === "active" || s === "launched") return "#00FF88";
    if (s === "building") return "#00E5FF";
    if (s === "parked") return "#FFAA00";
    return "#004455";
  };

  return (
    <Panel label="Empire · Lanes" badge={projects.length ? `${projects.length}` : "–"} badgeClass="gold" cornerClass="gold-corners" style={{ gridArea: "lanes" }} refreshing={loading}>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 6 }}>
        <button className="btn-sm btn-cyan" onClick={load}>↻</button>
      </div>
      {err && <div className="error-txt">{err}</div>}
      {projects.map((p, i) => (
        <div className="lane-row" key={p.slug ?? p.id ?? i}>
          <Dot color={statusColor(p.status)} size={5} />
          <span style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 12, color: "#e0f4ff", flex: 1 }}>
            {p.slug ?? p.name ?? p.project ?? "—"}
          </span>
          {p.status && (
            <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: statusColor(p.status), letterSpacing: "0.06em" }}>
              {p.status.toUpperCase()}
            </span>
          )}
          {p.next_action && (
            <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: "#FFAA00", maxWidth: 100, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {p.next_action}
            </span>
          )}
        </div>
      ))}
      {!loading && !err && projects.length === 0 && (
        <div style={{ color: "#003344", fontSize: 10, fontFamily: "'Share Tech Mono',monospace" }}>no projects</div>
      )}
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Send-to-SCs panel — POST /brain/cards
// ---------------------------------------------------------------------------
function SendSCsPanel({ call }) {
  const [slug, setSlug] = useState("");
  const [subj, setSubj] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [flash, setFlash] = useState(null);

  const send = async (mode) => {
    if (!slug.trim() || !subj.trim()) { setFlash({ ok: false, msg: "slug + subject required" }); return; }
    setSending(true); setFlash(null);
    const prefix = mode === "ask" ? "HANDOFF" : "FYI";
    const title = `${prefix} -> ${slug.trim()}: ${subj.trim()}`;
    const { status } = await call("POST", "/brain/cards", {
      title,
      project: slug.trim(),
      content: body.trim() || title,
    }).catch(() => ({ status: 0 }));
    setSending(false);
    if (status === 200 || status === 201) {
      setFlash({ ok: true, msg: "card sent" });
      setSubj(""); setBody("");
    } else {
      setFlash({ ok: false, msg: `HTTP ${status}` });
    }
  };

  return (
    <Panel label="Send to SCs" badge="COMPOSE" cornerClass="green-corners" style={{ gridArea: "compose" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 5, height: "100%" }}>
        <input
          className="compose-input"
          placeholder="slug (e.g. kjwidgetz-api)"
          value={slug}
          onChange={e => setSlug(e.target.value)}
        />
        <input
          className="compose-input"
          placeholder="subject…"
          value={subj}
          onChange={e => setSubj(e.target.value)}
        />
        <textarea
          className="compose-input"
          placeholder="body / context (optional)"
          value={body}
          onChange={e => setBody(e.target.value)}
          rows={3}
          style={{ flex: 1, minHeight: 40 }}
        />
        <div style={{ display: "flex", gap: 6 }}>
          <button className="btn-sm btn-cyan" style={{ flex: 1 }} onClick={() => send("ask")} disabled={sending}>
            {sending ? "…" : "ASK (HANDOFF →)"}
          </button>
          <button className="btn-sm btn-gold" style={{ flex: 1 }} onClick={() => send("fyi")} disabled={sending}>
            {sending ? "…" : "BROADCAST (FYI →)"}
          </button>
        </div>
        {flash && (
          <div style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 9, color: flash.ok ? "#00FF88" : "#FF2244", letterSpacing: "0.08em" }}>
            {flash.ok ? "✓ " : "✗ "}{flash.msg}
          </div>
        )}
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Vault panel — gateway-backed reveal + add
// ---------------------------------------------------------------------------
function VaultPanel({ call }) {
  const [revealed, setRevealed] = useState({});
  const [revealing, setRevealing] = useState({});
  const [revealErr, setRevealErr] = useState({});
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ project: "", service: "", key: "", value: "" });
  const [addState, setAddState] = useState(null);

  const kstr = (p, k) => `${p}/${k}`;

  const reveal = async (project, key) => {
    const id = kstr(project, key);
    setRevealing(r => ({ ...r, [id]: true }));
    setRevealErr(e => ({ ...e, [id]: null }));
    const { status, data } = await call("GET", `/brain/vault/${encodeURIComponent(project)}/${encodeURIComponent(key)}/reveal`).catch(() => ({ status: 0, data: null }));
    setRevealing(r => ({ ...r, [id]: false }));
    if (status === 200 && data?.value !== undefined) {
      setRevealed(r => ({ ...r, [id]: { value: data.value, visible: true } }));
    } else {
      setRevealErr(e => ({ ...e, [id]: `HTTP ${status}` }));
    }
  };

  const hide = (project, key) => {
    const id = kstr(project, key);
    setRevealed(r => ({ ...r, [id]: { ...r[id], visible: false } }));
  };

  const copy = (val) => navigator.clipboard?.writeText(val).catch(() => {});

  const addVault = async (e) => {
    e.preventDefault();
    setAddState("loading");
    const { status } = await call("POST", "/brain/vault", addForm).catch(() => ({ status: 0 }));
    if (status === 200 || status === 201) {
      setAddState({ ok: true, msg: `${addForm.key} saved` });
      setAddForm({ project: "", service: "", key: "", value: "" });
      setTimeout(() => { setAddState(null); setShowAdd(false); }, 2500);
    } else {
      setAddState({ ok: false, msg: `HTTP ${status}` });
    }
  };

  return (
    <Panel label="Vault · Keys" badge="GATEWAY" badgeClass="gold" cornerClass="gold-corners" style={{ gridArea: "vault" }}>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 6 }}>
        <button className="btn-sm btn-gold" onClick={() => { setShowAdd(s => !s); setAddState(null); }}>
          {showAdd ? "CANCEL" : "+ ADD"}
        </button>
      </div>
      {showAdd && (
        <form onSubmit={addVault} style={{ marginBottom: 8, display: "flex", flexDirection: "column", gap: 4, borderBottom: "1px solid #002233", paddingBottom: 8 }}>
          {["project", "service", "key"].map(f => (
            <input key={f} className="compose-input" placeholder={f} value={addForm[f]}
              onChange={e => setAddForm(a => ({ ...a, [f]: e.target.value }))} />
          ))}
          <input className="compose-input" type="password" placeholder="value"
            value={addForm.value} onChange={e => setAddForm(a => ({ ...a, value: e.target.value }))} />
          <button type="submit" className="btn-sm btn-gold" disabled={addState === "loading"}>
            {addState === "loading" ? "…" : "SAVE TO VAULT"}
          </button>
          {addState && addState !== "loading" && (
            <div style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 9, color: addState.ok ? "#00FF88" : "#FF2244" }}>
              {addState.ok ? "✓ " : "✗ "}{addState.msg}
            </div>
          )}
        </form>
      )}
      {VAULT_KEYS.map(({ project, key }) => {
        const id = kstr(project, key);
        const rev = revealed[id];
        const busy = revealing[id];
        const err = revealErr[id];
        return (
          <div className="vault-row" key={id} style={{ flexDirection: "column", alignItems: "flex-start", gap: 3 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
              <div>
                <span className="tag gold">{project}</span>
                <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 10, color: "#7ab" }}>{key}</span>
              </div>
              {!rev?.visible && (
                <button className="btn-sm btn-gold" style={{ fontSize: 8 }} onClick={() => reveal(project, key)} disabled={busy}>
                  {busy ? <span className="spinner" /> : "REVEAL"}
                </button>
              )}
            </div>
            {rev?.visible && (
              <div style={{ display: "flex", alignItems: "center", gap: 4, width: "100%", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 9, color: "#00FF88", wordBreak: "break-all", flex: 1 }}>
                  {rev.value}
                </span>
                <button className="btn-sm btn-green" style={{ fontSize: 7, padding: "1px 5px" }} onClick={() => copy(rev.value)}>COPY</button>
                <button className="btn-sm btn-cyan" style={{ fontSize: 7, padding: "1px 5px" }} onClick={() => hide(project, key)}>HIDE</button>
              </div>
            )}
            {err && <div className="error-txt" style={{ fontSize: 9 }}>{err}</div>}
          </div>
        );
      })}
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Waiting On You — receives lifted state; condensed single-line rows
// ---------------------------------------------------------------------------
function WaitingPanel({ call, items, loading, onRefresh, err }) {
  const [replyText, setReplyText] = useState({});
  const [acting, setActing] = useState({});
  const [flash, setFlash] = useState({});

  const respond = async (title, action, text) => {
    setActing(a => ({ ...a, [title]: true }));
    setFlash(f => ({ ...f, [title]: null }));
    const body = { title, action };
    if (text?.trim()) body.text = text.trim();
    const { status } = await call("POST", "/brain/respond", body).catch(() => ({ status: 0 }));
    setActing(a => ({ ...a, [title]: false }));
    if (status === 200) {
      setFlash(f => ({ ...f, [title]: { ok: true, msg: `${action} sent` } }));
      setReplyText(r => ({ ...r, [title]: "" }));
      onRefresh();
    } else {
      setFlash(f => ({ ...f, [title]: { ok: false, msg: `HTTP ${status}` } }));
    }
  };

  return (
    <Panel
      label="Waiting On You"
      badge={items.length ? `${items.length}` : "0"}
      badgeClass="amber"
      cornerClass="amber-corners"
      style={{ gridArea: "waiting" }}
      refreshing={loading}
    >
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 6 }}>
        <button className="btn-sm btn-cyan" onClick={onRefresh}>↻</button>
      </div>
      {err && <div className="error-txt">{err}</div>}
      {!loading && !err && items.length === 0 && (
        <div style={{ color: "#003344", fontSize: 10, fontFamily: "'Share Tech Mono',monospace" }}>nothing waiting</div>
      )}
      {items.map((item, i) => {
        const title = item.title ?? item.id ?? String(i);
        const isApprove = item.action_type === "approve" || item.type === "approve";
        const busy = acting[title];
        const f = flash[title];
        return (
          <div key={title} style={{ marginBottom: 1 }}>
            <div className="waiting-row-compact">
              <span className="waiting-title" title={title}>{title}</span>
              {isApprove ? (
                <>
                  <button className="btn-sm btn-green" style={{ padding: "2px 7px", fontSize: 9 }} disabled={busy}
                    onClick={() => respond(title, "approve", "")}>
                    {busy ? "…" : "✓"}
                  </button>
                  <button className="btn-deny" style={{ padding: "2px 7px", fontSize: 9 }} disabled={busy}
                    onClick={() => respond(title, "deny", "")}>
                    {busy ? "…" : "✗"}
                  </button>
                </>
              ) : (
                <>
                  <input
                    className="compose-input reply-inline"
                    placeholder="reply…"
                    value={replyText[title] ?? ""}
                    onChange={e => setReplyText(r => ({ ...r, [title]: e.target.value }))}
                  />
                  <button className="btn-sm btn-cyan" style={{ padding: "2px 6px", fontSize: 9 }}
                    disabled={busy || !replyText[title]?.trim()}
                    onClick={() => respond(title, "answer", replyText[title])}>
                    SEND
                  </button>
                  <button className="btn-sm btn-green" style={{ padding: "2px 6px", fontSize: 9 }} disabled={busy}
                    onClick={() => respond(title, "approve", replyText[title])}>✓</button>
                  <button className="btn-deny" style={{ padding: "2px 6px", fontSize: 9 }} disabled={busy}
                    onClick={() => respond(title, "deny", "")}>✗</button>
                </>
              )}
            </div>
            {f && (
              <div style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: f.ok ? "#00FF88" : "#FF2244", paddingLeft: 2 }}>
                {f.ok ? "✓ " : "✗ "}{f.msg}
              </div>
            )}
          </div>
        );
      })}
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Product quick-links panel
// ---------------------------------------------------------------------------
function QuickLinksPanel() {
  return (
    <Panel label="Product Quick-Links" badge="LINKS" badgeClass="green" cornerClass="green-corners" style={{ gridArea: "qlinks" }}>
      <div className="quick-links-grid">
        {PRODUCT_LINKS.map(({ label, url }) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="quick-link-tile">
            {label}
          </a>
        ))}
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Quick commands panel — creates HANDOFF cards via POST /brain/cards
// ---------------------------------------------------------------------------
function QuickCommandsPanel({ call }) {
  const [flash, setFlash] = useState({});
  const [sending, setSending] = useState({});

  const send = async (cmd) => {
    const { slug, subject, body, label } = cmd;
    if (!window.confirm(`Send this command to ${slug}?\n\n"${subject}"`)) return;
    setSending(s => ({ ...s, [label]: true }));
    setFlash(f => ({ ...f, [label]: null }));
    const title = `HANDOFF -> ${slug}: ${subject}`;
    const { status } = await call("POST", "/brain/cards", {
      title,
      project: slug,
      content: body,
    }).catch(() => ({ status: 0 }));
    setSending(s => ({ ...s, [label]: false }));
    const ok = status === 200 || status === 201;
    setFlash(f => ({ ...f, [label]: { ok, msg: ok ? `Sent to ${slug}` : `HTTP ${status}` } }));
    if (ok) setTimeout(() => setFlash(f => ({ ...f, [label]: null })), 3000);
  };

  return (
    <Panel label="Quick Commands" badge="CMDS" badgeClass="amber" cornerClass="amber-corners" style={{ gridArea: "qcmds" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {QUICK_COMMANDS.map((cmd) => (
          <div key={cmd.label}>
            <button
              className="btn-sm btn-amber"
              style={{ width: "100%", textAlign: "left", letterSpacing: "0.1em", fontSize: 9 }}
              disabled={sending[cmd.label]}
              onClick={() => send(cmd)}
            >
              {sending[cmd.label] ? "…" : cmd.label}
            </button>
            {flash[cmd.label] && (
              <div style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: flash[cmd.label].ok ? "#00FF88" : "#FF2244", marginTop: 2, paddingLeft: 2 }}>
                {flash[cmd.label].ok ? "✓ " : "✗ "}{flash[cmd.label].msg}
              </div>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------------------
// Root cockpit
// ---------------------------------------------------------------------------
export default function KJCockpit() {
  const styleInjected = useRef(false);
  const clock = useClock();

  const [gwKey, setGwKey]       = useState(() => sessionStorage.getItem(GW_SESSION_KEY) ?? "");
  const [wrongKey, setWrongKey] = useState(false);
  const [gwOk, setGwOk]         = useState(null); // null=unchecked, true, false

  // Lifted waiting state — shared between WaitingPanel and StatusStrip
  const [waitingItems, setWaitingItems]   = useState([]);
  const [waitingLoading, setWaitingLoading] = useState(false);
  const [waitingErr, setWaitingErr]       = useState(null);

  // Lifted logs state — shared between ActivityPanel and StatusStrip
  const [logs, setLogs]         = useState([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [logsErr, setLogsErr]   = useState(null);

  // Inject CSS once
  useEffect(() => {
    if (styleInjected.current) return;
    styleInjected.current = true;
    const s = document.createElement("style");
    s.textContent = GLOBAL_CSS;
    document.head.appendChild(s);
  }, []);

  // Build call wrapper — catches 401 globally
  const rawCall = useApi(gwKey);
  const call = useCallback(async (method, path, body) => {
    const result = await rawCall(method, path, body);
    if (result.status === 401) {
      sessionStorage.removeItem(GW_SESSION_KEY);
      setGwKey("");
      setWrongKey(true);
    }
    return result;
  }, [rawCall]);

  // Check gateway health when key is set
  useEffect(() => {
    if (!gwKey) { setGwOk(null); return; }
    fetch(`${GW_BASE}/health`)
      .then(r => r.json())
      .then(d => setGwOk(d?.status === "ok"))
      .catch(() => setGwOk(false));
  }, [gwKey]);

  // Load waiting items
  const loadWaiting = useCallback(async () => {
    if (!gwKey) return;
    setWaitingLoading(true); setWaitingErr(null);
    const { status, data } = await call("GET", "/brain/waiting").catch(() => ({ status: 0, data: null }));
    setWaitingLoading(false);
    if (status === 200) {
      const arr = Array.isArray(data) ? data : (data?.items ?? data?.cards ?? []);
      setWaitingItems(arr);
    } else {
      setWaitingErr(`HTTP ${status}`);
    }
  }, [call, gwKey]);

  // Load logs
  const loadLogs = useCallback(async () => {
    if (!gwKey) return;
    setLogsLoading(true); setLogsErr(null);
    const { status, data } = await call("GET", "/brain/logs?limit=40").catch(() => ({ status: 0, data: null }));
    setLogsLoading(false);
    if (status === 200) setLogs(Array.isArray(data) ? data : (data?.logs ?? []));
    else setLogsErr(`HTTP ${status}`);
  }, [call, gwKey]);

  // Initial load on key set
  useEffect(() => {
    if (!gwKey) return;
    loadWaiting();
    loadLogs();
  }, [gwKey, loadWaiting, loadLogs]);

  // Poll waiting 30s
  useEffect(() => {
    if (!gwKey) return;
    const id = setInterval(loadWaiting, 30000);
    return () => clearInterval(id);
  }, [gwKey, loadWaiting]);

  // Poll logs 30s
  useEffect(() => {
    if (!gwKey) return;
    const id = setInterval(loadLogs, 30000);
    return () => clearInterval(id);
  }, [gwKey, loadLogs]);

  const handleLogin = (key) => {
    sessionStorage.setItem(GW_SESSION_KEY, key);
    setGwKey(key);
    setWrongKey(false);
  };

  const logout = () => {
    sessionStorage.removeItem(GW_SESSION_KEY);
    setGwKey("");
    setWrongKey(false);
  };

  const gwStatusColor = gwOk === true ? "#00FF88" : gwOk === false ? "#FF2244" : "#FFAA00";
  const errorCount = logs.filter(l => l.level === "error").length;

  return (
    <div className="kjle-root">
      <div className="scanlines" />

      {/* LOGIN */}
      {!gwKey && <LoginOverlay onLogin={handleLogin} wrongKey={wrongKey} />}

      {/* TOP BAR */}
      <div className="topbar">
        <div className="topbar-inner">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ fontSize: 14, lineHeight: 1 }}>👑</span>
              <span style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 20, color: "#FFD700", letterSpacing: "0.1em", lineHeight: 1 }}>
                BRAIN COCKPIT
              </span>
              <span style={{ width: 1, height: 12, background: "#002233", margin: "0 3px" }} />
              <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 10, color: "#004455", letterSpacing: "0.08em", lineHeight: 1 }}>
                KJ EMPIRE · AI-GW v1.2
              </span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <Dot color={gwStatusColor} pulse size={6} />
              <span style={{ fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 10, color: gwStatusColor, letterSpacing: "0.14em" }}>
                GW {gwOk === true ? "ONLINE" : gwOk === false ? "OFFLINE" : "CHECKING"}
              </span>
            </div>
            <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 13, color: "rgba(0,229,255,0.7)", letterSpacing: "0.06em" }}>
              {clock}
            </span>
            {gwKey && (
              <button
                onClick={logout}
                style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: "#003344", background: "none", border: "1px solid #002233", padding: "2px 7px", cursor: "pointer", letterSpacing: "0.1em" }}
              >
                LOGOUT
              </button>
            )}
          </div>
        </div>
        <div className="gold-rule" />
      </div>

      {/* STATUS STRIP — full width, below header */}
      {gwKey && (
        <StatusStrip
          gwOk={gwOk}
          waitingCount={waitingItems.length}
          errorCount={errorCount}
        />
      )}

      {/* MAIN DASHBOARD GRID */}
      {gwKey && (
        <div className="main-grid">
          <WaitingPanel
            call={call}
            items={waitingItems}
            loading={waitingLoading}
            onRefresh={loadWaiting}
            err={waitingErr}
          />
          <MailPanel call={call} />
          <LanesPanel call={call} />
          <ActivityPanel
            logs={logs}
            loading={logsLoading}
            onRefresh={loadLogs}
            err={logsErr}
          />
          <SendSCsPanel call={call} />
          <VaultPanel call={call} />
          <QuickLinksPanel />
          <QuickCommandsPanel call={call} />
        </div>
      )}

      {/* BOTTOM BAR */}
      <div className="bbar">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Dot color="#00FF88" size={4} />
            <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: "#00FF88", letterSpacing: "0.08em" }}>
              kj-ai-gateway.onrender.com
            </span>
          </div>
        </div>
        <span style={{ fontFamily: "'Share Tech Mono',monospace", fontSize: 8, color: "#003344", letterSpacing: "0.08em" }}>
          BRAIN COCKPIT · SC-KJEMCP · {new Date().toISOString().slice(0, 10)}
        </span>
      </div>
    </div>
  );
}
