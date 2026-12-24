import { useState, useEffect, useRef, useCallback, useMemo } from "react";

// ---------------------------------------------------------------------------
// Config — no secrets in source
// ---------------------------------------------------------------------------
const GW_BASE = "https://kj-ai-gateway.onrender.com";
const GW_SESSION_KEY = "gw_key";   // sessionStorage key for gateway API key
const TOUR_SEEN_KEY  = "kje_cockpit_tour_v1";

// ---------------------------------------------------------------------------
// Slug synonyms — typed/searched aliases that resolve to a canonical slug
// ---------------------------------------------------------------------------
const SLUG_ALIASES = {
  "kje-mcp":         ["brain","kjbrain","kjb","jim-brain","jim_brain"],
  "reel_estate_kit": ["reelestatekit","rekz","rek"],
  "iamstillhere":    ["iasy","iash","iamstillyours"],
  "westcoaststylez": ["wcstylez","stylez","wcsz"],
  "avacallz":        ["ava","avacallz2","acz"],
  "kjrouterz":       ["routerz"],
  "rankenginez":     ["seo","rez"],
};

const ALIAS_TO_CANONICAL = Object.fromEntries(
  Object.entries(SLUG_ALIASES).flatMap(([canon, aliases]) =>
    aliases.map(a => [a.toLowerCase(), canon])
  )
);

// Typed value -> canonical slug. Already-canonical or unknown values pass through unchanged.
function resolveSlugAlias(input) {
  const v = (input ?? "").trim();
  if (!v) return v;
  return ALIAS_TO_CANONICAL[v.toLowerCase()] ?? v;
}

// Does query match this slug by id, label, or any known alias?
function slugMatchesQuery(slugId, label, query) {
  const q = (query ?? "").trim().toLowerCase();
  if (!q) return true;
  if ((slugId ?? "").toLowerCase().includes(q)) return true;
  if ((label ?? "").toLowerCase().includes(q)) return true;
  return (SLUG_ALIASES[slugId] ?? []).some(a => a.toLowerCase().includes(q));
}

// ---------------------------------------------------------------------------
// EDIT HERE — product registry grouped link directory
// ---------------------------------------------------------------------------
const PRODUCT_REGISTRY = {
  "Marketing / Public Sites": [
    ["CampaignEnginez","https://campaignenginez.com"],
    ["ComplianceMDs","https://scan.compliancemds.com"],
    ["AI Comply Kit","https://aicomplykit.com"],
    ["TRAIGA Compliant (ACK)","https://traigacompliant.com"],
    ["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],
    ["EmpireCalz","https://empirecalz.com"],
    ["WebsiteEnginez","https://websiteenginez.com"],
    ["DropEnginez","https://dropenginez.com"],
    ["ReviewBombz","https://reviewbombz.com"],
    ["KJWidgetz","https://kjwidgetz.com"],
    ["WattRover (SEO study A)","https://wattrover.com"],
    ["JouleRover (SEO study B)","https://joulerover.com"],
    ["WestCoastStylez (live store)","https://wcstylez.com"],
    ["WestCoastStylez (rebuild)","https://westcoaststylez.com"],
    ["InkHaus Studios","https://inkhausstudios.com"],
    ["I Am Still Yours (IASY)","https://iamstillyours.com"],
    ["Complete Family Benefits","https://completefamilybenefits.com"],
    ["Caring For Your Children","https://caringforyourchildren.com"],
  ],
  "Apps / Client Portals": [
    ["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],
    ["ReviewBombz Client Hub","https://app.reviewbombz.com"],
    ["ReviewBombz Checkout","https://checkout.reviewbombz.com"],
    ["ComplianceMDs Portal","https://portal.compliancemds.com"],
    ["EmpireCalz Booking","https://book.empirecalz.com"],
    ["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"],
  ],
  "Admin Panels": [
    ["ComplianceMDs Admin","https://admin.compliancemds.com"],
    ["ReviewBombz Admin","https://admin.reviewbombz.com"],
  ],
  "Outreach / Cold-Email Domains": [
    ["ComplianceMDs — try","https://trycompliancemds.com"],
    ["ComplianceMDs — audit","https://compliancemdsaudit.com"],
    ["ReviewBombz — get","https://getreviewbombz.com"],
    ["ReviewBombz — try","https://tryreviewbombz.com"],
    ["ReviewBombz — meet","https://meetreviewbombz.com"],
    ["ReviewBombz — hq","https://reviewbombzhq.com"],
    ["ReviewBombz — team","https://reviewbombzteam.com"],
    ["AI Comply Kit — email","https://send.aicomplykit.com"],
  ],
  "Infra & Dashboards": [
    ["Brain API","https://jim-brain-production.up.railway.app"],
    ["Render","https://dashboard.render.com"],
    ["Railway","https://railway.app"],
    ["Supabase","https://supabase.com/dashboard"],
    ["Cloudflare","https://dash.cloudflare.com"],
    ["GitHub (jharriGH)","https://github.com/jharriGH"],
  ],
};

// EDIT HERE — Live Render web services
const SERVICES = [
  "linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper",
  "rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api",
  "outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api",
  "aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate",
  "kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api",
  "empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit",
  "kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api",
  "kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server",
  "demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api",
  "complianceenginez","n8n",
];

// ---------------------------------------------------------------------------
// Quick commands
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

const TABS = ["Dashboard", "Approvals", "Mail", "Activity", "Vault", "Products", "Commands", "Library", "Card Lookup", "CCC", "Progress", "Ask Brain", "Memories", "Help"];
const PROG_MILESTONE_KEY = "kje_prog_last_overall";   // localStorage: last seen Overall Progress %
const NUDGE_LOG_KEY = "kje_nudge_log";                // sessionStorage: recent nudges

// FYI heuristic patterns for approvals split
const FYI_PATTERNS = ["standup", "session", "build_state", "build state", "report", "digest"];
const isFyi = (title) => {
  const low = (title ?? "").toLowerCase();
  return FYI_PATTERNS.some(p => low.includes(p));
};

// action_type from gateway: "auto" | "needs_jim" | "fyi". Absent (older gateway) => "needs_jim".
const apvActionType = (it) => {
  const a = (it?.action_type ?? "").toString().toLowerCase();
  return a === "auto" || a === "fyi" || a === "needs_jim" ? a : "needs_jim";
};
// Server action_type wins when present; otherwise fall back to the title heuristic.
const isFyiItem = (it) => (it?.action_type ? apvActionType(it) === "fyi" : isFyi(it?.title));

// ---------------------------------------------------------------------------
// Tour steps
// ---------------------------------------------------------------------------
const TOUR_STEPS = [
  {
    title: "Welcome to Brain Cockpit",
    body: "This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",
    tab: null,
    selector: null,
  },
  {
    title: "Status Strip",
    body: "At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",
    tab: "Dashboard",
    selector: "[data-tour='status-strip']",
  },
  {
    title: "Tabs Bar",
    body: "Everything is organized into tabs. Click any tab to switch views.",
    tab: null,
    selector: "[data-tour='tabbar']",
  },
  {
    title: "Dashboard Tab",
    body: "Your home view: the status strip, your top approvals, and recent activity.",
    tab: "Dashboard",
    selector: "[data-tour='tab-dashboard']",
  },
  {
    title: "Approvals Tab",
    body: "Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",
    tab: "Approvals",
    selector: "[data-tour='approvals-wrap']",
  },
  {
    title: "Approval Card Actions",
    body: "Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",
    tab: "Approvals",
    selector: "[data-tour='apv-section-need']",
  },
  {
    title: "Mail Tab",
    body: "HANDOFF and REPORT cards between your SC agents.",
    tab: "Mail",
    selector: "[data-tour='mail-panel']",
  },
  {
    title: "Activity Tab",
    body: "A live feed of what your SC agents just did.",
    tab: "Activity",
    selector: "[data-tour='activity-panel']",
  },
  {
    title: "Vault Tab",
    body: "Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",
    tab: "Vault",
    selector: "[data-tour='vault-panel']",
  },
  {
    title: "Products Tab",
    body: "A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",
    tab: "Products",
    selector: "[data-tour='products-panel']",
  },
  {
    title: "Commands Tab",
    body: "One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",
    tab: "Commands",
    selector: "[data-tour='commands-panel']",
  },
];

// ---------------------------------------------------------------------------
// Help sections data
// ---------------------------------------------------------------------------
const HELP_SECTIONS = [
  {
    id: "Dashboard",
    title: "Dashboard",
    body: "Your home view.\n\n• Status strip: Gateway / Brain / Dispatch / Sender health, today's cost, Waiting and Errors counts.\n• Auto-responder dot: green = mail auto-responder ran in the last 10 min, amber = 10-20 min, red = older. Shows replies sent today.\n• Waiting on you: your top pending approvals with quick ✓ / ✗.\n• Recent Activity: the latest Brain log lines.\n• Auto-Replies: the most recent replies the auto-responder sent back to SC lanes.",
  },
  {
    id: "Approvals",
    title: "Approvals",
    body: "Everything waiting on you, split into ⛔ Needs your decision and 👀 FYI.\n\n• Badges: '✓ auto — nothing more from you' = a safe, pre-approved step the system can run itself. '✋ needs your step' = something only you can do or decide. FYI = read and acknowledge.\n• Step box: shows the exact next step for that item, with a Copy button.\n• Approve & run: only ✓ auto items actually run a command. Approving any other item just records your yes and closes the card — nothing executes.\n• Deny holds it. Type a note and Send to reply to that lane without closing the card.",
  },
  {
    id: "Mail",
    title: "Mail",
    body: "HANDOFF and REPORT cards between your SC lanes. Filter by project slug; refreshes every 30s.\n\n📣 Nudge SC: pick one or more lanes and press \"Nudge — check & reply now\". That lane does an immediate reply-only check of its mailbox instead of waiting for its next cycle. A running list shows who you nudged and when.\n\nAuto-Replies at the bottom shows what the auto-responder sent.",
  },
  {
    id: "Activity",
    title: "Activity",
    body: "Live feed of Brain log entries: what your SC lanes just did, tagged by project and level (INFO, WARN, ERROR). Refreshes every 30s; ↻ for now.",
  },
  {
    id: "Vault",
    title: "Vault",
    body: "Secret manager for every Empire project.\n\n1. Search or click a project to load its keys.\n2. Reveal shows a value; Copy or Hide when done.\n3. Add to Vault stores a new variable (project, service, key name, value).",
  },
  {
    id: "Products",
    title: "Products",
    body: "Searchable directory of every Empire site, portal, admin panel and backend service. Click a tile to open it in a new tab. Orange tiles are Render-hosted APIs.",
  },
  {
    id: "Commands",
    title: "Commands",
    body: "One-click Brain tasks. Each button sends a pre-filled HANDOFF card to the right SC lane after you confirm. A status line shows success or the HTTP error.",
  },
  {
    id: "Library",
    title: "Library",
    body: "Search every Brain card by title or content, filter by type (Sessions, Standups, Build states, Handoffs, Reports, Vault). Switch to the Sessions view to browse session cards on a board. Click a card to read it in full.",
  },
  {
    id: "CCC",
    title: "CCC",
    body: "Claude-in-Chrome relay and sessions board.\n\n• Relay: fill To SC (lane slug), From / task, Type and Message, then Send. Link in with #?to=<lane>&from=<task> to prefill.\n• CCC Sessions: every SESSION / REPORT card and anything from CCC, with lane, status and search filters. View expands a card; Continue copies a resume prompt for a new Claude-in-Chrome tab.",
  },
  {
    id: "Progress",
    title: "Progress",
    body: "Per-product build progress, one row per PROGRESS card, refreshed by the nightly run. Tiles roll up Overall %, product count, on track and blocked. Filter by status, search, sort by % or name, click a row for detail. Crossing 25 / 50 / 75 / 100% overall earns a confetti burst.",
  },
  {
    id: "Ask Brain",
    title: "Ask Brain",
    body: "Ask a plain-English question about the Empire. Enter sends, Shift+Enter adds a new line. The answer is built server-side from your Brain (cards + memories), and a Sources list shows exactly which cards and memories it used, so you can check it.",
  },
  {
    id: "Memories",
    title: "Memories",
    body: "Browse and search Brain memories, newest first. Type to search, pick a project to narrow it, and use Load more for long lists. Each row shows the memory text, its tags, project and date.",
  },
  {
    id: "How it works",
    title: "How it works",
    body: "• CCC loop: a relay message is saved as a REPORT card in that lane's mailbox. The SC's mail auto-responder picks it up on its next cycle (or right away if you Nudge it) and posts a reply card you'll see in Mail, Auto-Replies and the CCC board.\n• Approvals badges: only ✓ auto items run anything on Approve & run; ✋ needs-your-step and FYI items never run a command when approved.\n• Nudge: asks the selected lanes for an immediate reply-only mailbox check. Reply-only: it answers open mail and doesn't start new work.\n• Ask Brain: the question goes to the gateway, which searches your Brain and writes the answer. Your gateway key never leaves this browser tab.\n• 👑 Easter egg: click the crown in the top bar any time you feel like celebrating.",
  },
];

// ---------------------------------------------------------------------------
// Theme tokens (CSS vars) + Global CSS
// ---------------------------------------------------------------------------
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Share+Tech+Mono&display=swap');

:root {
  --bg: #0D1117;
  --panel: #161B22;
  --panel-2: #1C2230;
  --border: #272E3A;
  --text: #E6EDF3;
  --text-dim: #8B949E;
  --heading: #FFFFFF;
  --violet: #7C6CF0;
  --violet-hover: #6D5EF0;
  --blue: #4A90D9;
  --green: #3FB950;
  --green-bg: #132B1D;
  --amber: #D9A441;
  --amber-bg: #2E2612;
  --red: #E5484D;
  --red-bg: #2B1517;
  --radius-card: 12px;
  --radius-btn: 8px;
  --radius-pill: 999px;
  --font-body: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'Share Tech Mono', ui-monospace, monospace;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: var(--bg); height: 100%; font-family: var(--font-body); }
#root { height: 100%; }

@keyframes pulse-dot {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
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
  font-family: var(--font-body);
  background: var(--bg);
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  position: relative;
  color: var(--text);
  display: flex;
  flex-direction: column;
}

.spinner {
  display: inline-block; width: 12px; height: 12px;
  border: 2px solid var(--border); border-top-color: var(--violet);
  border-radius: 50%; animation: spin 0.7s linear infinite; vertical-align: middle;
}

.sdot {
  display: inline-block; border-radius: 50%; flex-shrink: 0;
}
.sdot.pulse { animation: pulse-dot 1.8s ease-in-out infinite; }

/* ---------------------------------------------------------------------------
   PANEL CARDS
   --------------------------------------------------------------------------- */
.panel {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  position: relative;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
  animation: fade-up 0.4s ease both;
  display: flex;
  flex-direction: column;
}
.panel:hover {
  border-color: rgba(124,108,240,0.3);
  box-shadow: 0 0 0 1px rgba(124,108,240,0.1);
}
.panel-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 14px 8px; border-bottom: 1px solid var(--border); flex-shrink: 0;
}
.panel-label {
  font-family: var(--font-body); font-size: 11px; font-weight: 600;
  letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-dim);
}
.panel-badge {
  font-family: var(--font-mono); font-size: 10px; color: var(--text-dim); letter-spacing: 0.06em;
}
.panel-badge.violet { color: var(--violet); }
.panel-badge.green  { color: var(--green); }
.panel-badge.amber  { color: var(--amber); }
.panel-body {
  flex: 1; padding: 10px 14px; overflow-y: auto; overflow-x: hidden;
  scrollbar-width: thin; scrollbar-color: var(--border) transparent;
}

/* ---------------------------------------------------------------------------
   TOP BAR
   --------------------------------------------------------------------------- */
.topbar {
  height: 52px; background: var(--panel);
  border-bottom: 1px solid var(--border);
  display: flex; flex-direction: column;
  animation: slide-down 0.4s ease both; flex-shrink: 0; z-index: 100; position: relative;
}
.topbar-inner {
  flex: 1; display: flex; align-items: center;
  justify-content: space-between; padding: 0 20px;
}

/* ---------------------------------------------------------------------------
   BOTTOM BAR
   --------------------------------------------------------------------------- */
.bbar {
  height: 28px; background: var(--panel);
  border-top: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 16px; flex-shrink: 0; position: relative; z-index: 100;
}

/* ---------------------------------------------------------------------------
   LOGIN
   --------------------------------------------------------------------------- */
.login-overlay {
  position: fixed; inset: 0; background: rgba(13,17,23,0.97);
  display: flex; align-items: center; justify-content: center;
  z-index: 999;
}
.login-box {
  background: var(--panel); border: 1px solid var(--border);
  border-radius: var(--radius-card);
  padding: 36px 44px; min-width: 340px; text-align: center;
}
.login-input {
  width: 100%; background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--radius-btn);
  color: var(--text);
  font-family: var(--font-mono); font-size: 13px;
  padding: 10px 14px; margin: 16px 0 12px; letter-spacing: 0.08em;
  outline: none;
}
.login-input:focus { border-color: var(--violet); }
.login-btn {
  background: var(--violet); border: none; color: #fff;
  font-family: var(--font-body); font-weight: 700; font-size: 14px;
  border-radius: var(--radius-btn);
  letter-spacing: 0.06em; padding: 10px 24px;
  cursor: pointer; width: 100%; transition: background 0.15s;
}
.login-btn:hover { background: var(--violet-hover); }

/* ---------------------------------------------------------------------------
   STATUS STRIP
   --------------------------------------------------------------------------- */
