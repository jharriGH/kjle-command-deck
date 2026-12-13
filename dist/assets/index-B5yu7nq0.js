import{r as a,a as me,R as ue}from"./react-wGySg1uH.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))d(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&d(o)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function d(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();var de={exports:{}},Y={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var be=a,he=Symbol.for("react.element"),xe=Symbol.for("react.fragment"),ve=Object.prototype.hasOwnProperty,fe=be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ge={key:!0,ref:!0,__self:!0,__source:!0};function ce(t,r,s){var d,n={},i=null,o=null;s!==void 0&&(i=""+s),r.key!==void 0&&(i=""+r.key),r.ref!==void 0&&(o=r.ref);for(d in r)ve.call(r,d)&&!ge.hasOwnProperty(d)&&(n[d]=r[d]);if(t&&t.defaultProps)for(d in r=t.defaultProps,r)n[d]===void 0&&(n[d]=r[d]);return{$$typeof:he,type:t,key:i,ref:o,props:n,_owner:fe.current}}Y.Fragment=xe;Y.jsx=ce;Y.jsxs=ce;de.exports=Y;var e=de.exports,X={},re=me;X.createRoot=re.createRoot,X.hydrateRoot=re.hydrateRoot;const pe="https://kj-ai-gateway.onrender.com",K="gw_key",oe="kje_cockpit_tour_v1",se={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},ye=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],je=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],we=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands","Library","Help"],ke=["standup","session","build_state","build state","report","digest"],Z=t=>{const r=(t??"").toLowerCase();return ke.some(s=>r.includes(s))},ne=[{title:"Welcome to Brain Cockpit",body:"This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",tab:null,selector:null},{title:"Status Strip",body:"At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",tab:"Dashboard",selector:"[data-tour='status-strip']"},{title:"Tabs Bar",body:"Everything is organized into tabs. Click any tab to switch views.",tab:null,selector:"[data-tour='tabbar']"},{title:"Dashboard Tab",body:"Your home view: the status strip, your top approvals, and recent activity.",tab:"Dashboard",selector:"[data-tour='tab-dashboard']"},{title:"Approvals Tab",body:"Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",tab:"Approvals",selector:"[data-tour='approvals-wrap']"},{title:"Approval Card Actions",body:"Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",tab:"Approvals",selector:"[data-tour='apv-section-need']"},{title:"Mail Tab",body:"HANDOFF and REPORT cards between your SC agents.",tab:"Mail",selector:"[data-tour='mail-panel']"},{title:"Activity Tab",body:"A live feed of what your SC agents just did.",tab:"Activity",selector:"[data-tour='activity-panel']"},{title:"Vault Tab",body:"Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",tab:"Vault",selector:"[data-tour='vault-panel']"},{title:"Products Tab",body:"A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",tab:"Products",selector:"[data-tour='products-panel']"},{title:"Commands Tab",body:"One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",tab:"Commands",selector:"[data-tour='commands-panel']"}],Se=[{id:"Dashboard",title:"Dashboard",body:"Your home view. Shows the status strip (service health, today's cost, waiting and error counts) at the top, then your top 3 pending approvals and recent Brain activity side by side."},{id:"Approvals",title:"Approvals",body:`Items waiting on your decision, in two sections:

⛔ Needs your decision — Approve (green ✓) to proceed, Deny (red ✗) to hold.

👀 FYI / acknowledge — Informational digests. Click “▼ show” to expand.

The message box in each card lets you type a note and Send it directly to the SC lane. The card stays open so you can follow up. Approve/Deny also closes the card.`},{id:"Mail",title:"Mail",body:"Brain Cards: HANDOFF and REPORT messages between your SC agents. Use the project filter to narrow by project slug. Cards refresh every 30 seconds."},{id:"Activity",title:"Activity",body:"A live feed of Brain log entries — what your SC agents just did, tagged by project and log level (INFO, WARN, ERROR). Refreshes every 30 seconds. Click ↻ for an immediate refresh."},{id:"Vault",title:"Vault",body:`Secret manager for all Empire projects.

