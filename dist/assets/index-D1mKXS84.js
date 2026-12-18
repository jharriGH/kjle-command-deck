import{r as a,a as ve,R as ye}from"./react-wGySg1uH.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const o of p.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&l(o)}).observe(document,{childList:!0,subtree:!0});function s(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function l(d){if(d.ep)return;d.ep=!0;const p=s(d);fetch(d.href,p)}})();var xe={exports:{}},ae={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var je=a,we=Symbol.for("react.element"),Se=Symbol.for("react.fragment"),ke=Object.prototype.hasOwnProperty,Ce=je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ne={key:!0,ref:!0,__self:!0,__source:!0};function fe(t,r,s){var l,d={},p=null,o=null;s!==void 0&&(p=""+s),r.key!==void 0&&(p=""+r.key),r.ref!==void 0&&(o=r.ref);for(l in r)ke.call(r,l)&&!Ne.hasOwnProperty(l)&&(d[l]=r[l]);if(t&&t.defaultProps)for(l in r=t.defaultProps,r)d[l]===void 0&&(d[l]=r[l]);return{$$typeof:we,type:t,key:p,ref:o,props:d,_owner:Ce.current}}ae.Fragment=Se;ae.jsx=fe;ae.jsxs=fe;xe.exports=ae;var e=xe.exports,oe={},pe=ve;oe.createRoot=pe.createRoot,oe.hydrateRoot=pe.hydrateRoot;const ge="https://kj-ai-gateway.onrender.com",ee="gw_key",me="kje_cockpit_tour_v1",ue={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},Te=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],ze=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],Ae=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands","Library","CCC","Help"],Ee=["standup","session","build_state","build state","report","digest"],ne=t=>{const r=(t??"").toLowerCase();return Ee.some(s=>r.includes(s))},he=[{title:"Welcome to Brain Cockpit",body:"This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",tab:null,selector:null},{title:"Status Strip",body:"At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",tab:"Dashboard",selector:"[data-tour='status-strip']"},{title:"Tabs Bar",body:"Everything is organized into tabs. Click any tab to switch views.",tab:null,selector:"[data-tour='tabbar']"},{title:"Dashboard Tab",body:"Your home view: the status strip, your top approvals, and recent activity.",tab:"Dashboard",selector:"[data-tour='tab-dashboard']"},{title:"Approvals Tab",body:"Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",tab:"Approvals",selector:"[data-tour='approvals-wrap']"},{title:"Approval Card Actions",body:"Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",tab:"Approvals",selector:"[data-tour='apv-section-need']"},{title:"Mail Tab",body:"HANDOFF and REPORT cards between your SC agents.",tab:"Mail",selector:"[data-tour='mail-panel']"},{title:"Activity Tab",body:"A live feed of what your SC agents just did.",tab:"Activity",selector:"[data-tour='activity-panel']"},{title:"Vault Tab",body:"Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",tab:"Vault",selector:"[data-tour='vault-panel']"},{title:"Products Tab",body:"A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",tab:"Products",selector:"[data-tour='products-panel']"},{title:"Commands Tab",body:"One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",tab:"Commands",selector:"[data-tour='commands-panel']"}],Re=[{id:"Dashboard",title:"Dashboard",body:"Your home view. Shows the status strip (service health, today's cost, waiting and error counts) at the top, then your top 3 pending approvals and recent Brain activity side by side."},{id:"Approvals",title:"Approvals",body:`Items waiting on your decision, in two sections:

⛔ Needs your decision — Approve (green ✓) to proceed, Deny (red ✗) to hold.

👀 FYI / acknowledge — Informational digests. Click “▼ show” to expand.

The message box in each card lets you type a note and Send it directly to the SC lane. The card stays open so you can follow up. Approve/Deny also closes the card.`},{id:"Mail",title:"Mail",body:"Brain Cards: HANDOFF and REPORT messages between your SC agents. Use the project filter to narrow by project slug. Cards refresh every 30 seconds."},{id:"Activity",title:"Activity",body:"A live feed of Brain log entries — what your SC agents just did, tagged by project and log level (INFO, WARN, ERROR). Refreshes every 30 seconds. Click ↻ for an immediate refresh."},{id:"Vault",title:"Vault",body:`Secret manager for all Empire projects.

1. Search or click a project in the grid to load its keys.
2. Click Reveal next to any key to show its value.
3. Copy the value or Hide it when done.
4. Use the Add to Vault form to store new variables (project, service, key name, value).`},{id:"Products",title:"Products",body:"A searchable directory of every Empire site, portal, admin panel, and backend service. Click any tile to open in a new tab. Use the search bar to filter by name or URL. Services (orange tiles) are Render-hosted APIs."},{id:"Commands",title:"Commands",body:"One-click Brain tasks: each button sends a pre-filled HANDOFF card to the right SC agent. A confirmation dialog appears before sending. After sending, a status message confirms success or shows the HTTP error code."},{id:"CCC",title:"CCC",body:`Claude-in-Chrome relay and sessions board.