.status-strip {
  display: flex; align-items: center; gap: 12px;
  padding: 0 16px; height: 36px; flex-shrink: 0;
  background: var(--panel); border-bottom: 1px solid var(--border);
  position: relative; z-index: 50; overflow-x: auto; scrollbar-width: none;
}
.status-strip::-webkit-scrollbar { display: none; }
.svc-pill { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
.svc-name { font-family: var(--font-body); font-size: 11px; font-weight: 500; color: var(--text-dim); }
.strip-sep { width: 1px; height: 14px; background: var(--border); flex-shrink: 0; margin: 0 4px; }
.strip-stat { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
.strip-label { font-family: var(--font-body); font-size: 11px; font-weight: 600; color: var(--text-dim); letter-spacing: 0.02em; }
.strip-val { font-family: var(--font-body); font-size: 12px; font-weight: 700; }
.strip-val.amber  { color: var(--amber); }
.strip-val.red    { color: var(--red); }
.strip-val.green  { color: var(--green); }
.strip-val.neutral { color: var(--text-dim); }

/* ---------------------------------------------------------------------------
   TAB BAR
   --------------------------------------------------------------------------- */
.tabbar {
  display: flex; background: var(--panel);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0; overflow-x: auto; scrollbar-width: none;
  padding: 0 12px; position: relative; z-index: 50; gap: 0;
}
.tabbar::-webkit-scrollbar { display: none; }
.tab-btn {
  font-family: var(--font-body); font-size: 13px; font-weight: 500;
  color: var(--text-dim); background: none; border: none;
  border-bottom: 2px solid transparent;
  padding: 10px 16px 8px; cursor: pointer; white-space: nowrap;
  flex-shrink: 0; transition: color 0.15s, border-color 0.15s;
}
.tab-btn:hover { color: var(--text); }
.tab-btn.active { color: var(--violet); border-bottom-color: var(--violet); font-weight: 600; }

/* ---------------------------------------------------------------------------
   TAB CONTENT
   --------------------------------------------------------------------------- */
.tab-content {
  flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden;
  scrollbar-width: thin; scrollbar-color: var(--border) transparent;
  position: relative; z-index: 2;
}

/* ---------------------------------------------------------------------------
   STATUS / TAG PILLS
   --------------------------------------------------------------------------- */
.tag {
  display: inline-block; font-family: var(--font-body);
  font-size: 11px; font-weight: 500; padding: 2px 8px;
  border-radius: var(--radius-pill);
  background: rgba(124,108,240,0.12); color: var(--violet);
  margin-right: 4px; white-space: nowrap;
}
.tag.green  { background: var(--green-bg); color: var(--green); }
.tag.amber  { background: var(--amber-bg); color: var(--amber); }
.tag.red    { background: var(--red-bg);   color: var(--red); }
.tag.dim    { background: rgba(255,255,255,0.05); color: var(--text-dim); }

/* ---------------------------------------------------------------------------
   BUTTONS
   --------------------------------------------------------------------------- */
.btn-sm {
  font-family: var(--font-body); font-weight: 600; font-size: 12px;
  padding: 5px 12px; border-radius: var(--radius-btn);
  border: none; cursor: pointer; transition: background 0.15s, opacity 0.15s;
  white-space: nowrap;
}
.btn-sm:disabled { opacity: 0.4; cursor: default; }

.btn-primary  { background: var(--violet); color: #fff; }
.btn-primary:hover:not(:disabled) { background: var(--violet-hover); }

.btn-green  { background: var(--green); color: #fff; }
.btn-green:hover:not(:disabled) { background: #35a346; }

.btn-red    { background: var(--red); color: #fff; }
.btn-red:hover:not(:disabled) { background: #c93b40; }

.btn-secondary {
  background: transparent; color: var(--text-dim);
  border: 1px solid var(--border) !important;
}
.btn-secondary:hover:not(:disabled) { background: var(--panel-2); color: var(--text); }

/* Legacy compat aliases used inline */
.btn-cyan   { background: transparent; color: var(--violet); border: 1px solid var(--border) !important; border-radius: var(--radius-btn); }
.btn-cyan:hover:not(:disabled) { background: rgba(124,108,240,0.12); color: var(--violet); }
.btn-gold   { background: transparent; color: var(--amber); border: 1px solid var(--border) !important; border-radius: var(--radius-btn); }
.btn-gold:hover:not(:disabled) { background: var(--amber-bg); }
.btn-amber  { background: transparent; color: var(--amber); border: 1px solid var(--border) !important; border-radius: var(--radius-btn); }
.btn-amber:hover:not(:disabled) { background: var(--amber-bg); }
.btn-deny   { font-family: var(--font-body); font-weight: 600; font-size: 12px; padding: 5px 12px; border-radius: var(--radius-btn); background: var(--red); color: #fff; border: none; cursor: pointer; transition: background 0.15s; }
.btn-deny:hover:not(:disabled) { background: #c93b40; }
.btn-deny:disabled { opacity: 0.4; cursor: default; }

/* ---------------------------------------------------------------------------
   FORM INPUTS
   --------------------------------------------------------------------------- */
.compose-input {
  width: 100%; background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--radius-btn);
  color: var(--text); font-family: var(--font-body); font-size: 13px;
  padding: 7px 11px; outline: none; resize: none;
}
.compose-input:focus { border-color: var(--violet); }
.compose-input::placeholder { color: var(--text-dim); }

.row-item {
  padding: 8px 0; border-bottom: 1px solid var(--border);
  font-size: 13px; line-height: 1.5;
}
.row-item:last-child { border-bottom: none; }

.error-txt { color: var(--red); font-family: var(--font-body); font-size: 12px; }
.muted-txt { color: var(--text-dim); font-size: 12px; padding: 6px 0; }

/* ---------------------------------------------------------------------------
   DASHBOARD
   --------------------------------------------------------------------------- */
.dash-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 14px; padding: 14px;
}
@media (max-width: 640px) { .dash-grid { grid-template-columns: 1fr; } }

.dash-section-label {
  font-family: var(--font-body); font-size: 11px; font-weight: 600;
  letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-dim);
  margin-bottom: 8px; padding-bottom: 5px; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; gap: 6px;
}
.dash-compact-row {
  display: flex; align-items: center; gap: 7px; padding: 7px 0;
  border-bottom: 1px solid var(--border); min-height: 32px;
}
.dash-compact-row:last-child { border-bottom: none; }
.dash-compact-title {
  flex: 1; min-width: 0; font-size: 13px; font-weight: 500; color: var(--text);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.dash-log-row { padding: 6px 0; border-bottom: 1px solid var(--border); }
.dash-log-row:last-child { border-bottom: none; }

/* ---------------------------------------------------------------------------
   APPROVAL CARDS
   --------------------------------------------------------------------------- */
.apv-wrap { padding: 14px; }

.apv-section-header {
  font-family: var(--font-body); font-size: 13px; font-weight: 600;
  color: var(--heading); margin: 0 0 10px;
  display: flex; align-items: center; gap: 8px;
}
.apv-section-count {
  font-size: 11px; font-weight: 500; color: var(--text-dim);
  background: var(--panel-2); border: 1px solid var(--border);
  border-radius: var(--radius-pill); padding: 2px 8px;
}
.apv-section-divider {
  border: none; border-top: 1px solid var(--border); margin: 16px 0 14px;
}
.apv-toggle-btn {
  font-family: var(--font-body); font-size: 12px; font-weight: 500;
  color: var(--text-dim); background: none; border: none; cursor: pointer;
  padding: 0; margin-left: auto; transition: color 0.15s;
}
.apv-toggle-btn:hover { color: var(--text); }

.apv-card {
  background: var(--panel); border: 1px solid var(--border);
  border-radius: var(--radius-card);
  margin-bottom: 10px; padding: 14px 16px;
  transition: border-color 0.2s, box-shadow 0.2s;
  animation: fade-up 0.4s ease both;
}
.apv-card:hover {
  border-color: rgba(124,108,240,0.3);
  box-shadow: 0 0 0 1px rgba(124,108,240,0.1);
}
.apv-card.fyi {
  border-color: rgba(255,255,255,0.05);
  opacity: 0.85;
}
.apv-title-row { display: flex; align-items: flex-start; gap: 10px; }
.apv-title {
  flex: 1; min-width: 0; font-family: var(--font-body); font-weight: 600;
  font-size: 14px; color: var(--heading);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.4;
}
.apv-expand-btn {
  background: none; border: none; cursor: pointer; color: var(--text-dim);
  font-size: 12px; padding: 2px; line-height: 1; flex-shrink: 0;
  transition: color 0.15s;
}
.apv-expand-btn:hover { color: var(--text); }
.apv-summary {
  font-size: 12px; font-family: var(--font-body); color: var(--text-dim);
  margin-top: 7px; line-height: 1.6;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.apv-summary.expanded { display: block; -webkit-line-clamp: unset; overflow: visible; }
.apv-meta { display: flex; align-items: center; gap: 7px; margin-top: 9px; flex-wrap: wrap; }
.apv-age { font-family: var(--font-body); font-size: 11px; color: var(--text-dim); }
.apv-actions { display: flex; align-items: flex-start; gap: 8px; margin-top: 11px; flex-wrap: wrap; }
.apv-msg-input {
  flex: 1; min-width: 120px;
  background: var(--panel-2); border: 1px solid var(--border);
  border-radius: var(--radius-btn);
  color: var(--text); font-family: var(--font-body); font-size: 12px;
  padding: 5px 9px; outline: none; resize: none;
  height: 30px; overflow: hidden; transition: height 0.15s; line-height: 1.4;
}
.apv-msg-input:focus { border-color: var(--violet); height: 64px; overflow: auto; }
.apv-msg-input::placeholder { color: var(--text-dim); }
.apv-btn-row { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
@media (max-width: 600px) {
  .apv-actions { flex-direction: column; }
  .apv-msg-input { width: 100%; flex: none; }
}
.apv-flash { font-size: 11px; margin-top: 6px; }
.apv-empty {
  padding: 28px 10px; text-align: center; font-size: 13px; color: var(--text-dim);
}

/* ---------------------------------------------------------------------------
   VAULT
   --------------------------------------------------------------------------- */
.vault-row {
  display: flex; align-items: flex-start; padding: 10px 0;
  border-bottom: 1px solid var(--border); gap: 8px;
}
.vault-row:last-child { border-bottom: none; }
.vault-key-name {
  font-family: var(--font-mono); font-size: 12px; color: var(--text); word-break: break-all;
  flex: 1; min-width: 0;
}
.vault-masked {
  font-family: var(--font-mono); font-size: 11px; color: var(--text-dim);
  flex: 1; min-width: 0; word-break: break-all;
}
.vault-secret {
  font-family: var(--font-mono); font-size: 11px; color: var(--green);
  word-break: break-all; flex: 1; min-width: 0;
}

/* ---------------------------------------------------------------------------
   PRODUCTS
   --------------------------------------------------------------------------- */
.prod-wrap { padding: 14px 16px; }
.prod-search {
  width: 100%; background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--radius-btn);
  color: var(--text); font-family: var(--font-body); font-size: 13px;
  padding: 8px 12px; outline: none; margin-bottom: 6px;
}
.prod-search:focus { border-color: var(--violet); }
.prod-search::placeholder { color: var(--text-dim); }
.prod-group-header {
  font-family: var(--font-body); font-size: 11px; font-weight: 600;
  letter-spacing: 0.06em; color: var(--text-dim); text-transform: uppercase;
  margin: 18px 0 8px; border-bottom: 1px solid var(--border); padding-bottom: 5px;
}
.prod-tiles {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 7px;
}
@media (max-width: 480px) { .prod-tiles { grid-template-columns: 1fr 1fr; } }
.prod-tile {
  display: block; background: var(--panel-2); border: 1px solid var(--border);
  border-radius: var(--radius-btn);
  color: var(--text); font-family: var(--font-body); font-size: 12px; font-weight: 500;
  text-decoration: none; padding: 8px 10px; text-align: center;
  transition: background 0.15s, border-color 0.15s;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.prod-tile:hover { background: rgba(124,108,240,0.12); border-color: rgba(124,108,240,0.3); color: var(--violet); }
.prod-tile.svc { color: var(--amber); }
.prod-tile.svc:hover { background: var(--amber-bg); border-color: rgba(217,164,65,0.3); color: var(--amber); }

/* ---------------------------------------------------------------------------
   FULL-TAB PANELS
   --------------------------------------------------------------------------- */
.full-tab-panel {
  padding: 14px; display: flex; flex-direction: column; gap: 0; min-height: 0;
}

/* ---------------------------------------------------------------------------
   TOUR OVERLAY
   --------------------------------------------------------------------------- */
.tour-tooltip {
  background: var(--panel);
  border: 1px solid var(--violet);
  border-radius: var(--radius-card);
  padding: 18px 20px 14px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(124,108,240,0.2);
  animation: fade-up 0.2s ease both;
  max-width: calc(100vw - 32px);
  word-break: break-word;
}
.tour-tooltip-title {
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  color: var(--heading);
  margin-bottom: 8px;
  line-height: 1.3;
}
.tour-tooltip-body {
  font-family: var(--font-body);
  font-size: 13px;
  color: var(--text-dim);
  line-height: 1.6;
  margin-bottom: 14px;
}
.tour-tooltip-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.tour-progress {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--violet);
  letter-spacing: 0.06em;
  flex-shrink: 0;
}
.tour-btn-row {
  display: flex;
  gap: 8px;
  align-items: center;
}
.tour-btn {
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  padding: 5px 14px;
  border-radius: var(--radius-btn);
  border: none;
  cursor: pointer;
  transition: background 0.15s;
  white-space: nowrap;
}
.tour-btn-primary {
  background: var(--violet);
  color: #fff;
}
.tour-btn-primary:hover { background: var(--violet-hover); }
.tour-btn-secondary {
  background: transparent;
  color: var(--text-dim);
  border: 1px solid var(--border) !important;
}
.tour-btn-secondary:hover { background: var(--panel-2); color: var(--text); }

/* ---------------------------------------------------------------------------
   HELP HINT BUTTON
   --------------------------------------------------------------------------- */
.help-hint-btn {
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--text-dim);
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 700;
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: color 0.15s, border-color 0.15s;
  line-height: 1;
  padding: 0;
}
.help-hint-btn:hover { color: var(--violet); border-color: var(--violet); }

/* ---------------------------------------------------------------------------
   HELP TAB
   --------------------------------------------------------------------------- */
.help-tab-wrap {
  padding: 20px 20px 32px;
  max-width: 680px;
}
@media (max-width: 600px) { .help-tab-wrap { padding: 14px 14px 24px; } }

.help-tour-cta {
  background: rgba(124,108,240,0.1);
  border: 1px solid rgba(124,108,240,0.3);
  border-radius: var(--radius-card);
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.help-tour-cta-text {
  flex: 1;
  min-width: 160px;
  font-size: 13px;
  color: var(--text-dim);
  line-height: 1.5;
}
.help-tour-cta-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--heading);
  margin-bottom: 3px;
}

.help-section {
  margin-bottom: 20px;
  scroll-margin-top: 12px;
}
.help-section-h {
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--violet);
  margin-bottom: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 8px;
}
.help-section-body {
  font-size: 13px;
  color: var(--text-dim);
  line-height: 1.7;
  white-space: pre-line;
}

.help-tips {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  padding: 14px 16px;
  margin-top: 24px;
}
.help-tips-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-dim);
  margin-bottom: 8px;
}
.help-tips-body {
  font-size: 13px;
  color: var(--text-dim);
  line-height: 1.7;
}

/* ---------------------------------------------------------------------------
   LIBRARY TAB
   --------------------------------------------------------------------------- */
.lib-wrap { padding: 14px 16px; }
.lib-mode-toggle {
  display: flex; gap: 6px; align-items: center; margin-bottom: 14px; flex-wrap: wrap;
}
.lib-mode-btn {
  font-family: var(--font-body); font-size: 12px; font-weight: 600;
  padding: 5px 14px; border-radius: var(--radius-btn);
  border: 1px solid var(--border); background: transparent;
  color: var(--text-dim); cursor: pointer; transition: all 0.15s;
}
.lib-mode-btn.active { background: rgba(124,108,240,0.15); border-color: var(--violet); color: var(--violet); }
.lib-mode-btn:hover:not(.active) { background: var(--panel-2); color: var(--text); }

.lib-controls {
  display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-bottom: 10px;
}
.lib-search {
  flex: 1; min-width: 160px;
  background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--radius-btn); color: var(--text);
  font-family: var(--font-body); font-size: 13px;
  padding: 7px 11px; outline: none;
}
.lib-search:focus { border-color: var(--violet); }
.lib-search::placeholder { color: var(--text-dim); }

.lib-select {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--radius-btn); color: var(--text);
  font-family: var(--font-body); font-size: 12px;
  padding: 6px 10px; outline: none; cursor: pointer;
}
.lib-select:focus { border-color: var(--violet); }
option { background: var(--bg); }

.lib-count-row { font-size: 11px; color: var(--text-dim); margin-bottom: 10px; }

.lib-card-row {
  padding: 10px 0; border-bottom: 1px solid var(--border); cursor: pointer;
  transition: background 0.1s; border-radius: 2px;
}
.lib-card-row:last-child { border-bottom: none; }
.lib-card-row:hover { background: rgba(124,108,240,0.04); }
.lib-card-title {
  font-family: var(--font-body); font-weight: 600; font-size: 13px;
  color: var(--heading); white-space: nowrap; overflow: hidden;
  text-overflow: ellipsis; margin-bottom: 4px;
}
.lib-card-meta {
  display: flex; align-items: center; gap: 7px; margin-bottom: 5px; flex-wrap: wrap;
}
.lib-card-preview {
  font-size: 12px; color: var(--text-dim); font-family: var(--font-mono);
  line-height: 1.5;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden;
}
.lib-card-expanded {
  margin-top: 10px; padding: 12px 14px;
  background: var(--panel-2); border-radius: var(--radius-btn);
  border: 1px solid var(--border);
}
.lib-card-full-content {
  font-size: 12px; color: var(--text-dim); font-family: var(--font-mono);
  white-space: pre-wrap; line-height: 1.6; word-break: break-word;
  max-height: 360px; overflow-y: auto;
}
.lib-card-ts {
  font-size: 11px; color: var(--text-dim); margin-top: 8px;
  font-family: var(--font-mono);
}
/* ---------------------------------------------------------------------------
   CCC TAB
   --------------------------------------------------------------------------- */
.ccc-section {
  background: var(--panel); border: 1px solid var(--border);
  border-radius: var(--radius-card); padding: 14px 16px; margin-bottom: 14px;
}
.ccc-section-title {
  font-family: var(--font-body); font-weight: 700; font-size: 14px;
  color: var(--heading); margin-bottom: 10px;
}
.ccc-section-sub { font-weight: 400; font-size: 11px; color: var(--text-dim); margin-left: 6px; }
.ccc-textarea { width: 100%; resize: vertical; font-family: var(--font-body); }
.ccc-table-wrap { overflow-x: auto; }
.ccc-table { width: 100%; border-collapse: collapse; font-family: var(--font-body); font-size: 12px; }
.ccc-table th {
  text-align: left; font-weight: 600; font-size: 11px; color: var(--text-dim);
  padding: 6px 8px; border-bottom: 1px solid var(--border); white-space: nowrap;
}
.ccc-table td { padding: 8px; border-bottom: 1px solid var(--border); color: var(--text); vertical-align: middle; }
.ccc-task { max-width: 340px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--heading); }
.ccc-toast {
  position: fixed; right: 20px; bottom: 56px; z-index: 9999;
  padding: 10px 16px; border-radius: var(--radius-btn);
  font-family: var(--font-body); font-size: 13px; font-weight: 600;
  border: 1px solid var(--border); box-shadow: 0 6px 24px rgba(0,0,0,0.4);
}
.ccc-toast.green { background: var(--green-bg); color: var(--green); }
.ccc-toast.red   { background: var(--red-bg);   color: var(--red); }