1. Search or click a project in the grid to load its keys.
2. Click Reveal next to any key to show its value.
3. Copy the value or Hide it when done.
4. Use the Add to Vault form to store new variables (project, service, key name, value).`},{id:"Products",title:"Products",body:"A searchable directory of every Empire site, portal, admin panel, and backend service. Click any tile to open in a new tab. Use the search bar to filter by name or URL. Services (orange tiles) are Render-hosted APIs."},{id:"Commands",title:"Commands",body:"One-click Brain tasks: each button sends a pre-filled HANDOFF card to the right SC agent. A confirmation dialog appears before sending. After sending, a status message confirms success or shows the HTTP error code."}],Ne=`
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
`;function Ce(){const[t,r]=a.useState("");return a.useEffect(()=>{const s=()=>{const n=new Date;r(`${String(n.getUTCHours()).padStart(2,"0")}:${String(n.getUTCMinutes()).padStart(2,"0")}:${String(n.getUTCSeconds()).padStart(2,"0")}Z`)};s();const d=setInterval(s,1e3);return()=>clearInterval(d)},[]),t}function ee({color:t,pulse:r=!1,size:s=6}){return e.jsx("span",{className:`sdot${r?" pulse":""}`,style:{width:s,height:s,background:t}})}function te({label:t,badge:r,badgeClass:s="",className:d="",style:n={},children:i,refreshing:o,onHelp:p}){return e.jsxs("div",{className:`panel ${d}`,style:n,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:t}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[o&&e.jsx("span",{className:"spinner"}),r&&e.jsx("span",{className:`panel-badge ${s}`,children:r}),p&&e.jsx(V,{onClick:p})]})]}),e.jsx("div",{className:"panel-body",children:i})]})}function U(t){if(!t)return"—";const r=(Date.now()-new Date(t).getTime())/1e3;return r<5?"just now":r<60?`${Math.floor(r)}s ago`:r<3600?`${Math.floor(r/60)}m ago`:r<86400?`${Math.floor(r/3600)}h ago`:`${Math.floor(r/86400)}d ago`}function ze(t){return a.useCallback(async(s,d,n=null)=>{const i={method:s,headers:{"x-api-key":t,"Content-Type":"application/json"}};n&&(i.body=JSON.stringify(n));const o=await fetch(`${pe}${d}`,i);return{status:o.status,data:o.status!==204?await o.json().catch(()=>null):null}},[t])}function Te({onLogin:t,wrongKey:r}){const[s,d]=a.useState(""),n=i=>{i.preventDefault(),s.trim()&&t(s.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:n,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),r&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:s,onChange:i=>d(i.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function Ae({gwOk:t,waitingCount:r,errorCount:s}){const d=[{name:"Gateway",up:t===!0,down:t===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],n=i=>i.up===!0?"var(--green)":i.down===!0?"var(--red)":"var(--amber)";return e.jsxs("div",{className:"status-strip","data-tour":"status-strip",children:[d.map((i,o)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(ee,{color:n(i),size:6,pulse:i.up===!0}),e.jsx("span",{className:"svc-name",children:i.name}),o<d.length-1&&e.jsx("span",{className:"strip-sep"})]},i.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${r>0?"amber":"neutral"}`,children:r})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${s>0?"red":"neutral"}`,children:s})]})]})}function Ee({gwOk:t,waitingItems:r,waitingLoading:s,onRefreshWaiting:d,waitingErr:n,logs:i,logsLoading:o,call:p,onHelp:m}){const[j,b]=a.useState({}),[x,w]=a.useState({}),f=i.filter(v=>v.level==="error").length,R=r.slice(0,3),N=i.slice(0,5),O=async(v,C)=>{b(k=>({...k,[v]:!0}));const{status:E}=await p("POST","/brain/respond",{title:v,action:C}).catch(()=>({status:0}));b(k=>({...k,[v]:!1})),w(k=>({...k,[v]:{ok:E===200,msg:E===200?`${C} sent`:`HTTP ${E}`}})),E===200&&d()},I=v=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[v]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(Ae,{gwOk:t,waitingCount:r.length,errorCount:f}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",s&&e.jsx("span",{className:"spinner"}),m&&e.jsx(V,{onClick:m})]}),n&&e.jsx("div",{className:"error-txt",children:n}),R.length===0&&!s&&!n&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),R.map(v=>{const C=v.title??v.id??"",E=v.type==="approve",k=j[C],P=x[C];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:C,children:C}),E?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:k,onClick:()=>O(C,"approve"),children:k?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:k,onClick:()=>O(C,"deny"),children:k?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:k,onClick:()=>O(C,"approve"),children:k?"…":"→"})]}),P&&e.jsxs("div",{style:{fontSize:11,color:P.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[P.ok?"✓ ":"✗ ",P.msg]})]},C)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",o&&e.jsx("span",{className:"spinner"})]}),N.length===0&&!o&&e.jsx("div",{className:"muted-txt",children:"No activity"}),N.map((v,C)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[v.level&&e.jsx("span",{style:{fontSize:10,color:I(v.level),fontWeight:600},children:v.level.toUpperCase()}),v.project&&e.jsx("span",{className:"tag",children:v.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:U(v.timestamp??v.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:v.content??v.summary??""})]},v.id??C))]})]})]})}function ie({item:t,call:r,onRefresh:s,isFyiCard:d=!1}){const[n,i]=a.useState(!1),[o,p]=a.useState(""),[m,j]=a.useState(!1),[b,x]=a.useState(!1),[w,f]=a.useState(null),[R,N]=a.useState(null),O=t.id??t.title??"",I=t.title??O,v=async k=>{j(!0),f(null);const P={title:I,action:k};o.trim()&&(P.text=o.trim());const{status:L}=await r("POST","/brain/respond",P).catch(()=>({status:0}));j(!1),L===200?(f({ok:!0,msg:`${k} sent`}),p(""),s()):f({ok:!1,msg:"Failed — retry"})},C=async()=>{if(!o.trim()||b)return;x(!0),N(null);const{status:k}=await r("POST","/brain/respond",{title:I,action:"answer",text:o.trim()}).catch(()=>({status:0}));x(!1),k===200?(p(""),N("sent"),setTimeout(()=>N(null),2e3)):N("error")},E=m||b;return e.jsxs("div",{className:`apv-card${d?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:I,children:I}),t.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>i(k=>!k),children:n?"▲":"▼"})]}),t.summary&&e.jsx("div",{className:`apv-summary${n?" expanded":""}`,children:t.summary}),e.jsxs("div",{className:"apv-meta",children:[t.project&&e.jsx("span",{className:"tag amber",children:t.project}),e.jsx("span",{className:"apv-age",children:U(t.created_at)}),e.jsx("span",{className:"tag dim",children:t.type??"pending"})]}),e.jsxs("div",{className:"apv-actions",children:[e.jsx("textarea",{className:"apv-msg-input",placeholder:"Message this lane…",value:o,rows:1,onChange:k=>p(k.target.value)}),e.jsxs("div",{className:"apv-btn-row",children:[R==="sent"?e.jsx("span",{style:{fontSize:11,color:"var(--green)",padding:"5px 4px",whiteSpace:"nowrap"},children:"Sent ✓"}):e.jsx("button",{className:"btn-sm btn-primary",disabled:E||!o.trim(),onClick:C,children:b?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:E,onClick:()=>v("approve"),children:m?"…":"✓ Approve"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:E,onClick:()=>v("deny"),children:m?"…":"✗ Deny"})]})]}),R==="error"&&e.jsx("div",{className:"apv-flash",style:{color:"var(--red)"},children:"Failed — retry"}),w&&e.jsxs("div",{className:"apv-flash",style:{color:w.ok?"var(--green)":"var(--red)"},children:[w.ok?"✓ ":"✗ ",w.msg]})]})}function Re({items:t,loading:r,onRefresh:s,err:d,call:n,onHelp:i}){const[o,p]=a.useState(!1),m=t.filter(b=>!Z(b.title)),j=t.filter(b=>Z(b.title));return e.jsxs("div",{className:"apv-wrap","data-tour":"approvals-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[t.length," item",t.length!==1?"s":""," waiting"]}),i&&e.jsx(V,{onClick:i})]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,disabled:r,children:r?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),d&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:d}),e.jsxs("div",{"data-tour":"apv-section-need",children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:m.length})]}),m.length===0&&!r&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),m.map((b,x)=>e.jsx(ie,{item:b,call:n,onRefresh:s},b.id??b.title??x))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:j.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>p(b=>!b),children:o?"▲ hide":"▼ show"})]}),o&&e.jsxs(e.Fragment,{children:[j.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),j.map((b,x)=>e.jsx(ie,{item:b,call:n,onRefresh:s,isFyiCard:!0},b.id??b.title??x))]})]})]})}function Ie({call:t,onHelp:r}){const[s,d]=a.useState([]),[n,i]=a.useState(!1),[o,p]=a.useState(null),[m,j]=a.useState(""),b=a.useCallback(async()=>{i(!0),p(null);const x=`/brain/cards?limit=30${m?`&project=${encodeURIComponent(m)}`:""}`,{status:w,data:f}=await t("GET",x).catch(()=>({status:0,data:null}));i(!1),w===200?d(Array.isArray(f)?f:(f==null?void 0:f.cards)??[]):p(`HTTP ${w}`)},[t,m]);return a.useEffect(()=>{b()},[b]),a.useEffect(()=>{const x=setInterval(b,3e4);return()=>clearInterval(x)},[b]),e.jsx("div",{className:"full-tab-panel","data-tour":"mail-panel",children:e.jsxs(te,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:n,onHelp:r,children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:m,onChange:x=>j(x.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:b,children:"↻"})]}),o&&e.jsx("div",{className:"error-txt",children:o}),s.map((x,w)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[x.project&&e.jsx("span",{className:"tag",children:x.project}),x.status&&e.jsx("span",{className:`tag ${x.status==="open"?"amber":"green"}`,children:x.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:U(x.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:x.title}),x.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:x.content})]},x.id??w)),!n&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"})]})})}function Le({logs:t,loading:r,onRefresh:s,err:d,onHelp:n}){const i=o=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[o]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel","data-tour":"activity-panel",children:e.jsxs(te,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:r,onHelp:n,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,children:"↻ Refresh"})}),d&&e.jsx("div",{className:"error-txt",children:d}),t.map((o,p)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[o.level&&e.jsx("span",{style:{fontSize:10,color:i(o.level),fontWeight:600},children:o.level.toUpperCase()}),o.project&&e.jsx("span",{className:"tag",children:o.project}),o.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:o.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:U(o.timestamp??o.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:o.content??o.summary??""})]},o.id??p)),!r&&!d&&t.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function Oe({call:t,onHelp:r}){const[s,d]=a.useState([]),[n,i]=a.useState(!1),[o,p]=a.useState(null),[m,j]=a.useState({}),[b,x]=a.useState(""),[w,f]=a.useState(""),[R,N]=a.useState({}),[O,I]=a.useState(!1),[v,C]=a.useState(null),[E,k]=a.useState(""),[P,L]=a.useState({}),[H,F]=a.useState({}),[G,_]=a.useState({}),[l,h]=a.useState(!1),[y,z]=a.useState({project:"",service:"",key:"",value:""}),[S,B]=a.useState(null);a.useEffect(()=>{i(!0),p(null),t("GET","/brain/vault").then(({status:u,data:g})=>{i(!1),u===200&&g?(d(g.projects??[]),j(g.summary??{})):p(`HTTP ${u}`)}).catch(()=>{i(!1),p("Network error")})},[t]),a.useEffect(()=>{b&&(I(!0),C(null),N({}),k(""),L({}),t("GET",`/brain/vault/${encodeURIComponent(b)}`).then(({status:u,data:g})=>{I(!1),u===200&&g?N(g.secrets??{}):C(`HTTP ${u}`)}).catch(()=>{I(!1),C("Network error")}))},[t,b]);const D=async u=>{F(c=>({...c,[u]:!0})),_(c=>({...c,[u]:null}));const{status:g,data:T}=await t("GET",`/brain/vault/${encodeURIComponent(b)}/${encodeURIComponent(u)}/reveal`).catch(()=>({status:0,data:null}));F(c=>({...c,[u]:!1})),g===200&&(T==null?void 0:T.value)!==void 0?L(c=>({...c,[u]:{value:T.value,visible:!0}})):_(c=>({...c,[u]:`HTTP ${g}`}))},$=u=>L(g=>({...g,[u]:{...g[u],visible:!1}})),W=u=>{var g;return(g=navigator.clipboard)==null?void 0:g.writeText(u).catch(()=>{})},q=async u=>{u.preventDefault(),B("loading");const{status:g}=await t("POST","/brain/vault",y).catch(()=>({status:0}));g===200||g===201?(B({ok:!0,msg:`${y.key} saved`}),z({project:"",service:"",key:"",value:""}),setTimeout(()=>{B(null),h(!1)},2500)):B({ok:!1,msg:`HTTP ${g}`})},J=s.filter(u=>!w||u.toLowerCase().includes(w.toLowerCase())),M=Object.keys(R).filter(u=>!E||u.toLowerCase().includes(E.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},"data-tour":"vault-panel",children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",display:"flex",alignItems:"center",gap:8},children:["Vault — Project Browser",r&&e.jsx(V,{onClick:r})]}),n&&e.jsx("span",{className:"spinner"})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:o}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:w,onChange:u=>f(u.target.value)}),!n&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:J.map(u=>{var c;const g=((c=m[u])==null?void 0:c.key_count)??"?",T=b===u;return e.jsxs("button",{onClick:()=>x(u),style:{background:T?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${T?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:T?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:T?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:u}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:g})]},u)})})]}),b&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[b,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[M.length," key",M.length!==1?"s":""]})]}),O&&e.jsx("span",{className:"spinner"})]}),v&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:v}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:E,onChange:u=>k(u.target.value)}),!O&&!v&&M.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),M.map(u=>{const g=R[u]??{},T=P[u],c=H[u],A=G[u];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:u}),g.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:g.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:g.masked_value??"••••••"}),!(T!=null&&T.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>D(u),disabled:c,children:c?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(T==null?void 0:T.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:T.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>W(T.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>$(u),children:"Hide"})]}),A&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:A})]},u)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:l?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{h(u=>!u),B(null)},children:l?"Cancel":"+ Add"})]}),l&&e.jsxs("form",{onSubmit:q,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(u=>e.jsx("input",{className:"compose-input",placeholder:u,value:y[u],onChange:g=>z(T=>({...T,[u]:g.target.value}))},u)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:y.value,onChange:u=>z(g=>({...g,value:u.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:S==="loading",children:S==="loading"?"Saving…":"Save to Vault"}),S&&S!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:S.ok?"var(--green)":"var(--red)"},children:[S.ok?"✓ ":"✗ ",S.msg]})]})]})]})}function Pe({onHelp:t}){const[r,s]=a.useState(""),d=r.trim().toLowerCase(),n=(o,p,m=!1)=>{const j=d?p.filter(([b,x])=>b.toLowerCase().includes(d)||x.toLowerCase().includes(d)):p;return j.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:o}),e.jsx("div",{className:"prod-tiles",children:j.map(([b,x])=>e.jsx("a",{href:x,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${m?" svc":""}`,title:x,children:b},b))})]},o)},i=ye.map(o=>[o,`https://${o}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap","data-tour":"products-panel",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[e.jsx("input",{className:"prod-search",style:{flex:1,margin:0},placeholder:"Search products, services, or URLs…",value:r,onChange:o=>s(o.target.value)}),t&&e.jsx(V,{onClick:t})]}),Object.entries(se).map(([o,p])=>n(o,p,!1)),n("Render Services (APIs & Backends)",i,!0),d&&Object.values(se).every(o=>o.filter(([p,m])=>p.toLowerCase().includes(d)||m.toLowerCase().includes(d)).length===0)&&i.filter(([o,p])=>o.toLowerCase().includes(d)||p.toLowerCase().includes(d)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',r,'"']})]})}function Be({call:t,onHelp:r}){const[s,d]=a.useState({}),[n,i]=a.useState({}),o=async p=>{const{slug:m,subject:j,body:b,label:x}=p;if(!window.confirm(`Send this command to ${m}?

"${j}"`))return;i(N=>({...N,[x]:!0})),d(N=>({...N,[x]:null}));const w=`HANDOFF -> ${m}: ${j}`,{status:f}=await t("POST","/brain/cards",{title:w,project:m,content:b}).catch(()=>({status:0}));i(N=>({...N,[x]:!1}));const R=f===200||f===201;d(N=>({...N,[x]:{ok:R,msg:R?`Sent to ${m}`:`HTTP ${f}`}})),R&&setTimeout(()=>d(N=>({...N,[x]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel","data-tour":"commands-panel",children:e.jsx(te,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},onHelp:r,children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:je.map(p=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:n[p.label],onClick:()=>o(p),children:n[p.label]?"…":p.label}),s[p.label]&&e.jsxs("div",{style:{fontSize:11,color:s[p.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[s[p.label].ok?"✓ ":"✗ ",s[p.label].msg]})]},p.label))})})})}function V({onClick:t}){return e.jsx("button",{className:"help-hint-btn",onClick:t,title:"Help for this tab","aria-label":"Help for this tab",children:"?"})}function De(t){const d=typeof window<"u"?window.innerWidth:1024,n=typeof window<"u"?window.innerHeight:768,i=Math.min(300,d-32);if(!t)return{position:"fixed",left:Math.max(16,(d-i)/2),top:"50%",transform:"translateY(-50%)",width:i};let o=t.bottom+14,p=t.left+t.width/2-i/2;p=Math.max(16,Math.min(p,d-i-16));const m=170;if(o+m>n-16){const j=t.top-m-14;o=j>=16?j:Math.max(16,n/2-m/2)}return{position:"fixed",top:o,left:p,width:i}}function Fe({step:t,steps:r,onNext:s,onBack:d,onSkip:n,onTabChange:i}){const[o,p]=a.useState(null),m=r[t],j=r.length,b=t===j-1;a.useEffect(()=>{m.tab&&i(m.tab);const w=setTimeout(()=>{if(!m.selector){p(null);return}const f=document.querySelector(m.selector);if(f){try{f.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{}p(f.getBoundingClientRect())}else p(null)},200);return()=>clearTimeout(w)},[t]),a.useEffect(()=>{const w=()=>{if(!m.selector)return;const f=document.querySelector(m.selector);f&&p(f.getBoundingClientRect())};return window.addEventListener("resize",w),()=>window.removeEventListener("resize",w)},[t]);const x=De(o);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e4},onClick:w=>w.stopPropagation()}),o?e.jsx("div",{style:{position:"fixed",left:o.left-5,top:o.top-5,width:o.width+10,height:o.height+10,boxShadow:"0 0 0 9999px rgba(13,17,23,0.82)",borderRadius:10,zIndex:10001,pointerEvents:"none",outline:"2px solid var(--violet)",outlineOffset:1,transition:"left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease"}}):e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(13,17,23,0.82)",pointerEvents:"none"}}),e.jsxs("div",{className:"tour-tooltip",style:{...x,zIndex:10002},children:[e.jsx("div",{className:"tour-tooltip-title",children:m.title}),e.jsx("div",{className:"tour-tooltip-body",children:m.body}),e.jsxs("div",{className:"tour-tooltip-footer",children:[e.jsxs("span",{className:"tour-progress",children:[t+1," / ",j]}),e.jsxs("div",{className:"tour-btn-row",children:[t>0&&e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:d,children:"Back"}),e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:n,children:"Skip"}),b?e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:n,children:"Done"}):e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:s,children:"Next →"})]})]})]})]})}const _e=["All","Sessions","Standups","Build states","Handoffs","Reports","Vault","Other"];function le(t){const r=(t??"").toUpperCase();return r.startsWith("SESSION")?"Sessions":r.startsWith("STANDUP")?"Standups":r.includes("BUILD_STATE")||r.includes("BUILD STATE")?"Build states":r.startsWith("HANDOFF")?"Handoffs":r.startsWith("REPORT")?"Reports":r.includes("VAULT KEY")||r.startsWith("VAULT")?"Vault":"Other"}function $e(t){if(!t)return"";const r=t.split(`
`).map(s=>s.trim()).filter(Boolean);for(const s of r)if(/^(STATUS|NEXT|WORKING ON|DONE|IN PROGRESS|TASK)/i.test(s))return s;return r[0]??""}function He({call:t}){const[r,s]=a.useState("cards"),[d,n]=a.useState([]),[i,o]=a.useState(!1),[p,m]=a.useState(null),[j,b]=a.useState([]),[x,w]=a.useState(""),[f,R]=a.useState("All"),[N,O]=a.useState("All"),[I,v]=a.useState(null),C=a.useCallback(async()=>{const{status:l,data:h}=await t("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));l===200&&b(Array.isArray(h)?h:(h==null?void 0:h.logs)??[])},[t]),E=a.useCallback(async()=>{o(!0),m(null);const{status:l,data:h}=await t("GET","/brain/cards?limit=500").catch(()=>({status:0,data:null}));if(o(!1),l===200){const y=Array.isArray(h)?h:(h==null?void 0:h.cards)??[];y.sort((z,S)=>new Date(S.updated_at??S.saved_at??0)-new Date(z.updated_at??z.saved_at??0)),n(y)}else m(`HTTP ${l}`)},[t]);a.useEffect(()=>{E(),C()},[]);const k=()=>{v(null),E(),C()},P=a.useMemo(()=>{const l={};for(const h of d){const y=h.project??"—";l[y]=(l[y]??0)+1}return Object.entries(l).sort((h,y)=>y[1]-h[1])},[d]),L=a.useMemo(()=>{const l=x.trim().toLowerCase();return d.filter(h=>!(f!=="All"&&(h.project??"—")!==f||N!=="All"&&le(h.title)!==N||l&&!`${h.title??""} ${h.project??""} ${h.content??""}`.toLowerCase().includes(l)))},[d,f,N,x]),H=L.slice(0,150),F=a.useMemo(()=>{const l=y=>{const z=(y.title??"").toUpperCase();return z.startsWith("SESSION")||z.startsWith("STANDUP")||z.includes("BUILD_STATE")||z.includes("BUILD STATE")},h={};for(const y of d.filter(l)){const z=y.project??"—";(!h[z]||new Date(y.updated_at??y.saved_at??0)>new Date(h[z].updated_at??h[z].saved_at??0))&&(h[z]=y)}return Object.values(h).sort((y,z)=>new Date(z.updated_at??z.saved_at??0)-new Date(y.updated_at??y.saved_at??0))},[d]),G=l=>v(h=>h===l?null:l),_=l=>j.filter(h=>h.project===l).slice(0,8);return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("button",{className:`lib-mode-btn${r==="cards"?" active":""}`,onClick:()=>s("cards"),children:"🔎 All cards"}),e.jsx("button",{className:`lib-mode-btn${r==="board"?" active":""}`,onClick:()=>s("board"),children:"📋 Sessions board"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:k,disabled:i,children:i?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),p&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:p}),r==="cards"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search title, project, content…",value:x,onChange:l=>w(l.target.value)}),e.jsxs("select",{className:"lib-select",value:f,onChange:l=>R(l.target.value),children:[e.jsxs("option",{value:"All",children:["All projects (",d.length,")"]}),P.map(([l,h])=>e.jsxs("option",{value:l,children:[l," (",h,")"]},l))]}),e.jsx("select",{className:"lib-select",value:N,onChange:l=>O(l.target.value),children:_e.map(l=>e.jsx("option",{value:l,children:l},l))})]}),e.jsx("div",{className:"lib-count-row",children:i?"Loading…":`Showing ${H.length} of ${L.length} card${L.length!==1?"s":""}${L.length>150?" (capped at 150)":""}`}),!i&&!p&&H.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No cards found"}),H.map(l=>{const h=l.id??l.title??"",y=I===h,z=l.updated_at??l.saved_at;return e.jsxs("div",{className:"lib-card-row",onClick:()=>G(h),children:[e.jsx("div",{className:"lib-card-title",title:l.title,children:l.title??"(no title)"}),e.jsxs("div",{className:"lib-card-meta",children:[l.project&&e.jsx("span",{className:"tag",children:l.project}),e.jsx("span",{className:"tag dim",children:le(l.title)}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:U(z)})]}),!y&&e.jsx("div",{className:"lib-card-preview",children:l.content??""}),y&&e.jsxs("div",{className:"lib-card-expanded",onClick:S=>S.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:l.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",l.id??"—"," · Saved: ",l.saved_at?new Date(l.saved_at).toLocaleString():"—"," · Updated: ",l.updated_at?new Date(l.updated_at).toLocaleString():"—"]}),l.project&&e.jsxs("div",{className:"lib-logs-section",children:[e.jsxs("div",{className:"lib-logs-title",children:["Recent logs for ",l.project]}),_(l.project).length===0?e.jsx("div",{className:"muted-txt",children:"No logs"}):_(l.project).map((S,B)=>e.jsx("div",{className:"lib-log-row",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[e.jsx("span",{style:{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text-dim)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:S.content??S.summary??""}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:U(S.logged_at??S.timestamp??S.created_at)})]})},S.id??B))]})]})]},h)})]}),r==="board"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lib-board-legend",children:"Latest session/standup per lane — your live map of what every chat is working on."}),!i&&F.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No session cards found"}),e.jsx("div",{className:"lib-board-grid",children:F.map(l=>{const h=l.id??l.title??"",y=I===h,z=l.updated_at??l.saved_at,S=$e(l.content??"");return e.jsxs("div",{className:"lib-board-card",onClick:()=>G(h),children:[e.jsx("div",{className:"lib-board-proj",children:l.project??"—"}),e.jsx("div",{className:"lib-board-title",title:l.title,children:l.title??"(no title)"}),e.jsx("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:6},children:e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:U(z)})}),!y&&e.jsx("div",{className:"lib-board-status",children:S}),y&&e.jsxs("div",{className:"lib-board-expanded",onClick:B=>B.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:l.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",l.id??"—"," · ",l.saved_at?new Date(l.saved_at).toLocaleString():"—"]})]})]},h)})})]})]})}function We({targetSection:t,onClearTarget:r,onStartTour:s}){const d=a.useRef({});return a.useEffect(()=>{if(!t)return;const n=d.current[t];n&&n.scrollIntoView({behavior:"smooth",block:"start"}),r==null||r()},[t]),e.jsxs("div",{style:{padding:"20px 20px 32px",maxWidth:680},children:[e.jsxs("div",{className:"help-tour-cta",children:[e.jsxs("div",{className:"help-tour-cta-text",children:[e.jsx("div",{className:"help-tour-cta-title",children:"👑 Interactive Tour"}),"A quick 1-minute walkthrough of every panel and control in the Cockpit."]}),e.jsx("button",{className:"btn-sm btn-primary",onClick:s,children:"Start the Tour"})]}),e.jsx("div",{style:{marginBottom:16,fontSize:11,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"var(--text-dim)"},children:"Quick Reference"}),Se.map(n=>e.jsxs("div",{className:"help-section",ref:i=>{d.current[n.id]=i},children:[e.jsx("div",{className:"help-section-h",children:n.title}),e.jsx("div",{className:"help-section-body",children:n.body})]},n.id)),e.jsxs("div",{className:"help-tips",children:[e.jsx("div",{className:"help-tips-title",children:"Tips"}),e.jsxs("div",{className:"help-tips-body",children:["Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.",`
`,"Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.",`
`,"Click the ? icon in any panel header to jump straight to that panel's help section."]})]})]})}function Me(){const t=a.useRef(!1),r=Ce(),[s,d]=a.useState(()=>sessionStorage.getItem(K)??""),[n,i]=a.useState(!1),[o,p]=a.useState(null),[m,j]=a.useState("Dashboard"),[b,x]=a.useState([]),[w,f]=a.useState(!1),[R,N]=a.useState(null),[O,I]=a.useState([]),[v,C]=a.useState(!1),[E,k]=a.useState(null),[P,L]=a.useState(!1),[H,F]=a.useState(0),[G,_]=a.useState(null);a.useEffect(()=>{if(t.current)return;t.current=!0;const c=document.createElement("style");c.textContent=Ne,document.head.appendChild(c)},[]),a.useEffect(()=>{if(!s)return;let c=!1;try{c=!!localStorage.getItem(oe)}catch{}if(!c){const A=setTimeout(()=>{F(0),L(!0)},1e3);return()=>clearTimeout(A)}},[s]);const l=a.useCallback(()=>{F(0),L(!0)},[]),h=a.useCallback(()=>{L(!1);try{localStorage.setItem(oe,"1")}catch{}},[]),y=a.useCallback(()=>{F(c=>c>=ne.length-1?(h(),c):c+1)},[h]),z=a.useCallback(()=>F(c=>Math.max(0,c-1)),[]),S=a.useCallback(c=>{_(c),j("Help")},[]),B=ze(s),D=a.useCallback(async(c,A,Q)=>{const ae=await B(c,A,Q);return ae.status===401&&(sessionStorage.removeItem(K),d(""),i(!0)),ae},[B]);a.useEffect(()=>{if(!s){p(null);return}fetch(`${pe}/health`).then(c=>c.json()).then(c=>p((c==null?void 0:c.status)==="ok")).catch(()=>p(!1))},[s]);const $=a.useCallback(async()=>{if(!s)return;f(!0),N(null);const{status:c,data:A}=await D("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(f(!1),c===200){const Q=Array.isArray(A)?A:(A==null?void 0:A.items)??(A==null?void 0:A.cards)??[];x(Q)}else N(`HTTP ${c}`)},[D,s]),W=a.useCallback(async()=>{if(!s)return;C(!0),k(null);const{status:c,data:A}=await D("GET","/brain/logs?limit=40").catch(()=>({status:0,data:null}));C(!1),c===200?I(Array.isArray(A)?A:(A==null?void 0:A.logs)??[]):k(`HTTP ${c}`)},[D,s]);a.useEffect(()=>{s&&($(),W())},[s,$,W]),a.useEffect(()=>{if(!s)return;const c=setInterval($,3e4);return()=>clearInterval(c)},[s,$]),a.useEffect(()=>{if(!s)return;const c=setInterval(W,3e4);return()=>clearInterval(c)},[s,W]);const q=c=>{sessionStorage.setItem(K,c),d(c),i(!1)},J=()=>{sessionStorage.removeItem(K),d(""),i(!1)},M=o===!0?"var(--green)":o===!1?"var(--red)":"var(--amber)",u=o===!0?"Online":o===!1?"Offline":"Checking",g=b.filter(c=>!Z(c.title)).length,T=g>0?`Approvals (${g})`:"Approvals";return e.jsxs("div",{className:"kjle-root",children:[!s&&e.jsx(Te,{onLogin:q,wrongKey:n}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("span",{style:{fontSize:18,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(ee,{color:M,pulse:o===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:M},children:["GW ",u]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:r}),s&&e.jsx("button",{onClick:l,className:"btn-sm btn-secondary",style:{fontSize:11},title:"Replay the guided tour",children:"? Tour"}),s&&e.jsx("button",{onClick:J,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),s&&e.jsx("div",{className:"tabbar","data-tour":"tabbar",children:we.map(c=>e.jsx("button",{"data-tour":c==="Dashboard"?"tab-dashboard":void 0,className:`tab-btn${m===c?" active":""}`,onClick:()=>j(c),children:c==="Approvals"?T:c},c))}),s&&e.jsxs("div",{className:"tab-content",children:[m==="Dashboard"&&e.jsx(Ee,{gwOk:o,waitingItems:b,waitingLoading:w,onRefreshWaiting:$,waitingErr:R,logs:O,logsLoading:v,call:D,onHelp:()=>S("Dashboard")}),m==="Approvals"&&e.jsx(Re,{items:b,loading:w,onRefresh:$,err:R,call:D,onHelp:()=>S("Approvals")}),m==="Mail"&&e.jsx(Ie,{call:D,onHelp:()=>S("Mail")}),m==="Activity"&&e.jsx(Le,{logs:O,loading:v,onRefresh:W,err:E,onHelp:()=>S("Activity")}),m==="Vault"&&e.jsx(Oe,{call:D,onHelp:()=>S("Vault")}),m==="Products"&&e.jsx(Pe,{onHelp:()=>S("Products")}),m==="Commands"&&e.jsx(Be,{call:D,onHelp:()=>S("Commands")}),m==="Library"&&e.jsx(He,{call:D}),m==="Help"&&e.jsx(We,{targetSection:G,onClearTarget:()=>_(null),onStartTour:l})]}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(ee,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]}),P&&s&&e.jsx(Fe,{step:H,steps:ne,onNext:y,onBack:z,onSkip:h,onTabChange:j})]})}X.createRoot(document.getElementById("root")).render(e.jsx(ue.StrictMode,{children:e.jsx(Me,{})}));