1. Relay: fill To SC (lane slug), From / task, Type and Message, then Send. It saves a REPORT card addressed to that lane. Link straight in with #?to=<lane>&from=<task> to prefill.
2. CCC Sessions: every SESSION / REPORT card and any card from CCC, with lane, status and search filters. Auto-refreshes every 30s.
3. View expands the full card. Continue copies a resume prompt to paste into a new Claude-in-Chrome tab.`}],Le=`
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
`;function Ie(){const[t,r]=a.useState("");return a.useEffect(()=>{const s=()=>{const d=new Date;r(`${String(d.getUTCHours()).padStart(2,"0")}:${String(d.getUTCMinutes()).padStart(2,"0")}:${String(d.getUTCSeconds()).padStart(2,"0")}Z`)};s();const l=setInterval(s,1e3);return()=>clearInterval(l)},[]),t}function te({color:t,pulse:r=!1,size:s=6}){return e.jsx("span",{className:`sdot${r?" pulse":""}`,style:{width:s,height:s,background:t}})}function le({label:t,badge:r,badgeClass:s="",className:l="",style:d={},children:p,refreshing:o,onHelp:m}){return e.jsxs("div",{className:`panel ${l}`,style:d,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:t}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[o&&e.jsx("span",{className:"spinner"}),r&&e.jsx("span",{className:`panel-badge ${s}`,children:r}),m&&e.jsx(Z,{onClick:m})]})]}),e.jsx("div",{className:"panel-body",children:p})]})}function Y(t){if(!t)return"—";const r=(Date.now()-new Date(t).getTime())/1e3;return r<5?"just now":r<60?`${Math.floor(r)}s ago`:r<3600?`${Math.floor(r/60)}m ago`:r<86400?`${Math.floor(r/3600)}h ago`:`${Math.floor(r/86400)}d ago`}function Oe(t){return a.useCallback(async(s,l,d=null)=>{const p={method:s,headers:{"x-api-key":t,"Content-Type":"application/json"}};d&&(p.body=JSON.stringify(d));const o=await fetch(`${ge}${l}`,p);return{status:o.status,data:o.status!==204?await o.json().catch(()=>null):null}},[t])}function Pe({onLogin:t,wrongKey:r}){const[s,l]=a.useState(""),d=p=>{p.preventDefault(),s.trim()&&t(s.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:d,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),r&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:s,onChange:p=>l(p.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function De({gwOk:t,waitingCount:r,errorCount:s,autoReplier:l}){const d=[{name:"Gateway",up:t===!0,down:t===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],p=h=>h.up===!0?"var(--green)":h.down===!0?"var(--red)":"var(--amber)",o=(l==null?void 0:l.status)??"red",m=o==="green"?"var(--green)":o==="amber"?"var(--amber)":"var(--red)",u=o==="green"?"green":o==="amber"?"amber":"red",S=l!=null&&l.lastRunTs?Y(l.lastRunTs):"none",b=(l==null?void 0:l.todayCount)??0;return e.jsxs("div",{className:"status-strip","data-tour":"status-strip",children:[d.map((h,N)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(te,{color:p(h),size:6,pulse:h.up===!0}),e.jsx("span",{className:"svc-name",children:h.name}),N<d.length-1&&e.jsx("span",{className:"strip-sep"})]},h.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${r>0?"amber":"neutral"}`,children:r})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${s>0?"red":"neutral"}`,children:s})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx(te,{color:m,size:6}),e.jsx("span",{className:"strip-label",children:"Auto-responder"}),e.jsx("span",{className:`strip-val ${u}`,style:{marginLeft:2},children:S}),b>0&&e.jsxs("span",{className:"strip-val neutral",style:{marginLeft:4},children:[b," today"]})]})]})}function $e({gwOk:t,waitingItems:r,waitingLoading:s,onRefreshWaiting:l,waitingErr:d,logs:p,logsLoading:o,call:m,onHelp:u,autoReplier:S}){const[b,h]=a.useState({}),[N,k]=a.useState({}),j=p.filter(y=>y.level==="error").length,v=r.slice(0,3),R=p.slice(0,5),O=async(y,T)=>{h(I=>({...I,[y]:!0}));const{status:E}=await m("POST","/brain/respond",{title:y,action:T}).catch(()=>({status:0}));h(I=>({...I,[y]:!1})),k(I=>({...I,[y]:{ok:E===200,msg:E===200?`${T} sent`:`HTTP ${E}`}})),E===200&&l()},L=y=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[y]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(De,{gwOk:t,waitingCount:r.length,errorCount:j,autoReplier:S}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",s&&e.jsx("span",{className:"spinner"}),u&&e.jsx(Z,{onClick:u})]}),d&&e.jsx("div",{className:"error-txt",children:d}),v.length===0&&!s&&!d&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),v.map(y=>{const T=y.title??y.id??"",E=y.type==="approve",I=b[T],$=N[T];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:T,children:T}),E?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:I,onClick:()=>O(T,"approve"),children:I?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:I,onClick:()=>O(T,"deny"),children:I?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:I,onClick:()=>O(T,"approve"),children:I?"…":"→"})]}),$&&e.jsxs("div",{style:{fontSize:11,color:$.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[$.ok?"✓ ":"✗ ",$.msg]})]},T)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",o&&e.jsx("span",{className:"spinner"})]}),R.length===0&&!o&&e.jsx("div",{className:"muted-txt",children:"No activity"}),R.map((y,T)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[y.level&&e.jsx("span",{style:{fontSize:10,color:L(y.level),fontWeight:600},children:y.level.toUpperCase()}),y.project&&e.jsx("span",{className:"tag",children:y.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(y.timestamp??y.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:y.content??y.summary??""})]},y.id??T))]})]})]})}function be({item:t,call:r,onRefresh:s,isFyiCard:l=!1}){const[d,p]=a.useState(!1),[o,m]=a.useState(""),[u,S]=a.useState(!1),[b,h]=a.useState(!1),[N,k]=a.useState(null),[j,v]=a.useState(null),R=t.id??t.title??"",O=t.title??R,L=async E=>{S(!0),k(null);const I={title:O,action:E};o.trim()&&(I.text=o.trim());const{status:$}=await r("POST","/brain/respond",I).catch(()=>({status:0}));S(!1),$===200?(k({ok:!0,msg:`${E} sent`}),m(""),s()):k({ok:!1,msg:"Failed — retry"})},y=async()=>{if(!o.trim()||b)return;h(!0),v(null);const{status:E}=await r("POST","/brain/respond",{title:O,action:"answer",text:o.trim()}).catch(()=>({status:0}));h(!1),E===200?(m(""),v("sent"),setTimeout(()=>v(null),2e3)):v("error")},T=u||b;return e.jsxs("div",{className:`apv-card${l?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:O,children:O}),t.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>p(E=>!E),children:d?"▲":"▼"})]}),t.summary&&e.jsx("div",{className:`apv-summary${d?" expanded":""}`,children:t.summary}),e.jsxs("div",{className:"apv-meta",children:[t.project&&e.jsx("span",{className:"tag amber",children:t.project}),e.jsx("span",{className:"apv-age",children:Y(t.created_at)}),e.jsx("span",{className:"tag dim",children:t.type??"pending"})]}),e.jsxs("div",{className:"apv-actions",children:[e.jsx("textarea",{className:"apv-msg-input",placeholder:"Message this lane…",value:o,rows:1,onChange:E=>m(E.target.value)}),e.jsxs("div",{className:"apv-btn-row",children:[j==="sent"?e.jsx("span",{style:{fontSize:11,color:"var(--green)",padding:"5px 4px",whiteSpace:"nowrap"},children:"Sent ✓"}):e.jsx("button",{className:"btn-sm btn-primary",disabled:T||!o.trim(),onClick:y,children:b?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:T,onClick:()=>L("approve"),children:u?"…":"✓ Approve"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:T,onClick:()=>L("deny"),children:u?"…":"✗ Deny"})]})]}),j==="error"&&e.jsx("div",{className:"apv-flash",style:{color:"var(--red)"},children:"Failed — retry"}),N&&e.jsxs("div",{className:"apv-flash",style:{color:N.ok?"var(--green)":"var(--red)"},children:[N.ok?"✓ ":"✗ ",N.msg]})]})}function _e({items:t,loading:r,onRefresh:s,err:l,call:d,onHelp:p}){const[o,m]=a.useState(!1),u=t.filter(b=>!ne(b.title)),S=t.filter(b=>ne(b.title));return e.jsxs("div",{className:"apv-wrap","data-tour":"approvals-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[t.length," item",t.length!==1?"s":""," waiting"]}),p&&e.jsx(Z,{onClick:p})]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,disabled:r,children:r?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),l&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:l}),e.jsxs("div",{"data-tour":"apv-section-need",children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:u.length})]}),u.length===0&&!r&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),u.map((b,h)=>e.jsx(be,{item:b,call:d,onRefresh:s},b.id??b.title??h))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:S.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>m(b=>!b),children:o?"▲ hide":"▼ show"})]}),o&&e.jsxs(e.Fragment,{children:[S.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),S.map((b,h)=>e.jsx(be,{item:b,call:d,onRefresh:s,isFyiCard:!0},b.id??b.title??h))]})]})]})}function Be({call:t,onHelp:r}){const[s,l]=a.useState([]),[d,p]=a.useState(!1),[o,m]=a.useState(null),[u,S]=a.useState(""),b=a.useCallback(async()=>{p(!0),m(null);const h=`/brain/cards?limit=30${u?`&project=${encodeURIComponent(u)}`:""}`,{status:N,data:k}=await t("GET",h).catch(()=>({status:0,data:null}));p(!1),N===200?l(Array.isArray(k)?k:(k==null?void 0:k.cards)??[]):m(`HTTP ${N}`)},[t,u]);return a.useEffect(()=>{b()},[b]),a.useEffect(()=>{const h=setInterval(b,3e4);return()=>clearInterval(h)},[b]),e.jsx("div",{className:"full-tab-panel","data-tour":"mail-panel",children:e.jsxs(le,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:d,onHelp:r,children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:u,onChange:h=>S(h.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:b,children:"↻"})]}),o&&e.jsx("div",{className:"error-txt",children:o}),s.map((h,N)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[h.project&&e.jsx("span",{className:"tag",children:h.project}),h.status&&e.jsx("span",{className:`tag ${h.status==="open"?"amber":"green"}`,children:h.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(h.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:h.title}),h.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:h.content})]},h.id??N)),!d&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"}),e.jsx(Fe,{call:t})]})})}function Fe({call:t}){const[r,s]=a.useState([]),[l,d]=a.useState(!1),[p,o]=a.useState(null),[m,u]=a.useState(null),S=a.useCallback(async()=>{d(!0),o(null);const{status:j,data:v}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(d(!1),j!==200){o(`HTTP ${j}`);return}const O=(Array.isArray(v)?v:(v==null?void 0:v.cards)??[]).filter(L=>(L.title??"").toUpperCase().startsWith("HANDOFF")&&(L.content??"").includes("REPLY from SC-"));O.sort((L,y)=>new Date(y.updated_at??y.saved_at??0)-new Date(L.updated_at??L.saved_at??0)),s(O)},[t]);a.useEffect(()=>{S()},[S]),a.useEffect(()=>{const j=setInterval(S,3e4);return()=>clearInterval(j)},[S]);const b=r.slice(0,30),h=j=>{const v=(j.content??"").match(/REPLY from SC-([^\s\n:,]+)/i);return v?`SC-${v[1]}`:j.project??"SC"},N=j=>{const v=j.match(/(?:->|→)\s*(.+)/);return v?v[1].trim():j.replace(/^HANDOFF\s*/i,"").trim()},k=j=>{const v=j.indexOf("REPLY from SC-");return v===-1?j:j.slice(v)};return e.jsxs("div",{style:{marginTop:20,borderTop:"1px solid var(--border)",paddingTop:16},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:13,color:"var(--heading)"},children:"🤖 Auto-Replies"}),l&&e.jsx("span",{className:"spinner"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto",fontSize:11},onClick:S,children:"↻"})]}),e.jsx("div",{style:{fontSize:11,color:"var(--text-dim)",marginBottom:10,lineHeight:1.5},children:"SCs answer their own mail every 5 min — reply-only, never acts."}),p&&e.jsx("div",{className:"error-txt",children:p}),!l&&!p&&b.length===0&&e.jsx("div",{className:"muted-txt",children:"No auto-replies yet"}),b.map((j,v)=>{const R=j.id??j.title??v,O=m===R,L=h(j),y=N(j.title??""),T=j.updated_at??j.saved_at;return e.jsxs("div",{style:{padding:"8px 0",borderBottom:"1px solid var(--border)",cursor:"pointer"},onClick:()=>u(E=>E===R?null:R),children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",minWidth:0},children:[e.jsx("span",{className:"tag",children:L}),e.jsx("span",{style:{fontSize:13,fontWeight:500,color:"var(--text)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:y,children:y}),e.jsx("span",{className:"tag green",children:"✓ replied"}),e.jsxs("span",{style:{fontSize:11,color:"var(--text-dim)",flexShrink:0,whiteSpace:"nowrap"},children:["replied ",Y(T)]})]}),O&&e.jsx("div",{style:{marginTop:8,padding:"10px 12px",background:"var(--panel-2)",borderRadius:"var(--radius-btn)",border:"1px solid var(--border)"},onClick:E=>E.stopPropagation(),children:e.jsx("pre",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",whiteSpace:"pre-wrap",wordBreak:"break-word",lineHeight:1.6,margin:0,maxHeight:320,overflowY:"auto"},children:k(j.content??"")})})]},R)}),r.length>30&&e.jsxs("div",{style:{fontSize:11,color:"var(--text-dim)",paddingTop:8},children:["showing 30 of ",r.length]})]})}function He({logs:t,loading:r,onRefresh:s,err:l,onHelp:d}){const p=o=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[o]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel","data-tour":"activity-panel",children:e.jsxs(le,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:r,onHelp:d,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,children:"↻ Refresh"})}),l&&e.jsx("div",{className:"error-txt",children:l}),t.map((o,m)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[o.level&&e.jsx("span",{style:{fontSize:10,color:p(o.level),fontWeight:600},children:o.level.toUpperCase()}),o.project&&e.jsx("span",{className:"tag",children:o.project}),o.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:o.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(o.timestamp??o.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:o.content??o.summary??""})]},o.id??m)),!r&&!l&&t.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function We({call:t,onHelp:r}){const[s,l]=a.useState([]),[d,p]=a.useState(!1),[o,m]=a.useState(null),[u,S]=a.useState({}),[b,h]=a.useState(""),[N,k]=a.useState(""),[j,v]=a.useState({}),[R,O]=a.useState(!1),[L,y]=a.useState(null),[T,E]=a.useState(""),[I,$]=a.useState({}),[M,H]=a.useState({}),[G,U]=a.useState({}),[c,x]=a.useState(!1),[w,z]=a.useState({project:"",service:"",key:"",value:""}),[C,B]=a.useState(null);a.useEffect(()=>{p(!0),m(null),t("GET","/brain/vault").then(({status:i,data:g})=>{p(!1),i===200&&g?(l(g.projects??[]),S(g.summary??{})):m(`HTTP ${i}`)}).catch(()=>{p(!1),m("Network error")})},[t]),a.useEffect(()=>{b&&(O(!0),y(null),v({}),E(""),$({}),t("GET",`/brain/vault/${encodeURIComponent(b)}`).then(({status:i,data:g})=>{O(!1),i===200&&g?v(g.secrets??{}):y(`HTTP ${i}`)}).catch(()=>{O(!1),y("Network error")}))},[t,b]);const _=async i=>{H(D=>({...D,[i]:!0})),U(D=>({...D,[i]:null}));const{status:g,data:A}=await t("GET",`/brain/vault/${encodeURIComponent(b)}/${encodeURIComponent(i)}/reveal`).catch(()=>({status:0,data:null}));H(D=>({...D,[i]:!1})),g===200&&(A==null?void 0:A.value)!==void 0?$(D=>({...D,[i]:{value:A.value,visible:!0}})):U(D=>({...D,[i]:`HTTP ${g}`}))},V=i=>$(g=>({...g,[i]:{...g[i],visible:!1}})),W=i=>{var g;return(g=navigator.clipboard)==null?void 0:g.writeText(i).catch(()=>{})},J=async i=>{i.preventDefault(),B("loading");const{status:g}=await t("POST","/brain/vault",w).catch(()=>({status:0}));g===200||g===201?(B({ok:!0,msg:`${w.key} saved`}),z({project:"",service:"",key:"",value:""}),setTimeout(()=>{B(null),x(!1)},2500)):B({ok:!1,msg:`HTTP ${g}`})},Q=s.filter(i=>!N||i.toLowerCase().includes(N.toLowerCase())),n=Object.keys(j).filter(i=>!T||i.toLowerCase().includes(T.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},"data-tour":"vault-panel",children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",display:"flex",alignItems:"center",gap:8},children:["Vault — Project Browser",r&&e.jsx(Z,{onClick:r})]}),d&&e.jsx("span",{className:"spinner"})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:o}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:N,onChange:i=>k(i.target.value)}),!d&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:Q.map(i=>{var D;const g=((D=u[i])==null?void 0:D.key_count)??"?",A=b===i;return e.jsxs("button",{onClick:()=>h(i),style:{background:A?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${A?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:A?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:A?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:i}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:g})]},i)})})]}),b&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[b,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[n.length," key",n.length!==1?"s":""]})]}),R&&e.jsx("span",{className:"spinner"})]}),L&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:L}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:T,onChange:i=>E(i.target.value)}),!R&&!L&&n.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),n.map(i=>{const g=j[i]??{},A=I[i],D=M[i],f=G[i];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:i}),g.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:g.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:g.masked_value??"••••••"}),!(A!=null&&A.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>_(i),disabled:D,children:D?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(A==null?void 0:A.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:A.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>W(A.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>V(i),children:"Hide"})]}),f&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:f})]},i)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:c?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{x(i=>!i),B(null)},children:c?"Cancel":"+ Add"})]}),c&&e.jsxs("form",{onSubmit:J,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(i=>e.jsx("input",{className:"compose-input",placeholder:i,value:w[i],onChange:g=>z(A=>({...A,[i]:g.target.value}))},i)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:w.value,onChange:i=>z(g=>({...g,value:i.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:C==="loading",children:C==="loading"?"Saving…":"Save to Vault"}),C&&C!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:C.ok?"var(--green)":"var(--red)"},children:[C.ok?"✓ ":"✗ ",C.msg]})]})]})]})}function Me({onHelp:t}){const[r,s]=a.useState(""),l=r.trim().toLowerCase(),d=(o,m,u=!1)=>{const S=l?m.filter(([b,h])=>b.toLowerCase().includes(l)||h.toLowerCase().includes(l)):m;return S.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:o}),e.jsx("div",{className:"prod-tiles",children:S.map(([b,h])=>e.jsx("a",{href:h,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${u?" svc":""}`,title:h,children:b},b))})]},o)},p=Te.map(o=>[o,`https://${o}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap","data-tour":"products-panel",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[e.jsx("input",{className:"prod-search",style:{flex:1,margin:0},placeholder:"Search products, services, or URLs…",value:r,onChange:o=>s(o.target.value)}),t&&e.jsx(Z,{onClick:t})]}),Object.entries(ue).map(([o,m])=>d(o,m,!1)),d("Render Services (APIs & Backends)",p,!0),l&&Object.values(ue).every(o=>o.filter(([m,u])=>m.toLowerCase().includes(l)||u.toLowerCase().includes(l)).length===0)&&p.filter(([o,m])=>o.toLowerCase().includes(l)||m.toLowerCase().includes(l)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',r,'"']})]})}function Ue({call:t,onHelp:r}){const[s,l]=a.useState({}),[d,p]=a.useState({}),o=async m=>{const{slug:u,subject:S,body:b,label:h}=m;if(!window.confirm(`Send this command to ${u}?

"${S}"`))return;p(v=>({...v,[h]:!0})),l(v=>({...v,[h]:null}));const N=`HANDOFF -> ${u}: ${S}`,{status:k}=await t("POST","/brain/cards",{title:N,project:u,content:b}).catch(()=>({status:0}));p(v=>({...v,[h]:!1}));const j=k===200||k===201;l(v=>({...v,[h]:{ok:j,msg:j?`Sent to ${u}`:`HTTP ${k}`}})),j&&setTimeout(()=>l(v=>({...v,[h]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel","data-tour":"commands-panel",children:e.jsx(le,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},onHelp:r,children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:ze.map(m=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:d[m.label],onClick:()=>o(m),children:d[m.label]?"…":m.label}),s[m.label]&&e.jsxs("div",{style:{fontSize:11,color:s[m.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[s[m.label].ok?"✓ ":"✗ ",s[m.label].msg]})]},m.label))})})})}function Z({onClick:t}){return e.jsx("button",{className:"help-hint-btn",onClick:t,title:"Help for this tab","aria-label":"Help for this tab",children:"?"})}function Ve(t){const l=typeof window<"u"?window.innerWidth:1024,d=typeof window<"u"?window.innerHeight:768,p=Math.min(300,l-32);if(!t)return{position:"fixed",left:Math.max(16,(l-p)/2),top:"50%",transform:"translateY(-50%)",width:p};let o=t.bottom+14,m=t.left+t.width/2-p/2;m=Math.max(16,Math.min(m,l-p-16));const u=170;if(o+u>d-16){const S=t.top-u-14;o=S>=16?S:Math.max(16,d/2-u/2)}return{position:"fixed",top:o,left:m,width:p}}function Ye({step:t,steps:r,onNext:s,onBack:l,onSkip:d,onTabChange:p}){const[o,m]=a.useState(null),u=r[t],S=r.length,b=t===S-1;a.useEffect(()=>{u.tab&&p(u.tab);const N=setTimeout(()=>{if(!u.selector){m(null);return}const k=document.querySelector(u.selector);if(k){try{k.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{}m(k.getBoundingClientRect())}else m(null)},200);return()=>clearTimeout(N)},[t]),a.useEffect(()=>{const N=()=>{if(!u.selector)return;const k=document.querySelector(u.selector);k&&m(k.getBoundingClientRect())};return window.addEventListener("resize",N),()=>window.removeEventListener("resize",N)},[t]);const h=Ve(o);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e4},onClick:N=>N.stopPropagation()}),o?e.jsx("div",{style:{position:"fixed",left:o.left-5,top:o.top-5,width:o.width+10,height:o.height+10,boxShadow:"0 0 0 9999px rgba(13,17,23,0.82)",borderRadius:10,zIndex:10001,pointerEvents:"none",outline:"2px solid var(--violet)",outlineOffset:1,transition:"left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease"}}):e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(13,17,23,0.82)",pointerEvents:"none"}}),e.jsxs("div",{className:"tour-tooltip",style:{...h,zIndex:10002},children:[e.jsx("div",{className:"tour-tooltip-title",children:u.title}),e.jsx("div",{className:"tour-tooltip-body",children:u.body}),e.jsxs("div",{className:"tour-tooltip-footer",children:[e.jsxs("span",{className:"tour-progress",children:[t+1," / ",S]}),e.jsxs("div",{className:"tour-btn-row",children:[t>0&&e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:l,children:"Back"}),e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:d,children:"Skip"}),b?e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:d,children:"Done"}):e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:s,children:"Next →"})]})]})]})]})}const Ge=["All","Sessions","Standups","Build states","Handoffs","Reports","Vault","Other"];function ie(t){const r=(t??"").toUpperCase();return r.startsWith("SESSION")?"Sessions":r.startsWith("STANDUP")?"Standups":r.includes("BUILD_STATE")||r.includes("BUILD STATE")?"Build states":r.startsWith("HANDOFF")?"Handoffs":r.startsWith("REPORT")?"Reports":r.includes("VAULT KEY")||r.startsWith("VAULT")?"Vault":"Other"}function Ke(t){if(!t)return"";const r=t.split(`
`).map(s=>s.trim()).filter(Boolean);for(const s of r)if(/^(STATUS|NEXT|WORKING ON|DONE|IN PROGRESS|TASK)/i.test(s))return s;return r[0]??""}function qe({call:t}){const[r,s]=a.useState("cards"),[l,d]=a.useState([]),[p,o]=a.useState(!1),[m,u]=a.useState(null),[S,b]=a.useState([]),[h,N]=a.useState(""),[k,j]=a.useState("All"),[v,R]=a.useState("All"),[O,L]=a.useState(null),y=a.useCallback(async()=>{const{status:c,data:x}=await t("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));c===200&&b(Array.isArray(x)?x:(x==null?void 0:x.logs)??[])},[t]),T=a.useCallback(async()=>{o(!0),u(null);const{status:c,data:x}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(o(!1),c===200){const w=Array.isArray(x)?x:(x==null?void 0:x.cards)??[];w.sort((z,C)=>new Date(C.updated_at??C.saved_at??0)-new Date(z.updated_at??z.saved_at??0)),d(w)}else{const w=x==null?void 0:x.detail,z=w?`: ${Array.isArray(w)?w.map(C=>C.msg).join(", "):w}`:"";u(`HTTP ${c}${z}`)}},[t]);a.useEffect(()=>{T(),y()},[]);const E=()=>{L(null),T(),y()},I=a.useMemo(()=>{const c={};for(const x of l){const w=x.project??"—";c[w]=(c[w]??0)+1}return Object.entries(c).sort((x,w)=>w[1]-x[1])},[l]),$=a.useMemo(()=>{const c=h.trim().toLowerCase();return l.filter(x=>!(k!=="All"&&(x.project??"—")!==k||v!=="All"&&ie(x.title)!==v||c&&!`${x.title??""} ${x.project??""} ${x.content??""}`.toLowerCase().includes(c)))},[l,k,v,h]),M=$.slice(0,150),H=a.useMemo(()=>{const c=w=>{const z=(w.title??"").toUpperCase();return z.startsWith("SESSION")||z.startsWith("STANDUP")||z.includes("BUILD_STATE")||z.includes("BUILD STATE")},x={};for(const w of l.filter(c)){const z=w.project??"—";(!x[z]||new Date(w.updated_at??w.saved_at??0)>new Date(x[z].updated_at??x[z].saved_at??0))&&(x[z]=w)}return Object.values(x).sort((w,z)=>new Date(z.updated_at??z.saved_at??0)-new Date(w.updated_at??w.saved_at??0))},[l]),G=c=>L(x=>x===c?null:c),U=c=>S.filter(x=>x.project===c).slice(0,8);return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("button",{className:`lib-mode-btn${r==="cards"?" active":""}`,onClick:()=>s("cards"),children:"🔎 All cards"}),e.jsx("button",{className:`lib-mode-btn${r==="board"?" active":""}`,onClick:()=>s("board"),children:"📋 Sessions board"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:E,disabled:p,children:p?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),m&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:m}),r==="cards"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search title, project, content…",value:h,onChange:c=>N(c.target.value)}),e.jsxs("select",{className:"lib-select",value:k,onChange:c=>j(c.target.value),children:[e.jsxs("option",{value:"All",children:["All projects (",l.length,")"]}),I.map(([c,x])=>e.jsxs("option",{value:c,children:[c," (",x,")"]},c))]}),e.jsx("select",{className:"lib-select",value:v,onChange:c=>R(c.target.value),children:Ge.map(c=>e.jsx("option",{value:c,children:c},c))})]}),e.jsx("div",{className:"lib-count-row",children:p?"Loading…":`Showing ${M.length} of ${$.length} card${$.length!==1?"s":""}${$.length>150?" (capped at 150)":""}`}),!p&&!m&&M.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No cards found"}),M.map(c=>{const x=c.id??c.title??"",w=O===x,z=c.updated_at??c.saved_at;return e.jsxs("div",{className:"lib-card-row",onClick:()=>G(x),children:[e.jsx("div",{className:"lib-card-title",title:c.title,children:c.title??"(no title)"}),e.jsxs("div",{className:"lib-card-meta",children:[c.project&&e.jsx("span",{className:"tag",children:c.project}),e.jsx("span",{className:"tag dim",children:ie(c.title)}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(z)})]}),!w&&e.jsx("div",{className:"lib-card-preview",children:c.content??""}),w&&e.jsxs("div",{className:"lib-card-expanded",onClick:C=>C.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:c.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",c.id??"—"," · Saved: ",c.saved_at?new Date(c.saved_at).toLocaleString():"—"," · Updated: ",c.updated_at?new Date(c.updated_at).toLocaleString():"—"]}),c.project&&e.jsxs("div",{className:"lib-logs-section",children:[e.jsxs("div",{className:"lib-logs-title",children:["Recent logs for ",c.project]}),U(c.project).length===0?e.jsx("div",{className:"muted-txt",children:"No logs"}):U(c.project).map((C,B)=>e.jsx("div",{className:"lib-log-row",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[e.jsx("span",{style:{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text-dim)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:C.content??C.summary??""}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:Y(C.logged_at??C.timestamp??C.created_at)})]})},C.id??B))]})]})]},x)})]}),r==="board"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lib-board-legend",children:"Latest session/standup per lane — your live map of what every chat is working on."}),!p&&H.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No session cards found"}),e.jsx("div",{className:"lib-board-grid",children:H.map(c=>{const x=c.id??c.title??"",w=O===x,z=c.updated_at??c.saved_at,C=Ke(c.content??"");return e.jsxs("div",{className:"lib-board-card",onClick:()=>G(x),children:[e.jsx("div",{className:"lib-board-proj",children:c.project??"—"}),e.jsx("div",{className:"lib-board-title",title:c.title,children:c.title??"(no title)"}),e.jsx("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:6},children:e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:Y(z)})}),!w&&e.jsx("div",{className:"lib-board-status",children:C}),w&&e.jsxs("div",{className:"lib-board-expanded",onClick:B=>B.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:c.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",c.id??"—"," · ",c.saved_at?new Date(c.saved_at).toLocaleString():"—"]})]})]},x)})})]})]})}const Je=["result","question","blocked"],Qe=["open","answered","all"];function Xe(){try{const t=(window.location.hash||"").replace(/^#/,""),r=t.includes("?")?t.slice(t.indexOf("?")+1):t,s=new URLSearchParams(r);return{to:s.get("to")??"",from:s.get("from")??""}}catch{return{to:"",from:""}}}function Ze(t){const r=t.title??"";return r.startsWith("SESSION")||r.startsWith("REPORT →")||(t.content??"").includes("FROM CCC")}function de(t,r){const s=new RegExp(`^\\s*${r}:\\s*(.+)$`,"mi").exec(t??"");return s?s[1].trim():""}function et(t){if(t.project)return t.project;const r=t.title??"";return r.startsWith("REPORT →")&&r.slice(8).split(":")[0].trim()||"—"}function tt(t){const r=de(t.content,"FROM CCC");if(r)return r;const s=t.title??"";if(s.startsWith("REPORT →")){const l=s.split(":").slice(1).join(":").trim(),d=l.lastIndexOf(" — ");return d>=0?l.slice(d+3).trim():l}return s}function at(t){return de(t.content,"TYPE")||ie(t.title)}function rt(t){const r=de(t.content,"STATUS");return r?r.split(/\s+/)[0].toLowerCase():"open"}function st(t){return t==="answered"?"green":t==="blocked"?"red":"amber"}function ot(t){return t.updated_at??t.created_at??t.saved_at}async function nt(t){try{return await navigator.clipboard.writeText(t),!0}catch{try{const r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();const s=document.execCommand("copy");return document.body.removeChild(r),s}catch{return!1}}}function it({call:t}){const r=a.useMemo(()=>Xe(),[]),[s,l]=a.useState(r.to),[d,p]=a.useState(r.from),[o,m]=a.useState("result"),[u,S]=a.useState(""),[b,h]=a.useState(null),[N,k]=a.useState(!1),[j,v]=a.useState([]),[R,O]=a.useState(!1),[L,y]=a.useState(null),[T,E]=a.useState("All"),[I,$]=a.useState("open"),[M,H]=a.useState(""),[G,U]=a.useState(null),[c,x]=a.useState(null),w=a.useRef(null),z=a.useCallback((n,i=!0)=>{x({msg:n,ok:i}),w.current&&clearTimeout(w.current),w.current=setTimeout(()=>x(null),3e3)},[]);a.useEffect(()=>()=>{w.current&&clearTimeout(w.current)},[]);const C=a.useCallback(async()=>{O(!0),y(null);const{status:n,data:i}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(O(!1),n===200){const g=Array.isArray(i)?i:(i==null?void 0:i.cards)??[];v(g)}else{const g=i==null?void 0:i.detail,A=g?`: ${Array.isArray(g)?g.map(D=>D.msg).join(", "):g}`:"";y(`HTTP ${n}${A}`)}},[t]);a.useEffect(()=>{C();const n=setInterval(C,3e4);return()=>clearInterval(n)},[C]);const B=a.useMemo(()=>{const n=new Set;for(const i of j)i.project&&n.add(i.project);return[...n].sort((i,g)=>i.localeCompare(g))},[j]),_=a.useMemo(()=>j.filter(Ze).map(n=>({card:n,id:n.id??n.title??"",lane:et(n),task:tt(n),type:at(n),status:rt(n),ts:ot(n)})).sort((n,i)=>new Date(i.ts??0)-new Date(n.ts??0)),[j]),V=a.useMemo(()=>[...new Set(_.map(n=>n.lane))].sort((n,i)=>n.localeCompare(i)),[_]),W=a.useMemo(()=>{const n=M.trim().toLowerCase();return _.filter(i=>!(T!=="All"&&i.lane!==T||I!=="all"&&i.status!==I||n&&!`${i.card.title??""} ${i.lane} ${i.task} ${i.card.content??""}`.toLowerCase().includes(n)))},[_,T,I,M]),J=async n=>{n.preventDefault();const i=s.trim(),g=d.trim(),A=u.trim(),D=[!i&&"To SC",!g&&"From / task",!A&&"Message"].filter(Boolean);if(D.length){h(`Required: ${D.join(", ")}`);return}h(null),k(!0);const{status:f,data:P}=await t("POST","/brain/cards",{title:`REPORT → ${i}: ${o} — ${g}`,project:i,content:`FROM CCC: ${g}
TYPE: ${o}

${A}

STATUS: open
CREATED: ${new Date().toISOString()}`}).catch(()=>({status:0,data:null}));if(k(!1),f===200||f===201)z(`Sent to ${i}`,!0),S(""),C();else{const F=P==null?void 0:P.detail,K=F?`: ${Array.isArray(F)?F.map(re=>re.msg).join(", "):F}`:"";h(`Send failed — HTTP ${f}${K}`)}},Q=async n=>{const i=(n.card.content??"").slice(0,500),g=`Resume CCC task "${n.task}" for ${n.lane}. Last status: ${n.status}.

${i}`,A=await nt(g);z(A?"Copied — paste into a new Claude-in-Chrome tab":"Copy failed — clipboard blocked",A)};return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"ccc-section-title",children:["📡 Relay ",e.jsx("span",{className:"ccc-section-sub",children:"Claude-in-Chrome → SC report"})]}),e.jsxs("form",{onSubmit:J,className:"ccc-form",children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"To SC (lane slug)",list:"ccc-lane-list",value:s,onChange:n=>l(n.target.value)}),e.jsx("datalist",{id:"ccc-lane-list",children:B.map(n=>e.jsx("option",{value:n},n))}),e.jsx("input",{className:"lib-search",placeholder:"From / task",value:d,onChange:n=>p(n.target.value)}),e.jsx("select",{className:"lib-select",value:o,onChange:n=>m(n.target.value),children:Je.map(n=>e.jsx("option",{value:n,children:n},n))})]}),e.jsx("textarea",{className:"lib-search ccc-textarea",placeholder:"Message",rows:5,value:u,onChange:n=>S(n.target.value)}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:8},children:[e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:N,children:N?e.jsx("span",{className:"spinner"}):"Send"}),b&&e.jsx("span",{className:"error-txt",children:b})]})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"🧭 CCC Sessions"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:C,disabled:R,children:R?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search lane, task, content…",value:M,onChange:n=>H(n.target.value)}),e.jsxs("select",{className:"lib-select",value:T,onChange:n=>E(n.target.value),children:[e.jsx("option",{value:"All",children:"All lanes"}),V.map(n=>e.jsx("option",{value:n,children:n},n))]}),e.jsx("select",{className:"lib-select",value:I,onChange:n=>$(n.target.value),children:Qe.map(n=>e.jsx("option",{value:n,children:n},n))})]}),L&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:L}),e.jsx("div",{className:"lib-count-row",children:R&&_.length===0?"Loading…":`Showing ${W.length} of ${_.length} CCC card${_.length!==1?"s":""} · auto-refresh 30s`}),!R&&!L&&W.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No CCC sessions found"}),W.length>0&&e.jsx("div",{className:"ccc-table-wrap",children:e.jsxs("table",{className:"ccc-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Lane"}),e.jsx("th",{children:"Task"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Last update"}),e.jsx("th",{})]})}),e.jsx("tbody",{children:W.map(n=>{const i=G===n.id;return[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("span",{className:"tag",children:n.lane})}),e.jsx("td",{className:"ccc-task",title:n.card.title,children:n.task}),e.jsx("td",{children:e.jsx("span",{className:"tag dim",children:n.type})}),e.jsx("td",{children:e.jsx("span",{className:`tag ${st(n.status)}`,children:n.status})}),e.jsx("td",{style:{color:"var(--text-dim)",whiteSpace:"nowrap"},title:n.ts?new Date(n.ts).toLocaleString():"",children:Y(n.ts)}),e.jsxs("td",{style:{whiteSpace:"nowrap",textAlign:"right"},children:[e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>U(g=>g===n.id?null:n.id),children:i?"Hide":"View"})," ",e.jsx("button",{className:"btn-sm btn-cyan",onClick:()=>Q(n),children:"Continue"})]})]},n.id),i&&e.jsx("tr",{children:e.jsx("td",{colSpan:6,children:e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:0},children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:n.card.title??"(no title)"}),e.jsx("div",{className:"lib-card-full-content",children:n.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",n.card.id??"—"," · Updated: ",n.ts?new Date(n.ts).toLocaleString():"—"]})]})})},`${n.id}-x`)]})})]})})]}),c&&e.jsxs("div",{className:`ccc-toast ${c.ok?"green":"red"}`,children:[c.ok?"✓ ":"✗ ",c.msg]})]})}function lt({targetSection:t,onClearTarget:r,onStartTour:s}){const l=a.useRef({});return a.useEffect(()=>{if(!t)return;const d=l.current[t];d&&d.scrollIntoView({behavior:"smooth",block:"start"}),r==null||r()},[t]),e.jsxs("div",{style:{padding:"20px 20px 32px",maxWidth:680},children:[e.jsxs("div",{className:"help-tour-cta",children:[e.jsxs("div",{className:"help-tour-cta-text",children:[e.jsx("div",{className:"help-tour-cta-title",children:"👑 Interactive Tour"}),"A quick 1-minute walkthrough of every panel and control in the Cockpit."]}),e.jsx("button",{className:"btn-sm btn-primary",onClick:s,children:"Start the Tour"})]}),e.jsx("div",{style:{marginBottom:16,fontSize:11,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"var(--text-dim)"},children:"Quick Reference"}),Re.map(d=>e.jsxs("div",{className:"help-section",ref:p=>{l.current[d.id]=p},children:[e.jsx("div",{className:"help-section-h",children:d.title}),e.jsx("div",{className:"help-section-body",children:d.body})]},d.id)),e.jsxs("div",{className:"help-tips",children:[e.jsx("div",{className:"help-tips-title",children:"Tips"}),e.jsxs("div",{className:"help-tips-body",children:["Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.",`
`,"Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.",`
`,"Click the ? icon in any panel header to jump straight to that panel's help section."]})]})]})}function dt(){const t=a.useRef(!1),r=Ie(),[s,l]=a.useState(()=>sessionStorage.getItem(ee)??""),[d,p]=a.useState(!1),[o,m]=a.useState(null),[u,S]=a.useState(()=>/[?&#]to=/.test(window.location.hash||"")?"CCC":"Dashboard"),[b,h]=a.useState([]),[N,k]=a.useState(!1),[j,v]=a.useState(null),[R,O]=a.useState([]),[L,y]=a.useState(!1),[T,E]=a.useState(null),[I,$]=a.useState(!1),[M,H]=a.useState(0),[G,U]=a.useState(null);a.useEffect(()=>{if(t.current)return;t.current=!0;const f=document.createElement("style");f.textContent=Le,document.head.appendChild(f)},[]),a.useEffect(()=>{if(!s)return;let f=!1;try{f=!!localStorage.getItem(me)}catch{}if(!f){const P=setTimeout(()=>{H(0),$(!0)},1e3);return()=>clearTimeout(P)}},[s]);const c=a.useCallback(()=>{H(0),$(!0)},[]),x=a.useCallback(()=>{$(!1);try{localStorage.setItem(me,"1")}catch{}},[]),w=a.useCallback(()=>{H(f=>f>=he.length-1?(x(),f):f+1)},[x]),z=a.useCallback(()=>H(f=>Math.max(0,f-1)),[]),C=a.useCallback(f=>{U(f),S("Help")},[]),B=Oe(s),_=a.useCallback(async(f,P,F)=>{const K=await B(f,P,F);return K.status===401&&(sessionStorage.removeItem(ee),l(""),p(!0)),K},[B]);a.useEffect(()=>{if(!s){m(null);return}fetch(`${ge}/health`).then(f=>f.json()).then(f=>m((f==null?void 0:f.status)==="ok")).catch(()=>m(!1))},[s]);const V=a.useCallback(async()=>{if(!s)return;k(!0),v(null);const{status:f,data:P}=await _("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(k(!1),f===200){const F=Array.isArray(P)?P:(P==null?void 0:P.items)??(P==null?void 0:P.cards)??[];h(F)}else v(`HTTP ${f}`)},[_,s]),W=a.useCallback(async()=>{if(!s)return;y(!0),E(null);const{status:f,data:P}=await _("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));y(!1),f===200?O(Array.isArray(P)?P:(P==null?void 0:P.logs)??[]):E(`HTTP ${f}`)},[_,s]);a.useEffect(()=>{s&&(V(),W())},[s,V,W]),a.useEffect(()=>{if(!s)return;const f=setInterval(V,3e4);return()=>clearInterval(f)},[s,V]),a.useEffect(()=>{if(!s)return;const f=setInterval(W,3e4);return()=>clearInterval(f)},[s,W]);const J=f=>{sessionStorage.setItem(ee,f),l(f),p(!1)},Q=()=>{sessionStorage.removeItem(ee),l(""),p(!1)},n=o===!0?"var(--green)":o===!1?"var(--red)":"var(--amber)",i=o===!0?"Online":o===!1?"Offline":"Checking",g=b.filter(f=>!ne(f.title)).length,A=g>0?`Approvals (${g})`:"Approvals",D=a.useMemo(()=>{const f=new Date;f.setHours(0,0,0,0);const P=q=>{const se=(q.agent??"").toLowerCase(),X=(q.content??"").toLowerCase();return se==="mail_auto_responder"||X.includes("mail_auto_responder")||X.startsWith("mail_reply_")},F=R.find(P),K=F?F.logged_at??F.timestamp??F.created_at:null,re=R.filter(q=>{const se=q.content??"",X=q.logged_at??q.timestamp??q.created_at;return se.startsWith("mail_reply_")&&X&&new Date(X)>=f}).length,ce=K?(Date.now()-new Date(K).getTime())/6e4:1/0;return{status:ce<10?"green":ce<20?"amber":"red",lastRunTs:K,todayCount:re}},[R]);return e.jsxs("div",{className:"kjle-root",children:[!s&&e.jsx(Pe,{onLogin:J,wrongKey:d}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("span",{style:{fontSize:18,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(te,{color:n,pulse:o===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:n},children:["GW ",i]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:r}),s&&e.jsx("button",{onClick:c,className:"btn-sm btn-secondary",style:{fontSize:11},title:"Replay the guided tour",children:"? Tour"}),s&&e.jsx("button",{onClick:Q,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),s&&e.jsx("div",{className:"tabbar","data-tour":"tabbar",children:Ae.map(f=>e.jsx("button",{"data-tour":f==="Dashboard"?"tab-dashboard":void 0,className:`tab-btn${u===f?" active":""}`,onClick:()=>S(f),children:f==="Approvals"?A:f},f))}),s&&e.jsxs("div",{className:"tab-content",children:[u==="Dashboard"&&e.jsx($e,{gwOk:o,waitingItems:b,waitingLoading:N,onRefreshWaiting:V,waitingErr:j,logs:R,logsLoading:L,call:_,onHelp:()=>C("Dashboard"),autoReplier:D}),u==="Approvals"&&e.jsx(_e,{items:b,loading:N,onRefresh:V,err:j,call:_,onHelp:()=>C("Approvals")}),u==="Mail"&&e.jsx(Be,{call:_,onHelp:()=>C("Mail")}),u==="Activity"&&e.jsx(He,{logs:R,loading:L,onRefresh:W,err:T,onHelp:()=>C("Activity")}),u==="Vault"&&e.jsx(We,{call:_,onHelp:()=>C("Vault")}),u==="Products"&&e.jsx(Me,{onHelp:()=>C("Products")}),u==="Commands"&&e.jsx(Ue,{call:_,onHelp:()=>C("Commands")}),u==="Library"&&e.jsx(qe,{call:_}),u==="CCC"&&e.jsx(it,{call:_}),u==="Help"&&e.jsx(lt,{targetSection:G,onClearTarget:()=>U(null),onStartTour:c})]}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(te,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]}),I&&s&&e.jsx(Ye,{step:M,steps:he,onNext:w,onBack:z,onSkip:x,onTabChange:S})]})}oe.createRoot(document.getElementById("root")).render(e.jsx(ye.StrictMode,{children:e.jsx(dt,{})}));