/* FUN LAYER: mount animations + confetti */
@keyframes kj-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.tab-anim { animation: kj-in 0.28s ease both; }
.row-item, .ccc-section, .prog-row, .help-section, .mem-row { animation: kj-in 0.32s ease both; }
.confetti-canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 10000; }
.crown-btn { background: none; border: none; cursor: pointer; font-size: 18px; line-height: 1; padding: 0; transition: transform 0.2s ease; }
.crown-btn:hover { transform: rotate(-12deg) scale(1.15); }
@media (prefers-reduced-motion: reduce) {
  .tab-anim, .row-item, .ccc-section, .prog-row, .help-section, .mem-row { animation: none !important; }
  .crown-btn, .crown-btn:hover { transition: none; transform: none; }
}

/* NUDGE SC */
.nudge-box { background: var(--panel-2); border: 1px solid var(--border); border-radius: var(--radius-card); padding: 12px 14px; margin-bottom: 12px; }
.nudge-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; }
.nudge-chip { font-family: var(--font-body); font-size: 12px; padding: 3px 10px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: transparent; color: var(--text-dim); cursor: pointer; }
.nudge-chip.on { background: var(--violet); border-color: var(--violet); color: #fff; }
.nudge-log { margin-top: 8px; font-size: 11px; color: var(--text-dim); font-family: var(--font-mono); max-height: 90px; overflow-y: auto; }

/* ASK BRAIN + MEMORIES */
.ask-answer { white-space: pre-wrap; font-size: 13px; line-height: 1.65; color: var(--text); background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-btn); padding: 12px 14px; margin-top: 12px; }
.ask-src { padding: 6px 0; border-bottom: 1px solid var(--border); font-size: 12px; }
.ask-src:last-child { border-bottom: none; }
.mem-row { padding: 10px 0; border-bottom: 1px solid var(--border); }
.mem-row:last-child { border-bottom: none; }
.mem-text { font-size: 13px; color: var(--heading); line-height: 1.5; white-space: pre-wrap; word-break: break-word; }
.mem-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; margin-top: 5px; font-size: 11px; color: var(--text-dim); }

/* APPROVALS: action badges + step box */
.apv-badge { font-family: var(--font-body); font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 4px; white-space: nowrap; }
.apv-badge.auto { background: var(--green-bg); color: var(--green); }
.apv-badge.needs_jim { background: var(--amber-bg); color: var(--amber); }
.apv-badge.fyi { background: var(--border); color: var(--text-dim); }
.apv-step { display: flex; gap: 8px; align-items: flex-start; margin: 8px 0; }
.apv-step-box { flex: 1; font-family: var(--font-mono); font-size: 12px; color: var(--heading); background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-btn); padding: 8px 10px; white-space: pre-wrap; word-break: break-word; }
.apv-step-box.empty { color: var(--text-dim); font-family: var(--font-body); }

/* PROGRESS TAB */
.prog-tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }
.prog-tile { background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius-card); padding: 12px 14px; }
.prog-tile-val { font-family: var(--font-body); font-weight: 700; font-size: 24px; color: var(--heading); }
.prog-tile-val.green { color: var(--green); }
.prog-tile-val.red { color: var(--red); }
.prog-tile-lbl { font-size: 11px; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.06em; }
.prog-chip { font-family: var(--font-body); font-size: 12px; padding: 4px 10px; border-radius: var(--radius-btn); border: 1px solid var(--border); background: transparent; color: var(--text-dim); cursor: pointer; }
.prog-chip.active { background: rgba(124,108,240,0.15); border-color: var(--violet); color: var(--violet); }
.prog-row { border-bottom: 1px solid var(--border); padding: 10px 0; cursor: pointer; }
.prog-row-head { display: grid; grid-template-columns: 180px 130px 1fr 48px 90px; gap: 10px; align-items: center; font-family: var(--font-body); font-size: 12px; }
.prog-name { color: var(--heading); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.prog-track { height: 8px; background: var(--border); border-radius: 4px; overflow: hidden; }
.prog-fill { height: 100%; background: var(--violet); border-radius: 4px; }
.prog-fill.green { background: var(--green); }
.prog-fill.amber { background: var(--amber); }
.prog-fill.red { background: var(--red); }
.prog-line { font-family: var(--font-body); font-size: 11px; color: var(--text-dim); margin-top: 5px; }
@media (max-width: 720px) { .prog-tiles { grid-template-columns: repeat(2, 1fr); } .prog-row-head { grid-template-columns: 1fr 1fr; } }

.lib-logs-section { margin-top: 12px; }
.lib-logs-title {
  font-size: 11px; font-weight: 700; letter-spacing: 0.06em;
  text-transform: uppercase; color: var(--text-dim); margin-bottom: 6px;
}
.lib-log-row {
  padding: 5px 0; border-bottom: 1px solid var(--border); font-size: 12px;
}
.lib-log-row:last-child { border-bottom: none; }

.lib-board-legend {
  font-size: 11px; color: var(--text-dim); margin-bottom: 12px; font-style: italic;
}
.lib-board-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px;
}
@media (max-width: 600px) { .lib-board-grid { grid-template-columns: 1fr; } }
.lib-board-card {
  background: var(--panel); border: 1px solid var(--border);
  border-radius: var(--radius-card); padding: 14px 16px; cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s;
  animation: fade-up 0.4s ease both;
}
.lib-board-card:hover {
  border-color: rgba(124,108,240,0.3);
  box-shadow: 0 0 0 1px rgba(124,108,240,0.1);
}
.lib-board-proj {
  font-family: var(--font-body); font-size: 11px; font-weight: 700;
  letter-spacing: 0.06em; text-transform: uppercase; color: var(--violet);
  margin-bottom: 5px;
}
.lib-board-title {
  font-family: var(--font-body); font-size: 13px; font-weight: 600;
  color: var(--heading); line-height: 1.4; margin-bottom: 5px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.lib-board-status {
  font-size: 12px; color: var(--text-dim); font-family: var(--font-mono);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden; line-height: 1.5;
}
.lib-board-expanded {
  margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border);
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

function Dot({ color, pulse = false, size = 6 }) {
  return (
    <span
      className={`sdot${pulse ? " pulse" : ""}`}
      style={{ width: size, height: size, background: color }}
    />
  );
}

function Panel({ label, badge, badgeClass = "", className = "", style = {}, children, refreshing, onHelp }) {
  return (
    <div className={`panel ${className}`} style={style}>
      <div className="panel-header">
        <span className="panel-label">{label}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {refreshing && <span className="spinner" />}
          {badge && <span className={`panel-badge ${badgeClass}`}>{badge}</span>}
          {onHelp && <HelpHint onClick={onHelp} />}
        </span>
      </div>
      <div className="panel-body">{children}</div>
    </div>
  );
}

function parseCardStatus(content) {
  const m = /^\s*STATUS:\s*(\S+)/mi.exec(content ?? "");
  return m ? m[1].toLowerCase() : null;
}

function ago(ts) {
  if (!ts) return "—";
  const d = (Date.now() - new Date(ts).getTime()) / 1000;
  if (d < 5) return "just now";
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
        <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 22, color: "var(--violet)", letterSpacing: "0.04em", marginBottom: 4 }}>
          👑 KJ BRAIN COCKPIT
        </div>
        <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 4, letterSpacing: "0.06em" }}>
          Gateway key required
        </div>
        {wrongKey && (
          <div style={{ marginTop: 10, color: "var(--red)", fontSize: 12 }}>
            Wrong key — try again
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
        <button type="submit" className="login-btn">Authenticate</button>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Status strip
// ---------------------------------------------------------------------------
function StatusStrip({ gwOk, waitingCount, errorCount, autoReplier }) {
  const services = [
    { name: "Gateway",  up: gwOk === true,  down: gwOk === false },
    { name: "Brain",    up: null,            down: null },
    { name: "Dispatch", up: null,            down: null },
    { name: "Sender",   up: null,            down: null },
  ];
  const dotColor = (s) => {
    if (s.up === true)   return "var(--green)";
    if (s.down === true) return "var(--red)";
    return "var(--amber)";
  };
  const arSt = autoReplier?.status ?? "red";
  const arColor = arSt === "green" ? "var(--green)" : arSt === "amber" ? "var(--amber)" : "var(--red)";
  const arClass = arSt === "green" ? "green" : arSt === "amber" ? "amber" : "red";
  const arLabel = autoReplier?.lastRunTs ? ago(autoReplier.lastRunTs) : "none";
  const arToday = autoReplier?.todayCount ?? 0;
  return (
    <div className="status-strip" data-tour="status-strip">
      {services.map((s, i) => (
        <div key={s.name} className="svc-pill">
          <Dot color={dotColor(s)} size={6} pulse={s.up === true} />
          <span className="svc-name">{s.name}</span>
          {i < services.length - 1 && <span className="strip-sep" />}
        </div>
      ))}
      <div className="strip-sep" />
      <div className="strip-stat">
        <span className="strip-label">Cost today</span>
        <span className="strip-val neutral">—</span>
      </div>
      <div className="strip-sep" />
      <div className="strip-stat">
        <span className="strip-label">Waiting</span>
        <span className={`strip-val ${waitingCount > 0 ? "amber" : "neutral"}`}>{waitingCount}</span>
      </div>
      <div className="strip-sep" />
      <div className="strip-stat">
        <span className="strip-label">Errors</span>
        <span className={`strip-val ${errorCount > 0 ? "red" : "neutral"}`}>{errorCount}</span>
      </div>
      <div className="strip-sep" />
      <div className="strip-stat">
        <Dot color={arColor} size={6} />
        <span className="strip-label">Auto-responder</span>
        <span className={`strip-val ${arClass}`} style={{ marginLeft: 2 }}>{arLabel}</span>
        {arToday > 0 && <span className="strip-val neutral" style={{ marginLeft: 4 }}>{arToday} today</span>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dashboard view
// ---------------------------------------------------------------------------
function DashboardView({ gwOk, waitingItems, waitingLoading, onRefreshWaiting, waitingErr, logs, logsLoading, call, onHelp, autoReplier }) {
  const [acting, setActing] = useState({});
  const [flash, setFlash] = useState({});
  const errorCount = logs.filter(l => l.level === "error").length;
  const topWaiting = waitingItems.slice(0, 3);
  const recentLogs = logs.slice(0, 5);

  const respond = async (title, action) => {
    setActing(a => ({ ...a, [title]: true }));
    const { status } = await call("POST", "/brain/respond", { title, action }).catch(() => ({ status: 0 }));
    setActing(a => ({ ...a, [title]: false }));
    setFlash(f => ({ ...f, [title]: { ok: status === 200, msg: status === 200 ? `${action} sent` : `HTTP ${status}` } }));
    if (status === 200) onRefreshWaiting();
  };

  const levelColor = (l) => ({ error: "var(--red)", warn: "var(--amber)", info: "var(--violet)" }[l] ?? "var(--text-dim)");

  return (
    <div>
      <StatusStrip gwOk={gwOk} waitingCount={waitingItems.length} errorCount={errorCount} autoReplier={autoReplier} />
      <div className="dash-grid">
        <div>
          <div className="dash-section-label">
            Waiting on you {waitingLoading && <span className="spinner" />}
            {onHelp && <HelpHint onClick={onHelp} />}
          </div>
          {waitingErr && <div className="error-txt">{waitingErr}</div>}
          {topWaiting.length === 0 && !waitingLoading && !waitingErr && (
            <div className="muted-txt">Nothing waiting</div>
          )}
          {topWaiting.map((item) => {
            const title = item.title ?? item.id ?? "";
            const isApprove = item.type === "approve";
            const busy = acting[title];
            const f = flash[title];
            return (
              <div key={title}>
                <div className="dash-compact-row">
                  <span className="dash-compact-title" title={title}>{title}</span>
                  {isApprove ? (
                    <>
                      <button className="btn-sm btn-green" disabled={busy}
                        onClick={() => respond(title, "approve")}>
                        {busy ? "…" : "✓"}
                      </button>
                      <button className="btn-sm btn-deny" disabled={busy}
                        onClick={() => respond(title, "deny")}>
                        {busy ? "…" : "✗"}
                      </button>
                    </>
                  ) : (
                    <button className="btn-sm btn-primary" disabled={busy}
                      onClick={() => respond(title, "approve")}>
                      {busy ? "…" : "→"}
                    </button>
                  )}
                </div>
                {f && (
                  <div style={{ fontSize: 11, color: f.ok ? "var(--green)" : "var(--red)", paddingLeft: 2, marginTop: 2 }}>
                    {f.ok ? "✓ " : "✗ "}{f.msg}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div>
          <div className="dash-section-label">
            Recent activity {logsLoading && <span className="spinner" />}
          </div>
          {recentLogs.length === 0 && !logsLoading && (
            <div className="muted-txt">No activity</div>
          )}
          {recentLogs.map((l, i) => (
            <div className="dash-log-row" key={l.id ?? i}>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
                {l.level && (
                  <span style={{ fontSize: 10, color: levelColor(l.level), fontWeight: 600 }}>
                    {l.level.toUpperCase()}
                  </span>
                )}
                {l.project && <span className="tag">{l.project}</span>}
                <span style={{ fontSize: 11, color: "var(--text-dim)", marginLeft: "auto" }}>
                  {ago(l.timestamp ?? l.created_at)}
                </span>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--font-mono)", lineHeight: 1.4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {l.content ?? l.summary ?? ""}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Approval card — shared component
// ---------------------------------------------------------------------------
function ApvCard({ item, call, onRefresh, isFyiCard = false }) {
  const [expanded, setExpanded] = useState(false);
  const [msgText, setMsgText] = useState("");
  const [acting, setActing] = useState(false);
  const [sending, setSending] = useState(false);
  const [flash, setFlash] = useState(null);
  const [sendFlash, setSendFlash] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);
  const showToast = (msg, ok = true) => {
    setToast({ msg, ok });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  };

  const id = item.id ?? item.title ?? "";
  const title = item.title ?? id;
  const actionType = apvActionType(item);
  const step = (item.step ?? "").toString().trim();

  const respond = async (action) => {
    setActing(true);
    setFlash(null);
    const body = { title, action };
    if (msgText.trim()) body.text = msgText.trim();
    const { status } = await call("POST", "/brain/respond", body).catch(() => ({ status: 0 }));
    setActing(false);
    if (status === 200) {
      setFlash({ ok: true, msg: `${action} sent` });
      setMsgText("");
      onRefresh();
    } else {
      setFlash({ ok: false, msg: "Failed — retry" });
    }
  };

  const approveRun = async () => {
    setActing(true);
    setFlash(null);
    const { status, data } = await call("POST", "/brain/approve-run", { title }).catch(() => ({ status: 0, data: null }));
    if (status === 404) {
      // Older gateway without the route: fall back to the normal approve call.
      setActing(false);
      showToast("approve-run not available, used normal approve", true);
      await respond("approve");
      return;
    }
    setActing(false);
    if (status === 200) {
      const result = String(data?.result ?? data?.outcome ?? data?.status ?? "recorded-only");
      showToast(`Approve & run: ${result}`, !/block/i.test(result));
      if (!/block/i.test(result)) onRefresh();
    } else {
      setFlash({ ok: false, msg: `Approve & run failed (HTTP ${status})` });
    }
  };

  const copyStep = async () => {
    const ok = await copyText(step);
    showToast(ok ? "Step copied" : "Copy failed", ok);
  };

  const sendMessage = async () => {
    if (!msgText.trim() || sending) return;
    setSending(true);
    setSendFlash(null);
    const { status } = await call("POST", "/brain/respond", { title, action: "answer", text: msgText.trim() }).catch(() => ({ status: 0 }));
    setSending(false);
    if (status === 200) {
      setMsgText("");
      setSendFlash("sent");
      setTimeout(() => setSendFlash(null), 2000);
    } else {
      setSendFlash("error");
    }
  };

  const isBusy = acting || sending;

  return (
    <div className={`apv-card${isFyiCard ? " fyi" : ""}`}>
      <div className="apv-title-row">
        <span className="apv-title" title={title}>{title}</span>
        {item.summary && (
          <button className="apv-expand-btn" onClick={() => setExpanded(e => !e)}>
            {expanded ? "▲" : "▼"}
          </button>
        )}
      </div>
      {item.summary && (
        <div className={`apv-summary${expanded ? " expanded" : ""}`}>{item.summary}</div>
      )}
      <div className="apv-meta">
        {item.project && <span className="tag amber">{item.project}</span>}
        <span className="apv-age">{ago(item.created_at)}</span>
        <span className="tag dim">{item.type ?? "pending"}</span>
        <span className={`apv-badge ${actionType}`}>
          {actionType === "auto" ? "✓ auto — nothing more from you" : actionType === "fyi" ? "FYI" : "✋ needs your step"}
        </span>
      </div>
      {actionType === "needs_jim" && (
        <div className="apv-step">
          {step ? (
            <>
              <div className="apv-step-box">{step}</div>
              <button className="btn-sm btn-secondary" onClick={copyStep}>Copy</button>
            </>
          ) : (
            <div className="apv-step-box empty">Step: ask the lane SC for the exact command.</div>
          )}
        </div>
      )}
      <div className="apv-actions">
        <textarea
          className="apv-msg-input"
          placeholder="Message this lane…"
          value={msgText}
          rows={1}
          onChange={e => setMsgText(e.target.value)}
        />
        <div className="apv-btn-row">
          {sendFlash === "sent" ? (
            <span style={{ fontSize: 11, color: "var(--green)", padding: "5px 4px", whiteSpace: "nowrap" }}>Sent ✓</span>
          ) : (
            <button className="btn-sm btn-primary" disabled={isBusy || !msgText.trim()}
              onClick={sendMessage}>
              {sending ? "…" : "Send"}
            </button>
          )}
          <button className="btn-sm btn-green" disabled={isBusy}
            onClick={() => respond("approve")}>
            {acting ? "…" : "✓ Approve"}
          </button>
          {actionType === "auto" && (
            <button className="btn-sm btn-cyan" disabled={isBusy} onClick={approveRun}>
              {acting ? "…" : "▶ Approve & run"}
            </button>
          )}
          <button className="btn-sm btn-deny" disabled={isBusy}
            onClick={() => respond("deny")}>
            {acting ? "…" : "✗ Deny"}
          </button>
        </div>
      </div>
      {sendFlash === "error" && (
        <div className="apv-flash" style={{ color: "var(--red)" }}>Failed — retry</div>
      )}
      {flash && (
        <div className="apv-flash" style={{ color: flash.ok ? "var(--green)" : "var(--red)" }}>
          {flash.ok ? "✓ " : "✗ "}{flash.msg}
        </div>
      )}
      {toast && <div className={`ccc-toast ${toast.ok ? "green" : "red"}`}>{toast.msg}</div>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Approvals view — split sections
// ---------------------------------------------------------------------------
function ApprovalsView({ items, loading, onRefresh, err, call, onHelp }) {
  const [fyiOpen, setFyiOpen] = useState(false);

  const decisionItems = items.filter(it => !isFyiItem(it));
  const fyiItems      = items.filter(it =>  isFyiItem(it));

  return (
    <div className="apv-wrap" data-tour="approvals-wrap">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ fontSize: 12, color: "var(--text-dim)" }}>
            {items.length} item{items.length !== 1 ? "s" : ""} waiting
          </div>
          {onHelp && <HelpHint onClick={onHelp} />}
        </div>
        <button className="btn-sm btn-secondary" onClick={onRefresh} disabled={loading}>
          {loading ? <span className="spinner" /> : "↻ Refresh"}
        </button>
      </div>
      {err && <div className="error-txt" style={{ marginBottom: 10 }}>{err}</div>}

      {/* Section 1 — Needs decision */}
      <div data-tour="apv-section-need">
        <div className="apv-section-header">
          ⛔ Needs your decision
          <span className="apv-section-count">{decisionItems.length}</span>
        </div>
        {decisionItems.length === 0 && !loading && (
          <div className="apv-empty" style={{ padding: "14px 0" }}>Nothing here</div>
        )}
        {decisionItems.map((item, i) => (
          <ApvCard key={item.id ?? item.title ?? i} item={item} call={call} onRefresh={onRefresh} />
        ))}
      </div>

      {/* Section 2 — FYI */}
      <hr className="apv-section-divider" />
      <div>
        <div className="apv-section-header">
          👀 FYI / acknowledge
          <span className="apv-section-count">{fyiItems.length}</span>
          <button className="apv-toggle-btn" onClick={() => setFyiOpen(o => !o)}>
            {fyiOpen ? "▲ hide" : "▼ show"}
          </button>
        </div>
        {fyiOpen && (
          <>
            {fyiItems.length === 0 && (
              <div className="apv-empty" style={{ padding: "14px 0" }}>Nothing here</div>
            )}
            {fyiItems.map((item, i) => (
              <ApvCard key={item.id ?? item.title ?? i} item={item} call={call} onRefresh={onRefresh} isFyiCard />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Mail panel
// ---------------------------------------------------------------------------
function MailPanel({ call, onHelp }) {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [proj, setProj] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setErr(null);
    const resolvedProj = resolveSlugAlias(proj);
    const path = `/brain/cards?limit=30${resolvedProj ? `&project=${encodeURIComponent(resolvedProj)}` : ""}`;
    const { status, data } = await call("GET", path).catch(() => ({ status: 0, data: null }));
    setLoading(false);
    if (status === 200) setCards(Array.isArray(data) ? data : (data?.cards ?? []));
    else setErr(`HTTP ${status}`);
  }, [call, proj]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { const id = setInterval(load, 30000); return () => clearInterval(id); }, [load]);

  return (
    <div className="full-tab-panel" data-tour="mail-panel">
      <Panel label="Mail · Brain Cards" badge="30s" badgeClass="amber"
        style={{ flex: 1, minHeight: 0 }} refreshing={loading} onHelp={onHelp}>
        <NudgePanel call={call} />
        <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
          <input className="compose-input" style={{ flex: 1 }}
            placeholder="Filter project…" value={proj} onChange={e => setProj(e.target.value)} />
          <button className="btn-sm btn-secondary" onClick={load}>↻</button>
        </div>
        {err && <div className="error-txt">{err}</div>}
        {cards.map((c, i) => (
          <div className="row-item" key={c.id ?? i}>
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
              {c.project && <span className="tag">{c.project}</span>}
              {c.status && <span className={`tag ${c.status === "open" ? "amber" : "green"}`}>{c.status}</span>}
              <span style={{ fontSize: 11, color: "var(--text-dim)", marginLeft: "auto" }}>{ago(c.created_at)}</span>
            </div>
            <div style={{ fontWeight: 600, fontSize: 13, color: "var(--heading)", lineHeight: 1.4 }}>{c.title}</div>
            {c.content && (
              <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 3, fontFamily: "var(--font-mono)", maxHeight: 42, overflow: "hidden" }}>
                {c.content}
              </div>
            )}
          </div>
        ))}
        {!loading && !err && cards.length === 0 && (
          <div className="muted-txt">No cards</div>
        )}
        <AutoRepliesPanel call={call} />
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Auto-Replies panel (embedded inside Mail tab)
// ---------------------------------------------------------------------------
function AutoRepliesPanel({ call }) {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const load = useCallback(async () => {
    setLoading(true); setErr(null);
    const { status, data } = await call("GET", "/brain/cards?limit=200").catch(() => ({ status: 0, data: null }));
    setLoading(false);
    if (status !== 200) { setErr(`HTTP ${status}`); return; }
    const all = Array.isArray(data) ? data : (data?.cards ?? []);
    const replied = all.filter(c => {
      const title = (c.title ?? "").toUpperCase();
      return title.startsWith("HANDOFF") && (c.content ?? "").includes("REPLY from SC-");
    });
    replied.sort((a, b) => new Date(b.updated_at ?? b.saved_at ?? 0) - new Date(a.updated_at ?? a.saved_at ?? 0));
    setCards(replied);
  }, [call]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { const id = setInterval(load, 30000); return () => clearInterval(id); }, [load]);

  const display = cards.slice(0, 30);

  const extractLane = (card) => {
    const m = (card.content ?? "").match(/REPLY from SC-([^\s\n:,]+)/i);
    return m ? `SC-${m[1]}` : (card.project ?? "SC");
  };

  const extractSubject = (title) => {
    const m = title.match(/(?:->|→)\s*(.+)/);
    return m ? m[1].trim() : title.replace(/^HANDOFF\s*/i, "").trim();
  };

  const extractReply = (content) => {
    const idx = content.indexOf("REPLY from SC-");
    return idx === -1 ? content : content.slice(idx);
  };

  return (
    <div style={{ marginTop: 20, borderTop: "1px solid var(--border)", paddingTop: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <span style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, color: "var(--heading)" }}>
          🤖 Auto-Replies
        </span>
        {loading && <span className="spinner" />}
        <button className="btn-sm btn-secondary" style={{ marginLeft: "auto", fontSize: 11 }} onClick={load}>↻</button>
      </div>
      <div style={{ fontSize: 11, color: "var(--text-dim)", marginBottom: 10, lineHeight: 1.5 }}>
        SCs answer their own mail every 5 min — reply-only, never acts.
      </div>
      {err && <div className="error-txt">{err}</div>}
      {!loading && !err && display.length === 0 && (
        <div className="muted-txt">No auto-replies yet</div>
      )}
      {display.map((card, i) => {
        const cardId = card.id ?? card.title ?? i;
        const isExp = expanded === cardId;
        const lane = extractLane(card);
        const subject = extractSubject(card.title ?? "");
        const ts = card.updated_at ?? card.saved_at;
        return (
          <div key={cardId}
            style={{ padding: "8px 0", borderBottom: "1px solid var(--border)", cursor: "pointer" }}
            onClick={() => setExpanded(e => e === cardId ? null : cardId)}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap", minWidth: 0 }}>
              <span className="tag">{lane}</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={subject}>
                {subject}
              </span>
              <span className="tag green">✓ replied</span>
              <span style={{ fontSize: 11, color: "var(--text-dim)", flexShrink: 0, whiteSpace: "nowrap" }}>
                replied {ago(ts)}
              </span>
            </div>
            {isExp && (
              <div style={{ marginTop: 8, padding: "10px 12px", background: "var(--panel-2)", borderRadius: "var(--radius-btn)", border: "1px solid var(--border)" }}
                onClick={e => e.stopPropagation()}>
                <pre style={{ fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--font-mono)", whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.6, margin: 0, maxHeight: 320, overflowY: "auto" }}>
                  {extractReply(card.content ?? "")}
                </pre>
              </div>
            )}
          </div>
        );
      })}
      {cards.length > 30 && (
        <div style={{ fontSize: 11, color: "var(--text-dim)", paddingTop: 8 }}>
          showing 30 of {cards.length}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Activity panel
// ---------------------------------------------------------------------------
function ActivityPanel({ logs, loading, onRefresh, err, onHelp }) {
  const levelColor = (l) => ({ error: "var(--red)", warn: "var(--amber)", info: "var(--violet)" }[l] ?? "var(--text-dim)");
  return (
    <div className="full-tab-panel" data-tour="activity-panel">
      <Panel label="Activity · Brain Logs" badge="30s" badgeClass="amber"
        style={{ flex: 1, minHeight: 0 }} refreshing={loading} onHelp={onHelp}>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 10 }}>
          <button className="btn-sm btn-secondary" onClick={onRefresh}>↻ Refresh</button>
        </div>
        {err && <div className="error-txt">{err}</div>}
        {logs.map((l, i) => (
          <div className="row-item" key={l.id ?? i}>
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
              {l.level && (
                <span style={{ fontSize: 10, color: levelColor(l.level), fontWeight: 600 }}>
                  {l.level.toUpperCase()}
                </span>
              )}
              {l.project && <span className="tag">{l.project}</span>}
              {l.source && <span style={{ fontSize: 11, color: "var(--text-dim)" }}>{l.source}</span>}
              <span style={{ fontSize: 11, color: "var(--text-dim)", marginLeft: "auto" }}>{ago(l.timestamp ?? l.created_at)}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--font-mono)", lineHeight: 1.4, whiteSpace: "pre-wrap", maxHeight: 38, overflow: "hidden" }}>
              {l.content ?? l.summary ?? ""}
            </div>
          </div>
        ))}
        {!loading && !err && logs.length === 0 && (
          <div className="muted-txt">No logs</div>
        )}
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Vault panel — full browser
// ---------------------------------------------------------------------------
function VaultPanel({ call, onHelp }) {
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [projectsErr, setProjectsErr] = useState(null);
  const [summary, setSummary] = useState({});

  const [selectedProject, setSelectedProject] = useState("");
  const [projectFilter, setProjectFilter] = useState("");
  const [secrets, setSecrets] = useState({});
  const [secretsLoading, setSecretsLoading] = useState(false);
  const [secretsErr, setSecretsErr] = useState(null);
  const [keyFilter, setKeyFilter] = useState("");

  const [revealed, setRevealed] = useState({});
  const [revealing, setRevealing] = useState({});
  const [revealErr, setRevealErr] = useState({});

  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ project: "", service: "", key: "", value: "" });
  const [addState, setAddState] = useState(null);

  useEffect(() => {
    setProjectsLoading(true);
    setProjectsErr(null);
    call("GET", "/brain/vault")
      .then(({ status, data }) => {
        setProjectsLoading(false);
        if (status === 200 && data) {
          setProjects(data.projects ?? []);
          setSummary(data.summary ?? {});
        } else {
          setProjectsErr(`HTTP ${status}`);
        }
      })
      .catch(() => { setProjectsLoading(false); setProjectsErr("Network error"); });
  }, [call]);

  useEffect(() => {
    if (!selectedProject) return;
    setSecretsLoading(true);
    setSecretsErr(null);
    setSecrets({});
    setKeyFilter("");
    setRevealed({});
    call("GET", `/brain/vault/${encodeURIComponent(selectedProject)}`)
      .then(({ status, data }) => {
        setSecretsLoading(false);
        if (status === 200 && data) {
          setSecrets(data.secrets ?? {});
        } else {
          setSecretsErr(`HTTP ${status}`);
        }
      })
      .catch(() => { setSecretsLoading(false); setSecretsErr("Network error"); });
  }, [call, selectedProject]);

  const revealKey = async (key) => {
    setRevealing(r => ({ ...r, [key]: true }));
    setRevealErr(e => ({ ...e, [key]: null }));
    const { status, data } = await call(
      "GET",
      `/brain/vault/${encodeURIComponent(selectedProject)}/${encodeURIComponent(key)}/reveal`
    ).catch(() => ({ status: 0, data: null }));
    setRevealing(r => ({ ...r, [key]: false }));
    if (status === 200 && data?.value !== undefined) {
      setRevealed(r => ({ ...r, [key]: { value: data.value, visible: true } }));
    } else {
      setRevealErr(e => ({ ...e, [key]: `HTTP ${status}` }));
    }
  };

  const hideKey = (key) => setRevealed(r => ({ ...r, [key]: { ...r[key], visible: false } }));
  const copyKey = (val) => navigator.clipboard?.writeText(val).catch(() => {});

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

  const filteredProjects = projects
    .filter(p => slugMatchesQuery(p, p, projectFilter))
    .sort((a, b) => a.localeCompare(b));

  const secretKeys = Object.keys(secrets).filter(k =>
    !keyFilter || k.toLowerCase().includes(keyFilter.toLowerCase())
  );

  return (
    <div className="full-tab-panel" style={{ gap: 14 }} data-tour="vault-panel">
      {/* Project selector */}
      <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: "var(--radius-card)", padding: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontWeight: 600, fontSize: 13, color: "var(--heading)", display: "flex", alignItems: "center", gap: 8 }}>
            Vault — Project Browser
            {onHelp && <HelpHint onClick={onHelp} />}
          </span>
          {projectsLoading && <span className="spinner" />}
        </div>
        {projectsErr && <div className="error-txt" style={{ marginBottom: 8 }}>{projectsErr}</div>}
        <input
          className="compose-input"
          style={{ marginBottom: 10 }}
          placeholder="Search projects…"
          value={projectFilter}
          onChange={e => setProjectFilter(e.target.value)}
        />
        {!projectsLoading && !projectsErr && projects.length === 0 && (
          <div className="muted-txt">No projects found</div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 6, maxHeight: 220, overflowY: "auto" }}>
          {filteredProjects.map(p => {
            const count = summary[p]?.key_count ?? "?";
            const isSelected = selectedProject === p;
            return (
              <button
                key={p}
                onClick={() => setSelectedProject(p)}
                style={{
                  background: isSelected ? "rgba(124,108,240,0.15)" : "var(--panel-2)",
                  border: `1px solid ${isSelected ? "var(--violet)" : "var(--border)"}`,
                  borderRadius: "var(--radius-btn)",
                  color: isSelected ? "var(--violet)" : "var(--text)",
                  padding: "7px 10px",
                  textAlign: "left",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  fontSize: 12,
                  fontWeight: isSelected ? 600 : 400,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 6,
                  transition: "all 0.15s",
                }}
              >
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p}</span>
                <span style={{ fontSize: 10, color: "var(--text-dim)", flexShrink: 0 }}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: "var(--radius-card)", padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontWeight: 600, fontSize: 13, color: "var(--heading)" }}>
              {selectedProject}
              <span style={{ marginLeft: 8, fontSize: 11, color: "var(--text-dim)" }}>{secretKeys.length} key{secretKeys.length !== 1 ? "s" : ""}</span>
            </span>
            {secretsLoading && <span className="spinner" />}
          </div>
          {secretsErr && <div className="error-txt" style={{ marginBottom: 8 }}>{secretsErr}</div>}
          <input
            className="compose-input"
            style={{ marginBottom: 10 }}
            placeholder="Filter keys…"
            value={keyFilter}
            onChange={e => setKeyFilter(e.target.value)}
          />
          {!secretsLoading && !secretsErr && secretKeys.length === 0 && (
            <div className="muted-txt">No keys found</div>
          )}
          {secretKeys.map(key => {
            const meta = secrets[key] ?? {};
            const rev = revealed[key];
            const busy = revealing[key];
            const err = revealErr[key];
            return (
              <div key={key} className="vault-row" style={{ flexDirection: "column", gap: 5 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: 8 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span className="vault-key-name">{key}</span>
                    {meta.service && (
                      <span style={{ marginLeft: 8, fontSize: 11, color: "var(--text-dim)" }}>{meta.service}</span>
                    )}
                  </div>
                  <span className="vault-masked" style={{ flex: "none", maxWidth: 160 }}>{meta.masked_value ?? "••••••"}</span>
                  {!rev?.visible && (
                    <button className="btn-sm btn-secondary" onClick={() => revealKey(key)} disabled={busy}>
                      {busy ? <span className="spinner" /> : "Reveal"}
                    </button>
                  )}
                </div>
                {rev?.visible && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", flexWrap: "wrap" }}>
                    <span className="vault-secret">{rev.value}</span>
                    <button className="btn-sm btn-green" style={{ flexShrink: 0 }} onClick={() => copyKey(rev.value)}>Copy</button>
                    <button className="btn-sm btn-secondary" style={{ flexShrink: 0 }} onClick={() => hideKey(key)}>Hide</button>
                  </div>
                )}
                {err && <div className="error-txt" style={{ fontSize: 11 }}>{err}</div>}
              </div>
            );
          })}
        </div>
      )}

      <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: "var(--radius-card)", padding: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: showAdd ? 12 : 0 }}>
          <span style={{ fontWeight: 600, fontSize: 13, color: "var(--heading)" }}>Add to Vault</span>
          <button className="btn-sm btn-secondary" onClick={() => { setShowAdd(s => !s); setAddState(null); }}>
            {showAdd ? "Cancel" : "+ Add"}
          </button>
        </div>
        {showAdd && (
          <form onSubmit={addVault} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {["project", "service", "key"].map(f => (
              <input key={f} className="compose-input" placeholder={f} value={addForm[f]}
                onChange={e => setAddForm(a => ({ ...a, [f]: e.target.value }))} />
            ))}
            <input className="compose-input" type="password" placeholder="value"
              value={addForm.value} onChange={e => setAddForm(a => ({ ...a, value: e.target.value }))} />
            <button type="submit" className="btn-sm btn-primary" disabled={addState === "loading"}>
              {addState === "loading" ? "Saving…" : "Save to Vault"}
            </button>
            {addState && addState !== "loading" && (
              <div style={{ fontSize: 12, color: addState.ok ? "var(--green)" : "var(--red)" }}>
                {addState.ok ? "✓ " : "✗ "}{addState.msg}
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Products view
// ---------------------------------------------------------------------------
function ProductsView({ onHelp }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const renderGroup = (name, tiles, isSvc = false) => {
    const filtered = q
      ? tiles.filter(([label, url]) => label.toLowerCase().includes(q) || url.toLowerCase().includes(q))
      : tiles;
    if (filtered.length === 0) return null;
    return (
      <div key={name}>
        <div className="prod-group-header">{name}</div>
        <div className="prod-tiles">
          {filtered.map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer"
              className={`prod-tile${isSvc ? " svc" : ""}`} title={url}>
              {label}
            </a>
          ))}
        </div>
      </div>
    );
  };

  const svcTiles = SERVICES.map(name => [name, `https://${name}.onrender.com`]);

  return (
    <div className="prod-wrap" data-tour="products-panel">
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <input
          className="prod-search"
          style={{ flex: 1, margin: 0 }}
          placeholder="Search products, services, or URLs…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        {onHelp && <HelpHint onClick={onHelp} />}
      </div>
      {Object.entries(PRODUCT_REGISTRY).map(([name, tiles]) => renderGroup(name, tiles, false))}
      {renderGroup("Render Services (APIs & Backends)", svcTiles, true)}
      {q && Object.values(PRODUCT_REGISTRY).every(t => t.filter(([l, u]) => l.toLowerCase().includes(q) || u.toLowerCase().includes(q)).length === 0) &&
        svcTiles.filter(([l, u]) => l.toLowerCase().includes(q) || u.toLowerCase().includes(q)).length === 0 && (
        <div className="muted-txt" style={{ padding: "16px 0", textAlign: "center" }}>No results for "{query}"</div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Quick commands panel
// ---------------------------------------------------------------------------
function QuickCommandsPanel({ call, onHelp }) {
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
    <div className="full-tab-panel" data-tour="commands-panel">
      <Panel label="Quick Commands" badge="CMDS" badgeClass="amber"
        style={{ flex: 1, minHeight: 0 }} onHelp={onHelp}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {QUICK_COMMANDS.map((cmd) => (
            <div key={cmd.label}>
              <button
                className="btn-sm btn-secondary"
                style={{ width: "100%", textAlign: "left" }}
                disabled={sending[cmd.label]}
                onClick={() => send(cmd)}
              >
                {sending[cmd.label] ? "…" : cmd.label}
              </button>
              {flash[cmd.label] && (
                <div style={{ fontSize: 11, color: flash[cmd.label].ok ? "var(--green)" : "var(--red)", marginTop: 4, paddingLeft: 2 }}>
                  {flash[cmd.label].ok ? "✓ " : "✗ "}{flash[cmd.label].msg}
                </div>
              )}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

// ---------------------------------------------------------------------------
// HelpHint — small ? button for per-tab help navigation
// ---------------------------------------------------------------------------
function HelpHint({ onClick }) {
  return (
    <button
      className="help-hint-btn"
      onClick={onClick}
      title="Help for this tab"
      aria-label="Help for this tab"
    >
      ?
    </button>
  );
}

// ---------------------------------------------------------------------------
// Tour tooltip position calculator
// ---------------------------------------------------------------------------
function computeTooltipPos(rect) {
  const W = 300;
  const GAP = 14;
  const vw = typeof window !== "undefined" ? window.innerWidth : 1024;
  const vh = typeof window !== "undefined" ? window.innerHeight : 768;
  const eff = Math.min(W, vw - 32);

  if (!rect) {
    return {
      position: "fixed",
      left: Math.max(16, (vw - eff) / 2),
      top: "50%",
      transform: "translateY(-50%)",
      width: eff,
    };
  }

  let top = rect.bottom + GAP;
  let left = rect.left + rect.width / 2 - eff / 2;
  left = Math.max(16, Math.min(left, vw - eff - 16));

  const approxH = 170;
  if (top + approxH > vh - 16) {
    const above = rect.top - approxH - GAP;
    top = above >= 16 ? above : Math.max(16, vh / 2 - approxH / 2);
  }

  return { position: "fixed", top, left, width: eff };
}

// ---------------------------------------------------------------------------
// Tour overlay component
// ---------------------------------------------------------------------------
function TourOverlay({ step, steps, onNext, onBack, onSkip, onTabChange }) {
  const [rect, setRect] = useState(null);
  const stepData = steps[step];
  const total = steps.length;
  const isLast = step === total - 1;

  useEffect(() => {
    if (stepData.tab) onTabChange(stepData.tab);

    const id = setTimeout(() => {
      if (!stepData.selector) { setRect(null); return; }
      const el = document.querySelector(stepData.selector);
      if (el) {
        try { el.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch {}
        setRect(el.getBoundingClientRect());
      } else {
        setRect(null);
      }
    }, 200);

    return () => clearTimeout(id);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onResize = () => {
      if (!stepData.selector) return;
      const el = document.querySelector(stepData.selector);
      if (el) setRect(el.getBoundingClientRect());
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  const tooltipStyle = computeTooltipPos(rect);

  return (
    <>
      {/* Full-screen click blocker */}
      <div
        style={{ position: "fixed", inset: 0, zIndex: 10000 }}
        onClick={e => e.stopPropagation()}
      />

      {/* Spotlight highlight box */}
      {rect ? (
        <div
          style={{
            position: "fixed",
            left: rect.left - 5,
            top: rect.top - 5,
            width: rect.width + 10,
            height: rect.height + 10,
            boxShadow: "0 0 0 9999px rgba(13,17,23,0.82)",
            borderRadius: 10,
            zIndex: 10001,
            pointerEvents: "none",
            outline: "2px solid var(--violet)",
            outlineOffset: 1,
            transition: "left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease",
          }}
        />
      ) : (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10001,
            background: "rgba(13,17,23,0.82)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Tooltip card */}
      <div className="tour-tooltip" style={{ ...tooltipStyle, zIndex: 10002 }}>
        <div className="tour-tooltip-title">{stepData.title}</div>
        <div className="tour-tooltip-body">{stepData.body}</div>
        <div className="tour-tooltip-footer">
          <span className="tour-progress">{step + 1} / {total}</span>
          <div className="tour-btn-row">
            {step > 0 && (
              <button className="tour-btn tour-btn-secondary" onClick={onBack}>Back</button>
            )}
            <button className="tour-btn tour-btn-secondary" onClick={onSkip}>Skip</button>
            {isLast ? (
              <button className="tour-btn tour-btn-primary" onClick={onSkip}>Done</button>
            ) : (
              <button className="tour-btn tour-btn-primary" onClick={onNext}>Next →</button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Library tab helpers
// ---------------------------------------------------------------------------
const TYPE_OPTIONS = ["All", "Sessions", "Standups", "Build states", "Handoffs", "Reports", "Vault", "Other"];

function inferCardType(title) {
  const t = (title ?? "").toUpperCase();
  if (t.startsWith("SESSION")) return "Sessions";
  if (t.startsWith("STANDUP")) return "Standups";
  if (t.includes("BUILD_STATE") || t.includes("BUILD STATE")) return "Build states";
  if (t.startsWith("HANDOFF")) return "Handoffs";
  if (t.startsWith("REPORT")) return "Reports";
  if (t.includes("VAULT KEY") || t.startsWith("VAULT")) return "Vault";
  return "Other";
}

function extractStatusLine(content) {
  if (!content) return "";
  const lines = content.split("\n").map(l => l.trim()).filter(Boolean);
  for (const line of lines) {
    if (/^(STATUS|NEXT|WORKING ON|DONE|IN PROGRESS|TASK)/i.test(line)) return line;
  }
  return lines[0] ?? "";
}

// ---------------------------------------------------------------------------
// Card Lookup tab — search + detail view over Brain cards
// ---------------------------------------------------------------------------
function CardLookupTab({ call, onHelp }) {
  const [cards, setCards] = useState([]);
  const [extra, setExtra] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState("All");

  const [detail, setDetail] = useState(null); // { card, full, loading, err }

  const [showToast, toastNode] = useTimedToast(2500);

  const fetchList = useCallback(async () => {
    setLoading(true); setErr(null);
    const { status, data } = await call("GET", "/brain/cards?limit=50").catch(() => ({ status: 0, data: null }));
    setLoading(false);
    if (status === 200) setCards(Array.isArray(data) ? data : (data?.cards ?? []));
    else setErr(`HTTP ${status}`);
  }, [call]);

  useEffect(() => { fetchList(); }, [fetchList]);

  // debounce typed query ~300ms
  useEffect(() => {
    const id = setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => clearTimeout(id);
  }, [query]);

  // server-side title search supplements the initial 50-card window
  useEffect(() => {
    let alive = true;
    if (!debouncedQuery) { setExtra([]); return; }
    (async () => {
      const { status, data } = await call("GET", `/brain/cards?title=${encodeURIComponent(debouncedQuery)}`).catch(() => ({ status: 0, data: null }));
      if (!alive || status !== 200) return;
      setExtra(Array.isArray(data) ? data : (data?.cards ?? []));
    })();
    return () => { alive = false; };
  }, [call, debouncedQuery]);

  const pool = useMemo(() => {
    const byKey = new Map();
    for (const c of [...cards, ...extra]) {
      const key = c.id ?? c.title;
      if (key != null && !byKey.has(key)) byKey.set(key, c);
    }
    return [...byKey.values()].sort((a, b) =>
      new Date(b.updated_at ?? b.created_at ?? b.saved_at ?? 0) - new Date(a.updated_at ?? a.created_at ?? a.saved_at ?? 0)
    );
  }, [cards, extra]);

  // Same alphabetically-sorted-slug-list pattern used by the other pickers in this file.
  const projectOptions = useMemo(() => {
    const set = new Set();
    for (const c of pool) if (c.project) set.add(c.project);
    return [...set].sort((a, b) => a.localeCompare(b));
  }, [pool]);

  const resolvedProjectFilter = projectFilter === "All" ? "All" : resolveSlugAlias(projectFilter);

  const filtered = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    return pool.filter(c => {
      if (resolvedProjectFilter !== "All" && (c.project ?? "") !== resolvedProjectFilter) return false;
      if (q) {
        const hay = `${c.title ?? ""} ${c.project ?? ""} ${c.content ?? ""}`.toLowerCase();
        const aliasHit = c.project && slugMatchesQuery(c.project, c.project, q);
        if (!hay.includes(q) && !aliasHit) return false;
      }
      return true;
    });
  }, [pool, resolvedProjectFilter, debouncedQuery]);

  const openDetail = async (card) => {
    setDetail({ card, full: null, loading: true, err: null });
    const id = card.id;
    let res = id != null
      ? await call("GET", `/brain/cards/${encodeURIComponent(id)}`).catch(() => ({ status: 0, data: null }))
      : { status: 0, data: null };
    if (res.status !== 200 || !res.data) {
      res = await call("GET", `/brain/cards?title=${encodeURIComponent(card.title ?? "")}`).catch(() => ({ status: 0, data: null }));
    }
    let full = null;
    if (res.status === 200 && res.data) {
      const arr = Array.isArray(res.data) ? res.data : (res.data?.cards ?? [res.data]);
      full = arr.find(c => (card.id != null && c.id === card.id) || c.title === card.title) ?? arr[0] ?? null;
    }
    setDetail(d => (d && d.card === card) ? { card, full, loading: false, err: full ? null : "Could not load full card" } : d);
  };

  const closeDetail = () => setDetail(null);

  const copyBody = async (text) => {
    const ok = await copyText(text ?? "");
    showToast(ok ? "Card body copied" : "Copy failed — clipboard blocked", ok);
  };

  const statusClass = (s) => (s === "answered" || s === "complete" ? "green" : s === "blocked" ? "red" : "amber");

  return (
    <div className="full-tab-panel" data-tour="cardlookup-panel">
      <Panel label="Card Lookup" badge={`${filtered.length}/${pool.length}`} badgeClass="violet"
        style={{ flex: 1, minHeight: 0 }} refreshing={loading} onHelp={onHelp}>
        <div className="lib-controls">
          <input
            className="lib-search"
            placeholder="Search title, project, content…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <select className="lib-select" value={projectFilter} onChange={e => setProjectFilter(e.target.value)}>
            <option value="All">All projects</option>
            {projectOptions.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <button className="btn-sm btn-secondary" onClick={fetchList} disabled={loading}>
            {loading ? <span className="spinner" /> : "↻ Refresh"}
          </button>
        </div>

        {err && <div className="error-txt" style={{ marginBottom: 10 }}>{err}</div>}
        <div className="lib-count-row">
          {loading && pool.length === 0 ? "Loading…" : `Showing ${filtered.length} of ${pool.length} card${pool.length !== 1 ? "s" : ""}`}
        </div>

        {!loading && !err && filtered.length === 0 && (
          <div className="muted-txt" style={{ padding: "20px 0", textAlign: "center" }}>No cards found</div>
        )}

        {!detail && filtered.map((c, i) => {
          const status = parseCardStatus(c.content);
          const ts = c.updated_at ?? c.created_at ?? c.saved_at;
          return (
            <div className="lib-card-row" key={c.id ?? c.title ?? i} onClick={() => openDetail(c)}>
              <div className="lib-card-title">{c.title}</div>
              <div className="lib-card-meta">
                {c.project && <span className="tag">{c.project}</span>}
                {status && <span className={`tag ${statusClass(status)}`}>{status}</span>}
                <span style={{ fontSize: 11, color: "var(--text-dim)", marginLeft: "auto" }}>{ago(ts)}</span>
              </div>
              {c.content && <div className="lib-card-preview">{c.content}</div>}
            </div>
          );
        })}

        {detail && (() => {
          const shown = detail.full ?? detail.card;
          const status = parseCardStatus(shown.content);
          return (
            <div className="lib-card-expanded">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: "var(--heading)", flex: 1, minWidth: 0 }}>
                  {shown.title}
                </span>
                {detail.loading && <span className="spinner" />}
                <button className="btn-sm btn-secondary" onClick={closeDetail}>← Back</button>
              </div>
              <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
                {shown.project && <span className="tag">{shown.project}</span>}
                {status && <span className={`tag ${statusClass(status)}`}>{status}</span>}
                <span style={{ fontSize: 11, color: "var(--text-dim)" }}>
                  {ago(shown.updated_at ?? shown.created_at ?? shown.saved_at)}
                </span>
              </div>
              {detail.err && <div className="error-txt" style={{ marginBottom: 8 }}>{detail.err}</div>}
              <pre className="lib-card-full-content">{shown.content ?? ""}</pre>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <button className="btn-sm btn-primary" onClick={() => copyBody(shown.content)}>Copy card body</button>
                <button className="btn-sm btn-secondary" onClick={closeDetail}>Close</button>
              </div>
            </div>
          );
        })()}
      </Panel>
      {toastNode}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Library tab
// ---------------------------------------------------------------------------
function LibraryTab({ call }) {
  const [mode, setMode] = useState("cards");

  const [cards, setCards] = useState([]);
  const [cardsLoading, setCardsLoading] = useState(false);
  const [cardsErr, setCardsErr] = useState(null);

  const [logs, setLogs] = useState([]);

  const [search, setSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);

  const fetchLogs = useCallback(async () => {
    const { status, data } = await call("GET", "/brain/logs?limit=200").catch(() => ({ status: 0, data: null }));
    if (status === 200) setLogs(Array.isArray(data) ? data : (data?.logs ?? []));
  }, [call]);

  const fetchCards = useCallback(async () => {
    setCardsLoading(true); setCardsErr(null);
    const { status, data } = await call("GET", "/brain/cards?limit=200").catch(() => ({ status: 0, data: null }));
    setCardsLoading(false);
    if (status === 200) {
      const arr = Array.isArray(data) ? data : (data?.cards ?? []);
      arr.sort((a, b) => new Date(b.updated_at ?? b.saved_at ?? 0) - new Date(a.updated_at ?? a.saved_at ?? 0));
      setCards(arr);
    } else {
      const detail = data?.detail;
      const msg = detail ? `: ${Array.isArray(detail) ? detail.map(d => d.msg).join(", ") : detail}` : "";
      setCardsErr(`HTTP ${status}${msg}`);
    }
  }, [call]);

  useEffect(() => {
    fetchCards();
    fetchLogs();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleRefresh = () => {
    setExpanded(null);
    fetchCards();
    fetchLogs();
  };

  const projectOptions = useMemo(() => {
    const counts = {};
    for (const c of cards) {
      const p = c.project ?? "—";
      counts[p] = (counts[p] ?? 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => a[0].localeCompare(b[0]));
  }, [cards]);

  const filteredCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cards.filter(c => {
      if (projectFilter !== "All" && (c.project ?? "—") !== projectFilter) return false;
      if (typeFilter !== "All" && inferCardType(c.title) !== typeFilter) return false;
      if (q) {
        const hay = `${c.title ?? ""} ${c.project ?? ""} ${c.content ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [cards, projectFilter, typeFilter, search]);

  const displayCards = filteredCards.slice(0, 150);

  const boardData = useMemo(() => {
    const isSession = c => {
      const t = (c.title ?? "").toUpperCase();
      return t.startsWith("SESSION") || t.startsWith("STANDUP") || t.includes("BUILD_STATE") || t.includes("BUILD STATE");
    };
    const byProject = {};
    for (const c of cards.filter(isSession)) {
      const p = c.project ?? "—";
      if (!byProject[p] || new Date(c.updated_at ?? c.saved_at ?? 0) > new Date(byProject[p].updated_at ?? byProject[p].saved_at ?? 0)) {
        byProject[p] = c;
      }
    }
    return Object.values(byProject).sort((a, b) =>
      new Date(b.updated_at ?? b.saved_at ?? 0) - new Date(a.updated_at ?? a.saved_at ?? 0)
    );
  }, [cards]);

  const toggleExpand = (id) => setExpanded(e => e === id ? null : id);

  const projectLogs = (project) => logs.filter(l => l.project === project).slice(0, 8);

  return (
    <div className="lib-wrap">
      <div className="lib-mode-toggle">
        <button className={`lib-mode-btn${mode === "cards" ? " active" : ""}`} onClick={() => setMode("cards")}>
          🔎 All cards
        </button>
        <button className={`lib-mode-btn${mode === "board" ? " active" : ""}`} onClick={() => setMode("board")}>
          📋 Sessions board
        </button>
        <button className="btn-sm btn-secondary" style={{ marginLeft: "auto" }} onClick={handleRefresh} disabled={cardsLoading}>
          {cardsLoading ? <span className="spinner" /> : "↻ Refresh"}
        </button>
      </div>

      {cardsErr && <div className="error-txt" style={{ marginBottom: 10 }}>{cardsErr}</div>}

      {mode === "cards" && (
        <>
          <div className="lib-controls">
            <input
              className="lib-search"
              placeholder="Search title, project, content…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select className="lib-select" value={projectFilter} onChange={e => setProjectFilter(e.target.value)}>
              <option value="All">All projects ({cards.length})</option>
              {projectOptions.map(([p, count]) => (
                <option key={p} value={p}>{p} ({count})</option>
              ))}
            </select>
            <select className="lib-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              {TYPE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="lib-count-row">
            {cardsLoading
              ? "Loading…"
              : `Showing ${displayCards.length} of ${filteredCards.length} card${filteredCards.length !== 1 ? "s" : ""}${filteredCards.length > 150 ? " (capped at 150)" : ""}`
            }
          </div>

          {!cardsLoading && !cardsErr && displayCards.length === 0 && (
            <div className="muted-txt" style={{ padding: "20px 0", textAlign: "center" }}>No cards found</div>
          )}

          {displayCards.map(card => {
            const cardId = card.id ?? card.title ?? "";
            const isExpanded = expanded === cardId;
            const ts = card.updated_at ?? card.saved_at;
            return (
              <div key={cardId} className="lib-card-row" onClick={() => toggleExpand(cardId)}>
                <div className="lib-card-title" title={card.title}>{card.title ?? "(no title)"}</div>
                <div className="lib-card-meta">
                  {card.project && <span className="tag">{card.project}</span>}
                  <span className="tag dim">{inferCardType(card.title)}</span>
                  <span style={{ fontSize: 11, color: "var(--text-dim)", marginLeft: "auto" }}>{ago(ts)}</span>
                </div>
                {!isExpanded && (
                  <div className="lib-card-preview">{card.content ?? ""}</div>
                )}
                {isExpanded && (
                  <div className="lib-card-expanded" onClick={e => e.stopPropagation()}>
                    <div className="lib-card-full-content">{card.content ?? "(no content)"}</div>
                    <div className="lib-card-ts">
                      ID: {card.id ?? "—"} · Saved: {card.saved_at ? new Date(card.saved_at).toLocaleString() : "—"} · Updated: {card.updated_at ? new Date(card.updated_at).toLocaleString() : "—"}
                    </div>
                    {card.project && (
                      <div className="lib-logs-section">
                        <div className="lib-logs-title">Recent logs for {card.project}</div>
                        {projectLogs(card.project).length === 0 ? (
                          <div className="muted-txt">No logs</div>
                        ) : projectLogs(card.project).map((l, i) => (
                          <div key={l.id ?? i} className="lib-log-row">
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                              <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--text-dim)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {l.content ?? l.summary ?? ""}
                              </span>
                              <span style={{ fontSize: 10, color: "var(--text-dim)", flexShrink: 0 }}>{ago(l.logged_at ?? l.timestamp ?? l.created_at)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}

      {mode === "board" && (
        <>
          <div className="lib-board-legend">Latest session/standup per lane — your live map of what every chat is working on.</div>
          {!cardsLoading && boardData.length === 0 && (
            <div className="muted-txt" style={{ padding: "20px 0", textAlign: "center" }}>No session cards found</div>
          )}
          <div className="lib-board-grid">
            {boardData.map(card => {
              const cardId = card.id ?? card.title ?? "";
              const isExpanded = expanded === cardId;
              const ts = card.updated_at ?? card.saved_at;
              const statusLine = extractStatusLine(card.content ?? "");
              return (
                <div key={cardId} className="lib-board-card" onClick={() => toggleExpand(cardId)}>
                  <div className="lib-board-proj">{card.project ?? "—"}</div>
                  <div className="lib-board-title" title={card.title}>{card.title ?? "(no title)"}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                    <span style={{ fontSize: 11, color: "var(--text-dim)" }}>{ago(ts)}</span>
                  </div>
                  {!isExpanded && <div className="lib-board-status">{statusLine}</div>}
                  {isExpanded && (
                    <div className="lib-board-expanded" onClick={e => e.stopPropagation()}>
                      <div className="lib-card-full-content">{card.content ?? "(no content)"}</div>
                      <div className="lib-card-ts">
                        ID: {card.id ?? "—"} · {card.saved_at ? new Date(card.saved_at).toLocaleString() : "—"}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Progress tab
// ---------------------------------------------------------------------------
const PROG_STATUSES = ["on track", "at risk", "blocked"];

function progStatusClass(s) {
  if (s === "on track") return "green";
  if (s === "blocked") return "red";
  return "amber";
}

function parseProgress(c) {
  const f = (k) => cccField(c.content, k);
  const pct = parseFloat(String(f("PCT")).replace(/[^0-9.]/g, ""));
  return {
    card: c,
    id: c.id ?? c.title ?? "",
    name: (c.title ?? "").replace(/^PROGRESS\s*→\s*/, "").trim() || "(unnamed)",
    pct: Number.isFinite(pct) ? Math.max(0, Math.min(100, pct)) : 0,
    status: (f("STATUS") || "on track").toLowerCase(),
    phase: f("PHASE"),
    now: f("NOW"),
    next: f("NEXT"),
    blockedOn: f("BLOCKED_ON"),
    updated: f("UPDATED") || cccTs(c),
  };
}

function ProgressTab({ call, onCelebrate }) {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [search, setSearch] = useState("");
  const [statusSel, setStatusSel] = useState(null);
  const [sortBy, setSortBy] = useState("pct");
  const [expanded, setExpanded] = useState(null);

  const fetchCards = useCallback(async () => {
    setLoading(true); setErr(null);
    const { status, data } = await call("GET", "/brain/cards?title=PROGRESS&limit=200").catch(() => ({ status: 0, data: null }));
    setLoading(false);
    if (status === 200) {
      const arr = Array.isArray(data) ? data : (data?.cards ?? []);
      // Gateway may ignore ?title, so always filter client-side too.
      setCards(arr.filter(c => (c.title ?? "").startsWith("PROGRESS → ")));
    } else {
      const detail = data?.detail;
      const msg = detail ? `: ${Array.isArray(detail) ? detail.map(d => d.msg).join(", ") : detail}` : "";
      setErr(`HTTP ${status}${msg}`);
    }
  }, [call]);

  useEffect(() => {
    fetchCards();
    const id = setInterval(fetchCards, 60000);
    return () => clearInterval(id);
  }, [fetchCards]);

  const rows = useMemo(() => {
    const seen = new Set();
    return cards.filter(c => (seen.has(c.title) ? false : (seen.add(c.title), true))).map(parseProgress);
  }, [cards]);

  const tiles = useMemo(() => ({
    overall: rows.length ? Math.round(rows.reduce((a, r) => a + r.pct, 0) / rows.length) : 0,
    products: rows.length,
    onTrack: rows.filter(r => r.status === "on track").length,
    blocked: rows.filter(r => r.status === "blocked").length,
  }), [rows]);

  // Confetti when Overall Progress crosses 25 / 50 / 75 / 100 (remembered per browser)
  useEffect(() => {
    if (!rows.length) return;
    const cur = tiles.overall;
    let prev = null;
    try { const v = localStorage.getItem(PROG_MILESTONE_KEY); prev = v == null ? null : Number(v); } catch {}
    if (prev != null && !Number.isNaN(prev) && [25, 50, 75, 100].some(m => prev < m && cur >= m)) {
      onCelebrate?.();
    }
    try { localStorage.setItem(PROG_MILESTONE_KEY, String(cur)); } catch {}
  }, [rows.length, tiles.overall]); // eslint-disable-line react-hooks/exhaustive-deps

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const out = rows.filter(r => {
      if (statusSel && r.status !== statusSel) return false;
      if (q && !`${r.name} ${r.phase} ${r.now} ${r.next} ${r.blockedOn}`.toLowerCase().includes(q)) return false;
      return true;
    });
    out.sort(sortBy === "name" ? (a, b) => a.name.localeCompare(b.name) : (a, b) => b.pct - a.pct || a.name.localeCompare(b.name));
    return out;
  }, [rows, search, statusSel, sortBy]);

  return (
    <div>
      <div className="prog-tiles">
        <div className="prog-tile"><div className="prog-tile-val">{tiles.overall}%</div><div className="prog-tile-lbl">Overall</div></div>
        <div className="prog-tile"><div className="prog-tile-val">{tiles.products}</div><div className="prog-tile-lbl">Products</div></div>
        <div className="prog-tile"><div className="prog-tile-val green">{tiles.onTrack}</div><div className="prog-tile-lbl">On track</div></div>
        <div className="prog-tile"><div className="prog-tile-val red">{tiles.blocked}</div><div className="prog-tile-lbl">Blocked</div></div>
      </div>

      <div className="ccc-section">
        <div className="lib-mode-toggle">
          <div className="ccc-section-title" style={{ margin: 0 }}>📈 Progress</div>
          <button className="btn-sm btn-secondary" style={{ marginLeft: "auto" }} onClick={fetchCards} disabled={loading}>
            {loading ? <span className="spinner" /> : "↻ Refresh"}
          </button>
        </div>

        <div className="lib-controls">
          <input className="lib-search" placeholder="Search product, phase, now, next…" value={search} onChange={e => setSearch(e.target.value)} />
          {PROG_STATUSES.map(s => (
            <button key={s} className={`prog-chip${statusSel === s ? " active" : ""}`} onClick={() => setStatusSel(cur => cur === s ? null : s)}>{s}</button>
          ))}
          <button className="prog-chip" onClick={() => setSortBy(m => m === "pct" ? "name" : "pct")}>
            Sort: {sortBy === "pct" ? "% desc" : "name"}
          </button>
        </div>

        {err && <div className="error-txt" style={{ marginBottom: 10 }}>{err}</div>}
        <div className="lib-count-row">
          {loading && rows.length === 0 ? "Loading…" : `Showing ${visible.length} of ${rows.length} product${rows.length !== 1 ? "s" : ""} · auto-refresh 60s`}
        </div>

        {!loading && !err && rows.length === 0 && (
          <div className="muted-txt" style={{ padding: "20px 0", textAlign: "center" }}>First nightly run is 12:36 AM.</div>
        )}

        {visible.map(r => {
          const isOpen = expanded === r.id;
          const cls = progStatusClass(r.status);
          return (
            <div key={r.id} className="prog-row" onClick={() => setExpanded(e => e === r.id ? null : r.id)}>
              <div className="prog-row-head">
                <div className="prog-name" title={r.name}>{r.name}</div>
                <div style={{ color: "var(--text-dim)" }}>{r.phase || "—"}</div>
                <div className="prog-track"><div className={`prog-fill ${cls}`} style={{ width: `${r.pct}%` }} /></div>
                <div style={{ color: "var(--heading)", fontWeight: 600 }}>{Math.round(r.pct)}%</div>
                <div><span className={`tag ${cls}`}>{r.status}</span></div>
              </div>
              <div className="prog-line">
                {r.now && <>NOW: {r.now} </>}{r.next && <>· NEXT: {r.next} </>}{r.blockedOn && r.blockedOn.toLowerCase() !== "none" && <>· BLOCKED_ON: {r.blockedOn} </>}
                {r.updated && <>· Updated {ago(r.updated)}</>}
              </div>
              {isOpen && (
                <div className="lib-card-expanded" style={{ marginTop: 8 }} onClick={e => e.stopPropagation()}>
                  <div className="lib-card-title" style={{ whiteSpace: "normal" }}>{r.card.title}</div>
                  <div className="lib-card-full-content">{r.card.content ?? "(no content)"}</div>
                  <div className="lib-card-ts">ID: {r.card.id ?? "—"} · Updated: {cccTs(r.card) ? new Date(cccTs(r.card)).toLocaleString() : "—"}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CCC tab helpers — Claude-in-Chrome relay + sessions board
// ---------------------------------------------------------------------------
const CCC_TYPES = ["result", "question", "blocked"];
const CCC_STATUS_FILTERS = ["open", "answered", "all"];

function readCccHash() {
  try {
    const raw = (window.location.hash || "").replace(/^#/, "");
    const qs = raw.includes("?") ? raw.slice(raw.indexOf("?") + 1) : raw;
    const p = new URLSearchParams(qs);
    return { to: p.get("to") ?? "", from: p.get("from") ?? "" };
  } catch {
    return { to: "", from: "" };
  }
}

function isCccCard(c) {
  const t = c.title ?? "";
  return t.startsWith("SESSION") || t.startsWith("REPORT →") || (c.content ?? "").includes("FROM CCC");
}

function cccField(content, key) {
  const m = new RegExp(`^\\s*${key}:\\s*(.+)$`, "mi").exec(content ?? "");
  return m ? m[1].trim() : "";
}

function cccLane(c) {
  if (c.project) return c.project;
  const t = c.title ?? "";
  if (t.startsWith("REPORT →")) return t.slice("REPORT →".length).split(":")[0].trim() || "—";
  return "—";
}

function cccTask(c) {
  const fromCcc = cccField(c.content, "FROM CCC");
  if (fromCcc) return fromCcc;
  const t = c.title ?? "";
  if (t.startsWith("REPORT →")) {
    const after = t.split(":").slice(1).join(":").trim();
    const dash = after.lastIndexOf(" — ");
    return dash >= 0 ? after.slice(dash + 3).trim() : after;
  }
  return t;
}

function cccType(c) {
  return cccField(c.content, "TYPE") || inferCardType(c.title);
}

function cccStatus(c) {
  const s = cccField(c.content, "STATUS");
  return s ? s.split(/\s+/)[0].toLowerCase() : "open";
}

function cccStatusClass(s) {
  if (s === "answered") return "green";
  if (s === "blocked") return "red";
  return "amber";
}

function cccTs(c) {
  return c.updated_at ?? c.created_at ?? c.saved_at;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

// ---------------------------------------------------------------------------
// CCC tab
// ---------------------------------------------------------------------------
function CCCTab({ call }) {
  const init = useMemo(() => readCccHash(), []);

  // Relay form
  const [to, setTo] = useState(init.to);
  const [from, setFrom] = useState(init.from);
  const [type, setType] = useState("result");
  const [message, setMessage] = useState("");
  const [formErr, setFormErr] = useState(null);
  const [sendingRelay, setSendingRelay] = useState(false);

  // Board
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [laneFilter, setLaneFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);

  // Toast
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const showToast = useCallback((msg, ok = true) => {
    setToast({ msg, ok });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  }, []);
  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);

  const fetchCards = useCallback(async () => {
    setLoading(true); setErr(null);
    const { status, data } = await call("GET", "/brain/cards?limit=200").catch(() => ({ status: 0, data: null }));
    setLoading(false);
    if (status === 200) {
      const arr = Array.isArray(data) ? data : (data?.cards ?? []);
      setCards(arr);
    } else {
      const detail = data?.detail;
      const msg = detail ? `: ${Array.isArray(detail) ? detail.map(d => d.msg).join(", ") : detail}` : "";
      setErr(`HTTP ${status}${msg}`);
    }
  }, [call]);

  useEffect(() => {
    fetchCards();
    const id = setInterval(fetchCards, 30000);
    return () => clearInterval(id);
  }, [fetchCards]);

  const laneOptions = useMemo(() => {
    const set = new Set();
    for (const c of cards) if (c.project) set.add(c.project);
    return [...set].sort((a, b) => a.localeCompare(b));
  }, [cards]);

  const rows = useMemo(() => {
    return cards.filter(isCccCard).map(c => ({
      card: c,
      id: c.id ?? c.title ?? "",
      lane: cccLane(c),
      task: cccTask(c),
      type: cccType(c),
      status: cccStatus(c),
      ts: cccTs(c),
    })).sort((a, b) => new Date(b.ts ?? 0) - new Date(a.ts ?? 0));
  }, [cards]);

  const boardLanes = useMemo(() => [...new Set(rows.map(r => r.lane))].sort((a, b) => a.localeCompare(b)), [rows]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter(r => {
      if (laneFilter !== "All" && r.lane !== laneFilter) return false;
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (q) {
        const hay = `${r.card.title ?? ""} ${r.lane} ${r.task} ${r.card.content ?? ""}`.toLowerCase();
        const aliasHit = (SLUG_ALIASES[r.lane] ?? []).some(a => a.toLowerCase().includes(q));
        if (!hay.includes(q) && !aliasHit) return false;
      }
      return true;
    });
  }, [rows, laneFilter, statusFilter, search]);

  const sendRelay = async (e) => {
    e.preventDefault();
    const toV = resolveSlugAlias(to), fromV = from.trim(), msgV = message.trim();
    const missing = [!toV && "To SC", !fromV && "From / task", !msgV && "Message"].filter(Boolean);
    if (missing.length) { setFormErr(`Required: ${missing.join(", ")}`); return; }
    setFormErr(null);
    setSendingRelay(true);
    const { status, data } = await call("POST", "/brain/cards", {
      title: `REPORT → ${toV}: ${type} — ${fromV}`,
      project: toV,
      content: `FROM CCC: ${fromV}\nTYPE: ${type}\n\n${msgV}\n\nSTATUS: open\nCREATED: ${new Date().toISOString()}`,
    }).catch(() => ({ status: 0, data: null }));
    setSendingRelay(false);
    if (status === 200 || status === 201) {
      showToast(`Sent to ${toV}`, true);
      setMessage("");
      fetchCards();
    } else {
      const detail = data?.detail;
      const msg = detail ? `: ${Array.isArray(detail) ? detail.map(d => d.msg).join(", ") : detail}` : "";
      setFormErr(`Send failed — HTTP ${status}${msg}`);
    }
  };

  const onContinue = async (r) => {
    const body = (r.card.content ?? "").slice(0, 500);
    const text = `Resume CCC task "${r.task}" for ${r.lane}. Last status: ${r.status}.\n\n${body}`;
    const ok = await copyText(text);
    showToast(ok ? "Copied — paste into a new Claude-in-Chrome tab" : "Copy failed — clipboard blocked", ok);
  };

  return (
    <div className="lib-wrap">
      {/* SECTION 1 — Relay */}
      <div className="ccc-section">
        <div className="ccc-section-title">📡 Relay <span className="ccc-section-sub">Claude-in-Chrome → SC report</span></div>
        <form onSubmit={sendRelay} className="ccc-form">
          <div className="lib-controls">
            <input
              className="lib-search"
              placeholder="To SC (lane slug)"
              list="ccc-lane-list"
              value={to}
              onChange={e => setTo(e.target.value)}
            />
            <datalist id="ccc-lane-list">
              {laneOptions.map(p => <option key={p} value={p} />)}
              {Object.entries(SLUG_ALIASES).flatMap(([canon, aliases]) =>
                aliases.map(a => <option key={`${canon}-${a}`} value={a} />)
              )}
            </datalist>
            <input
              className="lib-search"
              placeholder="From / task"
              value={from}
              onChange={e => setFrom(e.target.value)}
            />
            <select className="lib-select" value={type} onChange={e => setType(e.target.value)}>
              {CCC_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <textarea
            className="lib-search ccc-textarea"
            placeholder="Message"
            rows={5}
            value={message}
            onChange={e => setMessage(e.target.value)}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
            <button type="submit" className="btn-sm btn-primary" disabled={sendingRelay}>
              {sendingRelay ? <span className="spinner" /> : "Send"}
            </button>
            {formErr && <span className="error-txt">{formErr}</span>}
          </div>
        </form>
      </div>

      {/* SECTION 2 — CCC Sessions board */}
      <div className="ccc-section">
        <div className="lib-mode-toggle">
          <div className="ccc-section-title" style={{ margin: 0 }}>🧭 CCC Sessions</div>
          <button className="btn-sm btn-secondary" style={{ marginLeft: "auto" }} onClick={fetchCards} disabled={loading}>
            {loading ? <span className="spinner" /> : "↻ Refresh"}
          </button>
        </div>

        <div className="lib-controls">
          <input
            className="lib-search"
            placeholder="Search lane, task, content…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select className="lib-select" value={laneFilter} onChange={e => setLaneFilter(e.target.value)}>
            <option value="All">All lanes</option>
            {boardLanes.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <select className="lib-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            {CCC_STATUS_FILTERS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {err && <div className="error-txt" style={{ marginBottom: 10 }}>{err}</div>}
        <div className="lib-count-row">
          {loading && rows.length === 0 ? "Loading…" : `Showing ${filtered.length} of ${rows.length} CCC card${rows.length !== 1 ? "s" : ""} · auto-refresh 30s`}
        </div>

        {!loading && !err && filtered.length === 0 && (
          <div className="muted-txt" style={{ padding: "20px 0", textAlign: "center" }}>No CCC sessions found</div>
        )}

        {filtered.length > 0 && (
          <div className="ccc-table-wrap">
            <table className="ccc-table">
              <thead>
                <tr>
                  <th>Lane</th><th>Task</th><th>Type</th><th>Status</th><th>Last update</th><th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(r => {
                  const isOpen = expanded === r.id;
                  return [
                    <tr key={r.id}>
                      <td><span className="tag">{r.lane}</span></td>
                      <td className="ccc-task" title={r.card.title}>{r.task}</td>
                      <td><span className="tag dim">{r.type}</span></td>
                      <td><span className={`tag ${cccStatusClass(r.status)}`}>{r.status}</span></td>
                      <td style={{ color: "var(--text-dim)", whiteSpace: "nowrap" }} title={r.ts ? new Date(r.ts).toLocaleString() : ""}>{ago(r.ts)}</td>
                      <td style={{ whiteSpace: "nowrap", textAlign: "right" }}>
                        <button className="btn-sm btn-secondary" onClick={() => setExpanded(e => e === r.id ? null : r.id)}>
                          {isOpen ? "Hide" : "View"}
                        </button>{" "}
                        <button className="btn-sm btn-cyan" onClick={() => onContinue(r)}>Continue</button>
                      </td>
                    </tr>,
                    isOpen && (
                      <tr key={`${r.id}-x`}>
                        <td colSpan={6}>
                          <div className="lib-card-expanded" style={{ marginTop: 0 }}>
                            <div className="lib-card-title" style={{ whiteSpace: "normal" }}>{r.card.title ?? "(no title)"}</div>
                            <div className="lib-card-full-content">{r.card.content ?? "(no content)"}</div>
                            <div className="lib-card-ts">
                              ID: {r.card.id ?? "—"} · Updated: {r.ts ? new Date(r.ts).toLocaleString() : "—"}
                            </div>
                          </div>
                        </td>
                      </tr>
                    ),
                  ];
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {toast && (
        <div className={`ccc-toast ${toast.ok ? "green" : "red"}`}>
          {toast.ok ? "✓ " : "✗ "}{toast.msg}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// FUN layer — tiny self-contained confetti (canvas, no libraries)
// ---------------------------------------------------------------------------
const prefersReducedMotion = () => {
  try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; }
};

function Confetti({ shot }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!shot) return;
    if (prefersReducedMotion()) return;
    setActive(true);
  }, [shot]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth, H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.scale(dpr, dpr);
    const colors = ["#7C6CF0", "#D9A441", "#3FB950", "#4A90D9", "#E6EDF3", "#F2C94C"];
    const parts = [];
    const origins = [{ x: W * 0.5, y: H * 0.32 }, { x: W * 0.2, y: H * 0.45 }, { x: W * 0.8, y: H * 0.45 }];
    origins.forEach(o => {
      for (let i = 0; i < 45; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9;
        const v = 6 + Math.random() * 8;
        parts.push({
          x: o.x, y: o.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
          w: 5 + Math.random() * 5, h: 8 + Math.random() * 6,
          r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
          c: colors[(Math.random() * colors.length) | 0],
        });
      }
    });
    const start = performance.now();
    const DURATION = 2200;
    const tick = (now) => {
      const t = now - start;
      ctx.clearRect(0, 0, W, H);
      const fade = t > DURATION - 600 ? Math.max(0, (DURATION - t) / 600) : 1;
      ctx.globalAlpha = fade;
      parts.forEach(p => {
        p.vy += 0.28; p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 1.7)) + 1);
        ctx.restore();
      });
      if (t < DURATION) rafRef.current = requestAnimationFrame(tick);
      else setActive(false);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [active, shot]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />;
}

// ---------------------------------------------------------------------------
// Small shared helpers for the new tabs
// ---------------------------------------------------------------------------
function gwErrMsg(status, data) {
  const detail = data?.error ?? data?.detail ?? data?.message;
  const msg = detail ? `: ${Array.isArray(detail) ? detail.map(d => d?.msg ?? String(d)).join(", ") : (typeof detail === "string" ? detail : JSON.stringify(detail))}` : "";
  return `HTTP ${status}${msg}`;
}

function useTimedToast(ms = 4000) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);
  const show = useCallback((msg, ok = true) => {
    setToast({ msg, ok });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), ms);
  }, [ms]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const node = toast ? (
    <div className={`ccc-toast ${toast.ok ? "green" : "red"}`}>{toast.ok ? "✓ " : "✗ "}{toast.msg}</div>
  ) : null;
  return [show, node];
}

const laneName = (x) => (typeof x === "string" ? x : (x?.lane ?? x?.project ?? x?.slug ?? ""));
const laneWithReason = (x) => {
  if (typeof x === "string") return x;
  const n = laneName(x);
  return x?.reason ? `${n} (${x.reason})` : n;
};

// ---------------------------------------------------------------------------
// Nudge SC — embedded at the top of the Mail tab
// ---------------------------------------------------------------------------
function NudgePanel({ call }) {
  const [slugs, setSlugs] = useState([]);
  const [selected, setSelected] = useState([]);
  const [custom, setCustom] = useState("");
  const [err, setErr] = useState(null);
  const [busy, setBusy] = useState(false);
  const [log, setLog] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(NUDGE_LOG_KEY) || "[]"); } catch { return []; }
  });
  const [showToast, toastNode] = useTimedToast(5000);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { status, data } = await call("GET", "/brain/cards?limit=200").catch(() => ({ status: 0, data: null }));
      if (!alive || status !== 200) return;
      const arr = Array.isArray(data) ? data : (data?.cards ?? []);
      const set = new Set(arr.map(c => (c.project ?? "").trim()).filter(Boolean));
      setSlugs([...set].sort((a, b) => a.localeCompare(b)));
    })();
    return () => { alive = false; };
  }, [call]);

  const toggle = (slug) => {
    setErr(null);
    setSelected(cur => cur.includes(slug) ? cur.filter(s => s !== slug) : [...cur, slug]);
  };

  const addCustom = () => {
    const v = resolveSlugAlias(custom.trim());
    if (!v) return;
    setErr(null);
    setSelected(cur => cur.includes(v) ? cur : [...cur, v]);
    if (!slugs.includes(v)) setSlugs(cur => [...cur, v].sort((a, b) => a.localeCompare(b)));
    setCustom("");
  };

  const nudge = async () => {
    if (selected.length === 0) { setErr("Pick at least one lane to nudge."); return; }
    setErr(null); setBusy(true);
    const { status, data } = await call("POST", "/brain/nudge", { lanes: selected }).catch(() => ({ status: 0, data: null }));
    setBusy(false);
    if (status >= 200 && status < 300 && !data?.error) {
      const nudgedRaw = data?.nudged ?? data?.lanes ?? data?.sent ?? null;
      const skippedRaw = data?.skipped ?? [];
      const nudged = Array.isArray(nudgedRaw) ? nudgedRaw.map(laneName).filter(Boolean) : selected;
      const skipped = Array.isArray(skippedRaw) ? skippedRaw.map(laneWithReason).filter(Boolean) : [];
      const msg = `Nudged: ${nudged.length ? nudged.join(", ") : "none"}${skipped.length ? ` · Skipped: ${skipped.join(", ")}` : ""}`;
      showToast(msg, nudged.length > 0);
      const now = new Date().toISOString();
      setLog(cur => {
        const next = [...nudged.map(l => ({ lane: l, ts: now })), ...cur].slice(0, 30);
        try { sessionStorage.setItem(NUDGE_LOG_KEY, JSON.stringify(next)); } catch {}
        return next;
      });
      setSelected([]);
    } else {
      showToast(`Nudge failed — ${gwErrMsg(status, data)}`, false);
    }
  };

  return (
    <div className="nudge-box">
      <div className="ccc-section-title" style={{ marginBottom: 2 }}>
        📣 Nudge SC <span className="ccc-section-sub">immediate reply-only mailbox check</span>
      </div>
      <div className="nudge-chips">
        {slugs.length === 0 && <span className="muted-txt">Loading lanes…</span>}
        {slugs.map(s => (
          <button key={s} type="button" className={`nudge-chip${selected.includes(s) ? " on" : ""}`}
            onClick={() => toggle(s)} aria-pressed={selected.includes(s)}>
            {s}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
        <input className="compose-input" style={{ flex: "1 1 180px" }} list="nudge-lane-list"
          placeholder="Other lane slug…" value={custom}
          onChange={e => setCustom(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addCustom(); } }} />
        <datalist id="nudge-lane-list">
          {slugs.map(s => <option key={s} value={s} />)}
          {Object.entries(SLUG_ALIASES).flatMap(([canon, aliases]) =>
            aliases.map(a => <option key={`${canon}-${a}`} value={a} />)
          )}
        </datalist>
        <button type="button" className="btn-sm btn-secondary" onClick={addCustom}>+ Add</button>
        <button type="button" className="btn-sm btn-primary" onClick={nudge} disabled={busy}>
          {busy ? <span className="spinner" /> : `Nudge — check & reply now${selected.length ? ` (${selected.length})` : ""}`}
        </button>
      </div>
      {err && <div className="error-txt" style={{ marginTop: 6 }}>{err}</div>}
      {log.length > 0 && (
        <div className="nudge-log">
          {log.map((l, i) => (
            <div key={`${l.lane}-${l.ts}-${i}`}>nudged {l.lane} — {new Date(l.ts).toLocaleTimeString()}</div>
          ))}
        </div>
      )}
      {toastNode}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Ask Brain tab
// ---------------------------------------------------------------------------
function normSource(src, i) {
  if (typeof src === "string") return { key: `s${i}`, label: src, kind: "", project: "", id: "" };
  const titleIsMemory = /^memory\s+[0-9a-f-]{8,}/i.test(src.title ?? "");
  const kind = src.kind ?? src.type ?? src.source ?? (src.memory || src.memory_id || titleIsMemory ? "memory" : (src.title ? "card" : ""));
  const label = src.title ?? src.memory ?? src.text ?? src.content ?? src.snippet ?? JSON.stringify(src);
  const project = src.project ?? src.metadata?.project ?? "";
  // Skip the separate #id when the label already contains it (e.g. "Memory <uuid>")
  const rawId = String(src.id ?? src.card_id ?? src.memory_id ?? "");
  const id = rawId && !String(label).includes(rawId) ? rawId : "";
  const score = typeof src.score === "number" ? src.score : null;
  return { key: `${id || label}-${i}`, label, kind, project, id, score };
}

// Minimal, safe Markdown renderer for answers: headings, bullets, **bold**, `code`. No HTML injection.
function mdInline(text, keyBase) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0, m, k = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) out.push(<strong key={`${keyBase}-b${k++}`} style={{ color: "var(--heading)" }}>{tok.slice(2, -2)}</strong>);
    else out.push(<code key={`${keyBase}-c${k++}`} style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{tok.slice(1, -1)}</code>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function MarkdownLite({ text }) {
  const lines = String(text ?? "").split("\n");
  return (
    <>
      {lines.map((ln, i) => {
        const h = ln.match(/^(#{1,4})\s+(.*)$/);
        if (h) return <div key={i} style={{ fontWeight: 700, color: "var(--heading)", fontSize: h[1].length <= 1 ? 15 : 14, margin: i ? "10px 0 4px" : "0 0 4px" }}>{mdInline(h[2], i)}</div>;
        const b = ln.match(/^\s*[-*•]\s+(.*)$/);
        if (b) return <div key={i} style={{ paddingLeft: 14, textIndent: -10 }}>• {mdInline(b[1], i)}</div>;
        if (!ln.trim()) return <div key={i} style={{ height: 8 }} />;
        return <div key={i}>{mdInline(ln, i)}</div>;
      })}
    </>
  );
}

function AskBrainTab({ call, onCelebrate }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [result, setResult] = useState(null);
  const [asked, setAsked] = useState("");

  const ask = async () => {
    const q = question.trim();
    if (!q) { setErr("Type a question first."); return; }
    if (loading) return;
    setErr(null); setLoading(true); setResult(null); setAsked(q);
    const { status, data } = await call("POST", "/brain/ask", { question: q }).catch(() => ({ status: 0, data: null }));
    setLoading(false);
    if (status >= 200 && status < 300 && data && !data.error) {
      const answer = data.answer ?? data.response ?? data.text ?? "";
      const sourcesRaw = data.sources ?? data.citations ?? data.references ?? [];
      setResult({ answer: answer || "(no answer returned)", sources: Array.isArray(sourcesRaw) ? sourcesRaw.map(normSource) : [] });
      if (answer) onCelebrate?.();
    } else if (data?.error) {
      setErr(typeof data.error === "string" ? data.error : JSON.stringify(data.error));
    } else {
      setErr(gwErrMsg(status, data));
    }
  };

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); }
  };

  return (
    <div className="lib-wrap">
      <div className="ccc-section">
        <div className="ccc-section-title">🧠 Ask Brain <span className="ccc-section-sub">answers from your cards + memories</span></div>
        <textarea className="lib-search ccc-textarea" rows={3}
          placeholder="Ask anything about the Empire… (Enter to send, Shift+Enter for a new line)"
          value={question} onChange={e => { setQuestion(e.target.value); if (err) setErr(null); }} onKeyDown={onKey} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
          <button className="btn-sm btn-primary" onClick={ask} disabled={loading}>
            {loading ? <span className="spinner" /> : "Ask"}
          </button>
          {loading && <span className="muted-txt">Thinking through your Brain…</span>}
          {err && <span className="error-txt">{err}</span>}
        </div>

        {result && (
          <>
            <div className="lib-count-row" style={{ marginTop: 14 }}>Q: {asked}</div>
            <div className="ask-answer" style={{ whiteSpace: "normal" }}><MarkdownLite text={result.answer} /></div>
            <div className="ccc-section-title" style={{ marginTop: 14 }}>
              Sources <span className="ccc-section-sub">{result.sources.length} cited</span>
            </div>
            {result.sources.length === 0 && <div className="muted-txt">No sources returned.</div>}
            {result.sources.map(s => (
              <div key={s.key} className="ask-src">
                <div style={{ display: "flex", alignItems: "center", gap: 5, flexWrap: "wrap" }}>
                  {s.kind && <span className={`tag ${s.kind === "memory" ? "dim" : "amber"}`}>{s.kind}</span>}
                  {s.project && <span className="tag">{s.project}</span>}
                  {s.id && <span style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: 11 }}>#{s.id}</span>}
                  {s.score != null && <span style={{ color: "var(--text-dim)", fontSize: 11, marginLeft: "auto" }}>{s.score.toFixed(2)}</span>}
                </div>
                <div style={{ color: "var(--heading)", marginTop: 3, maxHeight: 60, overflow: "hidden" }}>{s.label}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Memories tab
// ---------------------------------------------------------------------------
const MEM_PAGE = 50;

function normMemory(m, i) {
  const text = m.memory ?? m.text ?? m.content ?? m.data ?? "";
  const tagsRaw = m.tags ?? m.metadata?.tags ?? [];
  const tags = Array.isArray(tagsRaw) ? tagsRaw : (typeof tagsRaw === "string" ? tagsRaw.split(",").map(t => t.trim()).filter(Boolean) : []);
  const project = m.project ?? m.metadata?.project ?? "";
  const ts = m.created_at ?? m.updated_at ?? m.timestamp ?? m.metadata?.created_at ?? null;
  return { id: m.id ?? `m${i}`, text: typeof text === "string" ? text : JSON.stringify(text), tags, project, ts };
}

function MemoriesTab({ call }) {
  const [q, setQ] = useState("");
  const [project, setProject] = useState("");
  const [debQ, setDebQ] = useState("");
  const [debProj, setDebProj] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [shown, setShown] = useState(MEM_PAGE);
  const [knownProjects, setKnownProjects] = useState([]);

  useEffect(() => { const id = setTimeout(() => setDebQ(q.trim()), 400); return () => clearTimeout(id); }, [q]);
  useEffect(() => { const id = setTimeout(() => setDebProj(project.trim()), 400); return () => clearTimeout(id); }, [project]);

  const load = useCallback(async () => {
    setLoading(true); setErr(null);
    const path = `/brain/memories?q=${encodeURIComponent(debQ)}&project=${encodeURIComponent(debProj)}&limit=200`;
    const { status, data } = await call("GET", path).catch(() => ({ status: 0, data: null }));
    setLoading(false);
    if (status === 200 && !data?.error) {
      const arr = Array.isArray(data) ? data : (data?.memories ?? data?.results ?? data?.items ?? []);
      const norm = arr.map(normMemory).sort((a, b) => new Date(b.ts ?? 0) - new Date(a.ts ?? 0));
      setItems(norm);
      setShown(MEM_PAGE);
      setKnownProjects(cur => [...new Set([...cur, ...norm.map(m => m.project).filter(Boolean)])].sort((a, b) => a.localeCompare(b)));
    } else {
      setErr(data?.error ? String(data.error) : gwErrMsg(status, data));
    }
  }, [call, debQ, debProj]);

  useEffect(() => { load(); }, [load]);

  // Client-side filter on top of the server search (instant while typing)
  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    const pl = project.trim().toLowerCase();
    return items.filter(m => {
      if (pl && !(m.project ?? "").toLowerCase().includes(pl)) return false;
      if (ql && !`${m.text} ${m.tags.join(" ")} ${m.project}`.toLowerCase().includes(ql)) return false;
      return true;
    });
  }, [items, q, project]);

  const visible = filtered.slice(0, shown);

  return (
    <div className="lib-wrap">
      <div className="ccc-section">
        <div className="lib-mode-toggle">
          <div className="ccc-section-title" style={{ margin: 0 }}>🗂️ Memories</div>
          <button className="btn-sm btn-secondary" style={{ marginLeft: "auto" }} onClick={load} disabled={loading}>
            {loading ? <span className="spinner" /> : "↻ Refresh"}
          </button>
        </div>
        <div className="lib-controls">
          <input className="lib-search" placeholder="Search memories…" value={q} onChange={e => setQ(e.target.value)} />
          <input className="lib-search" style={{ maxWidth: 220 }} list="mem-proj-list" placeholder="Project (all)"
            value={project} onChange={e => setProject(e.target.value)} />
          <datalist id="mem-proj-list">
            {knownProjects.map(p => <option key={p} value={p} />)}
          </datalist>
        </div>
        {err && <div className="error-txt" style={{ marginBottom: 10 }}>{err}</div>}
        <div className="lib-count-row">
          {loading && items.length === 0 ? "Loading…" : `Showing ${visible.length} of ${filtered.length} memor${filtered.length === 1 ? "y" : "ies"} · newest first`}
        </div>
        {!loading && !err && filtered.length === 0 && (
          <div className="muted-txt" style={{ padding: "20px 0", textAlign: "center" }}>
            {q.trim() ? `No memories match "${q.trim()}"` : "No memories match"}
          </div>
        )}
        {visible.map(m => (
          <div key={m.id} className="mem-row">
            <div className="mem-text">{m.text}</div>
            <div className="mem-meta">
              {m.project && <span className="tag">{m.project}</span>}
              {m.tags.map(t => <span key={t} className="tag dim">{t}</span>)}
              <span style={{ marginLeft: "auto" }}>{m.ts ? new Date(m.ts).toLocaleString() : "—"}</span>
            </div>
          </div>
        ))}
        {filtered.length > shown && (
          <div style={{ textAlign: "center", marginTop: 10 }}>
            <button className="btn-sm btn-secondary" onClick={() => setShown(n => n + MEM_PAGE)}>
              Load more ({filtered.length - shown} left)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Help tab
// ---------------------------------------------------------------------------
function HelpTab({ targetSection, onClearTarget, onStartTour }) {
  const sectionRefs = useRef({});

  useEffect(() => {
    if (!targetSection) return;
    const el = sectionRefs.current[targetSection];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    onClearTarget?.();
  }, [targetSection]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div style={{ padding: "20px 20px 32px", maxWidth: 680 }}>
      {/* Tour CTA */}
      <div className="help-tour-cta">
        <div className="help-tour-cta-text">
          <div className="help-tour-cta-title">👑 Interactive Tour</div>
          A quick 1-minute walkthrough of every panel and control in the Cockpit.
        </div>
        <button className="btn-sm btn-primary" onClick={onStartTour}>
          Start the Tour
        </button>
      </div>

      {/* Quick reference */}
      <div style={{ marginBottom: 16, fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--text-dim)" }}>
        Quick Reference
      </div>

      {HELP_SECTIONS.map(s => (
        <div
          key={s.id}
          className="help-section"
          ref={el => { sectionRefs.current[s.id] = el; }}
        >
          <div className="help-section-h">{s.title}</div>
          <div className="help-section-body">{s.body}</div>
        </div>
      ))}

      {/* Tips */}
      <div className="help-tips">
        <div className="help-tips-title">Tips</div>
        <div className="help-tips-body">
          Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.{"\n"}
          Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.{"\n"}
          Click the ? icon in any panel header to jump straight to that panel's help section.
        </div>
      </div>
    </div>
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
  const [gwOk, setGwOk]         = useState(null);
  const [activeTab, setActiveTab] = useState(() => (/[?&#]to=/.test(window.location.hash || "") ? "CCC" : "Dashboard"));

  const [waitingItems, setWaitingItems]     = useState([]);
  const [waitingLoading, setWaitingLoading] = useState(false);
  const [waitingErr, setWaitingErr]         = useState(null);

  const [logs, setLogs]           = useState([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [logsErr, setLogsErr]     = useState(null);

  // Tour state
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep]     = useState(0);

  // Help tab scroll target
  const [helpSection, setHelpSection] = useState(null);

  // Confetti trigger (increment to fire a burst)
  const [confettiShot, setConfettiShot] = useState(0);
  const celebrate = useCallback(() => setConfettiShot(n => n + 1), []);

  useEffect(() => {
    if (styleInjected.current) return;
    styleInjected.current = true;
    const s = document.createElement("style");
    s.textContent = GLOBAL_CSS;
    document.head.appendChild(s);
  }, []);

  // Auto-start tour once per browser after login
  useEffect(() => {
    if (!gwKey) return;
    let seen = false;
    try { seen = !!localStorage.getItem(TOUR_SEEN_KEY); } catch {}
    if (!seen) {
      const id = setTimeout(() => { setTourStep(0); setTourActive(true); }, 1000);
      return () => clearTimeout(id);
    }
  }, [gwKey]);

  const startTour = useCallback(() => { setTourStep(0); setTourActive(true); }, []);

  const endTour = useCallback(() => {
    setTourActive(false);
    try { localStorage.setItem(TOUR_SEEN_KEY, "1"); } catch {}
  }, []);

  const advanceTour = useCallback(() => {
    setTourStep(s => {
      if (s >= TOUR_STEPS.length - 1) { endTour(); return s; }
      return s + 1;
    });
  }, [endTour]);

  const backTour = useCallback(() => setTourStep(s => Math.max(0, s - 1)), []);

  const onNavigateHelp = useCallback((tabName) => {
    setHelpSection(tabName);
    setActiveTab("Help");
  }, []);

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

  useEffect(() => {
    if (!gwKey) { setGwOk(null); return; }
    fetch(`${GW_BASE}/health`)
      .then(r => r.json())
      .then(d => setGwOk(d?.status === "ok"))
      .catch(() => setGwOk(false));
  }, [gwKey]);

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

  const loadLogs = useCallback(async () => {
    if (!gwKey) return;
    setLogsLoading(true); setLogsErr(null);
    const { status, data } = await call("GET", "/brain/logs?limit=200").catch(() => ({ status: 0, data: null }));
    setLogsLoading(false);
    if (status === 200) setLogs(Array.isArray(data) ? data : (data?.logs ?? []));
    else setLogsErr(`HTTP ${status}`);
  }, [call, gwKey]);

  useEffect(() => {
    if (!gwKey) return;
    loadWaiting();
    loadLogs();
  }, [gwKey, loadWaiting, loadLogs]);

  useEffect(() => {
    if (!gwKey) return;
    const id = setInterval(loadWaiting, 30000);
    return () => clearInterval(id);
  }, [gwKey, loadWaiting]);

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

  const gwStatusColor = gwOk === true ? "var(--green)" : gwOk === false ? "var(--red)" : "var(--amber)";
  const gwStatusText  = gwOk === true ? "Online" : gwOk === false ? "Offline" : "Checking";
  const decisionCount = waitingItems.filter(it => !isFyiItem(it)).length;
  const approvalsBadge = decisionCount > 0 ? `Approvals (${decisionCount})` : "Approvals";

  const autoReplier = useMemo(() => {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const isArLog = (l) => {
      const agent = (l.agent ?? "").toLowerCase();
      const content = (l.content ?? "").toLowerCase();
      return agent === "mail_auto_responder" || content.includes("mail_auto_responder") || content.startsWith("mail_reply_");
    };
    const lastLog = logs.find(isArLog);
    const lastRunTs = lastLog ? (lastLog.logged_at ?? lastLog.timestamp ?? lastLog.created_at) : null;
    const todayCount = logs.filter(l => {
      const content = l.content ?? "";
      const ts = l.logged_at ?? l.timestamp ?? l.created_at;
      return content.startsWith("mail_reply_") && ts && new Date(ts) >= todayStart;
    }).length;
    const minAgo = lastRunTs ? (Date.now() - new Date(lastRunTs).getTime()) / 60000 : Infinity;
    const status = minAgo < 10 ? "green" : minAgo < 20 ? "amber" : "red";
    return { status, lastRunTs, todayCount };
  }, [logs]);

  return (
    <div className="kjle-root">
      {!gwKey && <LoginOverlay onLogin={handleLogin} wrongKey={wrongKey} />}

      {/* TOP BAR */}
      <div className="topbar">
        <div className="topbar-inner">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="crown-btn" onClick={celebrate} title="Celebrate" aria-label="Celebrate">👑</button>
            <span style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 18, color: "var(--heading)", letterSpacing: "0.02em", lineHeight: 1 }}>
              Brain Cockpit
            </span>
            <span style={{ width: 1, height: 14, background: "var(--border)", margin: "0 4px" }} />
            <span style={{ fontSize: 12, color: "var(--text-dim)", letterSpacing: "0.04em" }}>
              KJ Empire
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Dot color={gwStatusColor} pulse={gwOk === true} size={7} />
              <span style={{ fontSize: 12, fontWeight: 600, color: gwStatusColor }}>
                GW {gwStatusText}
              </span>
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-dim)", letterSpacing: "0.06em" }}>
              {clock}
            </span>
            {gwKey && (
              <button
                onClick={startTour}
                className="btn-sm btn-secondary"
                style={{ fontSize: 11 }}
                title="Replay the guided tour"
              >
                ? Tour
              </button>
            )}
            {gwKey && (
              <button
                onClick={logout}
                className="btn-sm btn-secondary"
                style={{ fontSize: 11 }}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>

      {/* TAB BAR */}
      {gwKey && (
        <div className="tabbar" data-tour="tabbar">
          {TABS.map(t => (
            <button
              key={t}
              data-tour={t === "Dashboard" ? "tab-dashboard" : undefined}
              className={`tab-btn${activeTab === t ? " active" : ""}`}
              onClick={() => setActiveTab(t)}
            >
              {t === "Approvals" ? approvalsBadge : t}
            </button>
          ))}
        </div>
      )}

      {/* TAB CONTENT */}
      {gwKey && (
        <div className="tab-content">
         <div className="tab-anim" key={activeTab}>
          {activeTab === "Dashboard" && (
            <DashboardView
              gwOk={gwOk}
              waitingItems={waitingItems}
              waitingLoading={waitingLoading}
              onRefreshWaiting={loadWaiting}
              waitingErr={waitingErr}
              logs={logs}
              logsLoading={logsLoading}
              call={call}
              onHelp={() => onNavigateHelp("Dashboard")}
              autoReplier={autoReplier}
            />
          )}
          {activeTab === "Approvals" && (
            <ApprovalsView
              items={waitingItems}
              loading={waitingLoading}
              onRefresh={loadWaiting}
              err={waitingErr}
              call={call}
              onHelp={() => onNavigateHelp("Approvals")}
            />
          )}
          {activeTab === "Mail" && (
            <MailPanel call={call} onHelp={() => onNavigateHelp("Mail")} />
          )}
          {activeTab === "Activity" && (
            <ActivityPanel
              logs={logs}
              loading={logsLoading}
              onRefresh={loadLogs}
              err={logsErr}
              onHelp={() => onNavigateHelp("Activity")}
            />
          )}
          {activeTab === "Vault" && (
            <VaultPanel call={call} onHelp={() => onNavigateHelp("Vault")} />
          )}
          {activeTab === "Products" && (
            <ProductsView onHelp={() => onNavigateHelp("Products")} />
          )}
          {activeTab === "Commands" && (
            <QuickCommandsPanel call={call} onHelp={() => onNavigateHelp("Commands")} />
          )}
          {activeTab === "Library" && (
            <LibraryTab call={call} />
          )}
          {activeTab === "Card Lookup" && (
            <CardLookupTab call={call} />
          )}
          {activeTab === "CCC" && (
            <CCCTab call={call} />
          )}
          {activeTab === "Progress" && (
            <ProgressTab call={call} onCelebrate={celebrate} />
          )}
          {activeTab === "Ask Brain" && (
            <AskBrainTab call={call} onCelebrate={celebrate} />
          )}
          {activeTab === "Memories" && (
            <MemoriesTab call={call} />
          )}
          {activeTab === "Help" && (
            <HelpTab
              targetSection={helpSection}
              onClearTarget={() => setHelpSection(null)}
              onStartTour={startTour}
            />
          )}
         </div>
        </div>
      )}

      {/* CONFETTI */}
      <Confetti shot={confettiShot} />

      {/* BOTTOM BAR */}
      <div className="bbar">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Dot color="var(--green)" size={5} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
            kj-ai-gateway.onrender.com
          </span>
        </div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-dim)" }}>
          Brain Cockpit · SC-KJEMCP · {new Date().toISOString().slice(0, 10)}
        </span>
      </div>

      {/* TOUR OVERLAY */}
      {tourActive && gwKey && (
        <TourOverlay
          step={tourStep}
          steps={TOUR_STEPS}
          onNext={advanceTour}
          onBack={backTour}
          onSkip={endTour}
          onTabChange={setActiveTab}
        />
      )}
    </div>
  );
}
