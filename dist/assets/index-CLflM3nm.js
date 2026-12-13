import{r,a as pe,R as me}from"./react-wGySg1uH.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const t of i.addedNodes)t.tagName==="LINK"&&t.rel==="modulepreload"&&l(t)}).observe(document,{childList:!0,subtree:!0});function o(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function l(s){if(s.ep)return;s.ep=!0;const i=o(s);fetch(s.href,i)}})();var le={exports:{}},G={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ue=r,he=Symbol.for("react.element"),be=Symbol.for("react.fragment"),ve=Object.prototype.hasOwnProperty,xe=ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ge={key:!0,ref:!0,__self:!0,__source:!0};function de(a,n,o){var l,s={},i=null,t=null;o!==void 0&&(i=""+o),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(t=n.ref);for(l in n)ve.call(n,l)&&!ge.hasOwnProperty(l)&&(s[l]=n[l]);if(a&&a.defaultProps)for(l in n=a.defaultProps,n)s[l]===void 0&&(s[l]=n[l]);return{$$typeof:he,type:a,key:i,ref:t,props:s,_owner:xe.current}}G.Fragment=be;G.jsx=de;G.jsxs=de;le.exports=G;var e=le.exports,Z={},re=pe;Z.createRoot=re.createRoot,Z.hydrateRoot=re.hydrateRoot;const ce="https://kj-ai-gateway.onrender.com",U="gw_key",oe="kje_cockpit_tour_v1",se={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},fe=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],ye=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],je=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands","Help"],we=["standup","session","build_state","build state","report","digest"],X=a=>{const n=(a??"").toLowerCase();return we.some(o=>n.includes(o))},ne=[{title:"Welcome to Brain Cockpit",body:"This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",tab:null,selector:null},{title:"Status Strip",body:"At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",tab:"Dashboard",selector:"[data-tour='status-strip']"},{title:"Tabs Bar",body:"Everything is organized into tabs. Click any tab to switch views.",tab:null,selector:"[data-tour='tabbar']"},{title:"Dashboard Tab",body:"Your home view: the status strip, your top approvals, and recent activity.",tab:"Dashboard",selector:"[data-tour='tab-dashboard']"},{title:"Approvals Tab",body:"Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",tab:"Approvals",selector:"[data-tour='approvals-wrap']"},{title:"Approval Card Actions",body:"Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",tab:"Approvals",selector:"[data-tour='apv-section-need']"},{title:"Mail Tab",body:"HANDOFF and REPORT cards between your SC agents.",tab:"Mail",selector:"[data-tour='mail-panel']"},{title:"Activity Tab",body:"A live feed of what your SC agents just did.",tab:"Activity",selector:"[data-tour='activity-panel']"},{title:"Vault Tab",body:"Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",tab:"Vault",selector:"[data-tour='vault-panel']"},{title:"Products Tab",body:"A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",tab:"Products",selector:"[data-tour='products-panel']"},{title:"Commands Tab",body:"One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",tab:"Commands",selector:"[data-tour='commands-panel']"}],ke=[{id:"Dashboard",title:"Dashboard",body:"Your home view. Shows the status strip (service health, today's cost, waiting and error counts) at the top, then your top 3 pending approvals and recent Brain activity side by side."},{id:"Approvals",title:"Approvals",body:`Items waiting on your decision, in two sections:

⛔ Needs your decision — Approve (green ✓) to proceed, Deny (red ✗) to hold.

👀 FYI / acknowledge — Informational digests. Click “▼ show” to expand.

The message box in each card lets you type a note and Send it directly to the SC lane. The card stays open so you can follow up. Approve/Deny also closes the card.`},{id:"Mail",title:"Mail",body:"Brain Cards: HANDOFF and REPORT messages between your SC agents. Use the project filter to narrow by project slug. Cards refresh every 30 seconds."},{id:"Activity",title:"Activity",body:"A live feed of Brain log entries — what your SC agents just did, tagged by project and log level (INFO, WARN, ERROR). Refreshes every 30 seconds. Click ↻ for an immediate refresh."},{id:"Vault",title:"Vault",body:`Secret manager for all Empire projects.

1. Search or click a project in the grid to load its keys.
2. Click Reveal next to any key to show its value.
3. Copy the value or Hide it when done.
4. Use the Add to Vault form to store new variables (project, service, key name, value).`},{id:"Products",title:"Products",body:"A searchable directory of every Empire site, portal, admin panel, and backend service. Click any tile to open in a new tab. Use the search bar to filter by name or URL. Services (orange tiles) are Render-hosted APIs."},{id:"Commands",title:"Commands",body:"One-click Brain tasks: each button sends a pre-filled HANDOFF card to the right SC agent. A confirmation dialog appears before sending. After sending, a status message confirms success or shows the HTTP error code."}],Se=`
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
`;function Ne(){const[a,n]=r.useState("");return r.useEffect(()=>{const o=()=>{const s=new Date;n(`${String(s.getUTCHours()).padStart(2,"0")}:${String(s.getUTCMinutes()).padStart(2,"0")}:${String(s.getUTCSeconds()).padStart(2,"0")}Z`)};o();const l=setInterval(o,1e3);return()=>clearInterval(l)},[]),a}function ee({color:a,pulse:n=!1,size:o=6}){return e.jsx("span",{className:`sdot${n?" pulse":""}`,style:{width:o,height:o,background:a}})}function te({label:a,badge:n,badgeClass:o="",className:l="",style:s={},children:i,refreshing:t,onHelp:c}){return e.jsxs("div",{className:`panel ${l}`,style:s,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:a}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[t&&e.jsx("span",{className:"spinner"}),n&&e.jsx("span",{className:`panel-badge ${o}`,children:n}),c&&e.jsx(W,{onClick:c})]})]}),e.jsx("div",{className:"panel-body",children:i})]})}function V(a){if(!a)return"—";const n=(Date.now()-new Date(a).getTime())/1e3;return n<5?"just now":n<60?`${Math.floor(n)}s ago`:n<3600?`${Math.floor(n/60)}m ago`:n<86400?`${Math.floor(n/3600)}h ago`:`${Math.floor(n/86400)}d ago`}function Ce(a){return r.useCallback(async(o,l,s=null)=>{const i={method:o,headers:{"x-api-key":a,"Content-Type":"application/json"}};s&&(i.body=JSON.stringify(s));const t=await fetch(`${ce}${l}`,i);return{status:t.status,data:t.status!==204?await t.json().catch(()=>null):null}},[a])}function ze({onLogin:a,wrongKey:n}){const[o,l]=r.useState(""),s=i=>{i.preventDefault(),o.trim()&&a(o.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:s,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),n&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:o,onChange:i=>l(i.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function Te({gwOk:a,waitingCount:n,errorCount:o}){const l=[{name:"Gateway",up:a===!0,down:a===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],s=i=>i.up===!0?"var(--green)":i.down===!0?"var(--red)":"var(--amber)";return e.jsxs("div",{className:"status-strip","data-tour":"status-strip",children:[l.map((i,t)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(ee,{color:s(i),size:6,pulse:i.up===!0}),e.jsx("span",{className:"svc-name",children:i.name}),t<l.length-1&&e.jsx("span",{className:"strip-sep"})]},i.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${n>0?"amber":"neutral"}`,children:n})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${o>0?"red":"neutral"}`,children:o})]})]})}function Ae({gwOk:a,waitingItems:n,waitingLoading:o,onRefreshWaiting:l,waitingErr:s,logs:i,logsLoading:t,call:c,onHelp:m}){const[x,u]=r.useState({}),[h,g]=r.useState({}),f=i.filter(b=>b.level==="error").length,C=n.slice(0,3),j=i.slice(0,5),A=async(b,w)=>{u(y=>({...y,[b]:!0}));const{status:N}=await c("POST","/brain/respond",{title:b,action:w}).catch(()=>({status:0}));u(y=>({...y,[b]:!1})),g(y=>({...y,[b]:{ok:N===200,msg:N===200?`${w} sent`:`HTTP ${N}`}})),N===200&&l()},T=b=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[b]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(Te,{gwOk:a,waitingCount:n.length,errorCount:f}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",o&&e.jsx("span",{className:"spinner"}),m&&e.jsx(W,{onClick:m})]}),s&&e.jsx("div",{className:"error-txt",children:s}),C.length===0&&!o&&!s&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),C.map(b=>{const w=b.title??b.id??"",N=b.type==="approve",y=x[w],R=h[w];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:w,children:w}),N?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:y,onClick:()=>A(w,"approve"),children:y?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:y,onClick:()=>A(w,"deny"),children:y?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:y,onClick:()=>A(w,"approve"),children:y?"…":"→"})]}),R&&e.jsxs("div",{style:{fontSize:11,color:R.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[R.ok?"✓ ":"✗ ",R.msg]})]},w)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",t&&e.jsx("span",{className:"spinner"})]}),j.length===0&&!t&&e.jsx("div",{className:"muted-txt",children:"No activity"}),j.map((b,w)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[b.level&&e.jsx("span",{style:{fontSize:10,color:T(b.level),fontWeight:600},children:b.level.toUpperCase()}),b.project&&e.jsx("span",{className:"tag",children:b.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:V(b.timestamp??b.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:b.content??b.summary??""})]},b.id??w))]})]})]})}function ie({item:a,call:n,onRefresh:o,isFyiCard:l=!1}){const[s,i]=r.useState(!1),[t,c]=r.useState(""),[m,x]=r.useState(!1),[u,h]=r.useState(!1),[g,f]=r.useState(null),[C,j]=r.useState(null),A=a.id??a.title??"",T=a.title??A,b=async y=>{x(!0),f(null);const R={title:T,action:y};t.trim()&&(R.text=t.trim());const{status:I}=await n("POST","/brain/respond",R).catch(()=>({status:0}));x(!1),I===200?(f({ok:!0,msg:`${y} sent`}),c(""),o()):f({ok:!1,msg:"Failed — retry"})},w=async()=>{if(!t.trim()||u)return;h(!0),j(null);const{status:y}=await n("POST","/brain/respond",{title:T,action:"answer",text:t.trim()}).catch(()=>({status:0}));h(!1),y===200?(c(""),j("sent"),setTimeout(()=>j(null),2e3)):j("error")},N=m||u;return e.jsxs("div",{className:`apv-card${l?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:T,children:T}),a.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>i(y=>!y),children:s?"▲":"▼"})]}),a.summary&&e.jsx("div",{className:`apv-summary${s?" expanded":""}`,children:a.summary}),e.jsxs("div",{className:"apv-meta",children:[a.project&&e.jsx("span",{className:"tag amber",children:a.project}),e.jsx("span",{className:"apv-age",children:V(a.created_at)}),e.jsx("span",{className:"tag dim",children:a.type??"pending"})]}),e.jsxs("div",{className:"apv-actions",children:[e.jsx("textarea",{className:"apv-msg-input",placeholder:"Message this lane…",value:t,rows:1,onChange:y=>c(y.target.value)}),e.jsxs("div",{className:"apv-btn-row",children:[C==="sent"?e.jsx("span",{style:{fontSize:11,color:"var(--green)",padding:"5px 4px",whiteSpace:"nowrap"},children:"Sent ✓"}):e.jsx("button",{className:"btn-sm btn-primary",disabled:N||!t.trim(),onClick:w,children:u?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:N,onClick:()=>b("approve"),children:m?"…":"✓ Approve"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:N,onClick:()=>b("deny"),children:m?"…":"✗ Deny"})]})]}),C==="error"&&e.jsx("div",{className:"apv-flash",style:{color:"var(--red)"},children:"Failed — retry"}),g&&e.jsxs("div",{className:"apv-flash",style:{color:g.ok?"var(--green)":"var(--red)"},children:[g.ok?"✓ ":"✗ ",g.msg]})]})}function Re({items:a,loading:n,onRefresh:o,err:l,call:s,onHelp:i}){const[t,c]=r.useState(!1),m=a.filter(u=>!X(u.title)),x=a.filter(u=>X(u.title));return e.jsxs("div",{className:"apv-wrap","data-tour":"approvals-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[a.length," item",a.length!==1?"s":""," waiting"]}),i&&e.jsx(W,{onClick:i})]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:o,disabled:n,children:n?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),l&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:l}),e.jsxs("div",{"data-tour":"apv-section-need",children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:m.length})]}),m.length===0&&!n&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),m.map((u,h)=>e.jsx(ie,{item:u,call:s,onRefresh:o},u.id??u.title??h))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:x.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>c(u=>!u),children:t?"▲ hide":"▼ show"})]}),t&&e.jsxs(e.Fragment,{children:[x.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),x.map((u,h)=>e.jsx(ie,{item:u,call:s,onRefresh:o,isFyiCard:!0},u.id??u.title??h))]})]})]})}function Ee({call:a,onHelp:n}){const[o,l]=r.useState([]),[s,i]=r.useState(!1),[t,c]=r.useState(null),[m,x]=r.useState(""),u=r.useCallback(async()=>{i(!0),c(null);const h=`/brain/cards?limit=30${m?`&project=${encodeURIComponent(m)}`:""}`,{status:g,data:f}=await a("GET",h).catch(()=>({status:0,data:null}));i(!1),g===200?l(Array.isArray(f)?f:(f==null?void 0:f.cards)??[]):c(`HTTP ${g}`)},[a,m]);return r.useEffect(()=>{u()},[u]),r.useEffect(()=>{const h=setInterval(u,3e4);return()=>clearInterval(h)},[u]),e.jsx("div",{className:"full-tab-panel","data-tour":"mail-panel",children:e.jsxs(te,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:s,onHelp:n,children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:m,onChange:h=>x(h.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:u,children:"↻"})]}),t&&e.jsx("div",{className:"error-txt",children:t}),o.map((h,g)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[h.project&&e.jsx("span",{className:"tag",children:h.project}),h.status&&e.jsx("span",{className:`tag ${h.status==="open"?"amber":"green"}`,children:h.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:V(h.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:h.title}),h.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:h.content})]},h.id??g)),!s&&!t&&o.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"})]})})}function Ie({logs:a,loading:n,onRefresh:o,err:l,onHelp:s}){const i=t=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[t]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel","data-tour":"activity-panel",children:e.jsxs(te,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:n,onHelp:s,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:o,children:"↻ Refresh"})}),l&&e.jsx("div",{className:"error-txt",children:l}),a.map((t,c)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[t.level&&e.jsx("span",{style:{fontSize:10,color:i(t.level),fontWeight:600},children:t.level.toUpperCase()}),t.project&&e.jsx("span",{className:"tag",children:t.project}),t.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:t.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:V(t.timestamp??t.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:t.content??t.summary??""})]},t.id??c)),!n&&!l&&a.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function Pe({call:a,onHelp:n}){const[o,l]=r.useState([]),[s,i]=r.useState(!1),[t,c]=r.useState(null),[m,x]=r.useState({}),[u,h]=r.useState(""),[g,f]=r.useState(""),[C,j]=r.useState({}),[A,T]=r.useState(!1),[b,w]=r.useState(null),[N,y]=r.useState(""),[R,I]=r.useState({}),[K,B]=r.useState({}),[Y,_]=r.useState({}),[D,H]=r.useState(!1),[$,M]=r.useState({project:"",service:"",key:"",value:""}),[z,P]=r.useState(null);r.useEffect(()=>{i(!0),c(null),a("GET","/brain/vault").then(({status:p,data:v})=>{i(!1),p===200&&v?(l(v.projects??[]),x(v.summary??{})):c(`HTTP ${p}`)}).catch(()=>{i(!1),c("Network error")})},[a]),r.useEffect(()=>{u&&(T(!0),w(null),j({}),y(""),I({}),a("GET",`/brain/vault/${encodeURIComponent(u)}`).then(({status:p,data:v})=>{T(!1),p===200&&v?j(v.secrets??{}):w(`HTTP ${p}`)}).catch(()=>{T(!1),w("Network error")}))},[a,u]);const E=async p=>{B(d=>({...d,[p]:!0})),_(d=>({...d,[p]:null}));const{status:v,data:k}=await a("GET",`/brain/vault/${encodeURIComponent(u)}/${encodeURIComponent(p)}/reveal`).catch(()=>({status:0,data:null}));B(d=>({...d,[p]:!1})),v===200&&(k==null?void 0:k.value)!==void 0?I(d=>({...d,[p]:{value:k.value,visible:!0}})):_(d=>({...d,[p]:`HTTP ${v}`}))},O=p=>I(v=>({...v,[p]:{...v[p],visible:!1}})),L=p=>{var v;return(v=navigator.clipboard)==null?void 0:v.writeText(p).catch(()=>{})},q=async p=>{p.preventDefault(),P("loading");const{status:v}=await a("POST","/brain/vault",$).catch(()=>({status:0}));v===200||v===201?(P({ok:!0,msg:`${$.key} saved`}),M({project:"",service:"",key:"",value:""}),setTimeout(()=>{P(null),H(!1)},2500)):P({ok:!1,msg:`HTTP ${v}`})},J=o.filter(p=>!g||p.toLowerCase().includes(g.toLowerCase())),F=Object.keys(C).filter(p=>!N||p.toLowerCase().includes(N.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},"data-tour":"vault-panel",children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",display:"flex",alignItems:"center",gap:8},children:["Vault — Project Browser",n&&e.jsx(W,{onClick:n})]}),s&&e.jsx("span",{className:"spinner"})]}),t&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:t}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:g,onChange:p=>f(p.target.value)}),!s&&!t&&o.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:J.map(p=>{var d;const v=((d=m[p])==null?void 0:d.key_count)??"?",k=u===p;return e.jsxs("button",{onClick:()=>h(p),style:{background:k?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${k?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:k?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:k?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:p}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:v})]},p)})})]}),u&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[u,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[F.length," key",F.length!==1?"s":""]})]}),A&&e.jsx("span",{className:"spinner"})]}),b&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:b}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:N,onChange:p=>y(p.target.value)}),!A&&!b&&F.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),F.map(p=>{const v=C[p]??{},k=R[p],d=K[p],S=Y[p];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:p}),v.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:v.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:v.masked_value??"••••••"}),!(k!=null&&k.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>E(p),disabled:d,children:d?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(k==null?void 0:k.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:k.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>L(k.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>O(p),children:"Hide"})]}),S&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:S})]},p)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:D?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{H(p=>!p),P(null)},children:D?"Cancel":"+ Add"})]}),D&&e.jsxs("form",{onSubmit:q,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(p=>e.jsx("input",{className:"compose-input",placeholder:p,value:$[p],onChange:v=>M(k=>({...k,[p]:v.target.value}))},p)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:$.value,onChange:p=>M(v=>({...v,value:p.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:z==="loading",children:z==="loading"?"Saving…":"Save to Vault"}),z&&z!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:z.ok?"var(--green)":"var(--red)"},children:[z.ok?"✓ ":"✗ ",z.msg]})]})]})]})}function Oe({onHelp:a}){const[n,o]=r.useState(""),l=n.trim().toLowerCase(),s=(t,c,m=!1)=>{const x=l?c.filter(([u,h])=>u.toLowerCase().includes(l)||h.toLowerCase().includes(l)):c;return x.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:t}),e.jsx("div",{className:"prod-tiles",children:x.map(([u,h])=>e.jsx("a",{href:h,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${m?" svc":""}`,title:h,children:u},u))})]},t)},i=fe.map(t=>[t,`https://${t}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap","data-tour":"products-panel",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[e.jsx("input",{className:"prod-search",style:{flex:1,margin:0},placeholder:"Search products, services, or URLs…",value:n,onChange:t=>o(t.target.value)}),a&&e.jsx(W,{onClick:a})]}),Object.entries(se).map(([t,c])=>s(t,c,!1)),s("Render Services (APIs & Backends)",i,!0),l&&Object.values(se).every(t=>t.filter(([c,m])=>c.toLowerCase().includes(l)||m.toLowerCase().includes(l)).length===0)&&i.filter(([t,c])=>t.toLowerCase().includes(l)||c.toLowerCase().includes(l)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',n,'"']})]})}function Be({call:a,onHelp:n}){const[o,l]=r.useState({}),[s,i]=r.useState({}),t=async c=>{const{slug:m,subject:x,body:u,label:h}=c;if(!window.confirm(`Send this command to ${m}?

"${x}"`))return;i(j=>({...j,[h]:!0})),l(j=>({...j,[h]:null}));const g=`HANDOFF -> ${m}: ${x}`,{status:f}=await a("POST","/brain/cards",{title:g,project:m,content:u}).catch(()=>({status:0}));i(j=>({...j,[h]:!1}));const C=f===200||f===201;l(j=>({...j,[h]:{ok:C,msg:C?`Sent to ${m}`:`HTTP ${f}`}})),C&&setTimeout(()=>l(j=>({...j,[h]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel","data-tour":"commands-panel",children:e.jsx(te,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},onHelp:n,children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:ye.map(c=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:s[c.label],onClick:()=>t(c),children:s[c.label]?"…":c.label}),o[c.label]&&e.jsxs("div",{style:{fontSize:11,color:o[c.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[o[c.label].ok?"✓ ":"✗ ",o[c.label].msg]})]},c.label))})})})}function W({onClick:a}){return e.jsx("button",{className:"help-hint-btn",onClick:a,title:"Help for this tab","aria-label":"Help for this tab",children:"?"})}function Le(a){const l=typeof window<"u"?window.innerWidth:1024,s=typeof window<"u"?window.innerHeight:768,i=Math.min(300,l-32);if(!a)return{position:"fixed",left:Math.max(16,(l-i)/2),top:"50%",transform:"translateY(-50%)",width:i};let t=a.bottom+14,c=a.left+a.width/2-i/2;c=Math.max(16,Math.min(c,l-i-16));const m=170;if(t+m>s-16){const x=a.top-m-14;t=x>=16?x:Math.max(16,s/2-m/2)}return{position:"fixed",top:t,left:c,width:i}}function Fe({step:a,steps:n,onNext:o,onBack:l,onSkip:s,onTabChange:i}){const[t,c]=r.useState(null),m=n[a],x=n.length,u=a===x-1;r.useEffect(()=>{m.tab&&i(m.tab);const g=setTimeout(()=>{if(!m.selector){c(null);return}const f=document.querySelector(m.selector);if(f){try{f.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{}c(f.getBoundingClientRect())}else c(null)},200);return()=>clearTimeout(g)},[a]),r.useEffect(()=>{const g=()=>{if(!m.selector)return;const f=document.querySelector(m.selector);f&&c(f.getBoundingClientRect())};return window.addEventListener("resize",g),()=>window.removeEventListener("resize",g)},[a]);const h=Le(t);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e4},onClick:g=>g.stopPropagation()}),t?e.jsx("div",{style:{position:"fixed",left:t.left-5,top:t.top-5,width:t.width+10,height:t.height+10,boxShadow:"0 0 0 9999px rgba(13,17,23,0.82)",borderRadius:10,zIndex:10001,pointerEvents:"none",outline:"2px solid var(--violet)",outlineOffset:1,transition:"left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease"}}):e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(13,17,23,0.82)",pointerEvents:"none"}}),e.jsxs("div",{className:"tour-tooltip",style:{...h,zIndex:10002},children:[e.jsx("div",{className:"tour-tooltip-title",children:m.title}),e.jsx("div",{className:"tour-tooltip-body",children:m.body}),e.jsxs("div",{className:"tour-tooltip-footer",children:[e.jsxs("span",{className:"tour-progress",children:[a+1," / ",x]}),e.jsxs("div",{className:"tour-btn-row",children:[a>0&&e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:l,children:"Back"}),e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:s,children:"Skip"}),u?e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:s,children:"Done"}):e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:o,children:"Next →"})]})]})]})]})}function De({targetSection:a,onClearTarget:n,onStartTour:o}){const l=r.useRef({});return r.useEffect(()=>{if(!a)return;const s=l.current[a];s&&s.scrollIntoView({behavior:"smooth",block:"start"}),n==null||n()},[a]),e.jsxs("div",{style:{padding:"20px 20px 32px",maxWidth:680},children:[e.jsxs("div",{className:"help-tour-cta",children:[e.jsxs("div",{className:"help-tour-cta-text",children:[e.jsx("div",{className:"help-tour-cta-title",children:"👑 Interactive Tour"}),"A quick 1-minute walkthrough of every panel and control in the Cockpit."]}),e.jsx("button",{className:"btn-sm btn-primary",onClick:o,children:"Start the Tour"})]}),e.jsx("div",{style:{marginBottom:16,fontSize:11,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"var(--text-dim)"},children:"Quick Reference"}),ke.map(s=>e.jsxs("div",{className:"help-section",ref:i=>{l.current[s.id]=i},children:[e.jsx("div",{className:"help-section-h",children:s.title}),e.jsx("div",{className:"help-section-body",children:s.body})]},s.id)),e.jsxs("div",{className:"help-tips",children:[e.jsx("div",{className:"help-tips-title",children:"Tips"}),e.jsxs("div",{className:"help-tips-body",children:["Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.",`
`,"Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.",`
`,"Click the ? icon in any panel header to jump straight to that panel's help section."]})]})]})}function He(){const a=r.useRef(!1),n=Ne(),[o,l]=r.useState(()=>sessionStorage.getItem(U)??""),[s,i]=r.useState(!1),[t,c]=r.useState(null),[m,x]=r.useState("Dashboard"),[u,h]=r.useState([]),[g,f]=r.useState(!1),[C,j]=r.useState(null),[A,T]=r.useState([]),[b,w]=r.useState(!1),[N,y]=r.useState(null),[R,I]=r.useState(!1),[K,B]=r.useState(0),[Y,_]=r.useState(null);r.useEffect(()=>{if(a.current)return;a.current=!0;const d=document.createElement("style");d.textContent=Se,document.head.appendChild(d)},[]),r.useEffect(()=>{if(!o)return;let d=!1;try{d=!!localStorage.getItem(oe)}catch{}if(!d){const S=setTimeout(()=>{B(0),I(!0)},1e3);return()=>clearTimeout(S)}},[o]);const D=r.useCallback(()=>{B(0),I(!0)},[]),H=r.useCallback(()=>{I(!1);try{localStorage.setItem(oe,"1")}catch{}},[]),$=r.useCallback(()=>{B(d=>d>=ne.length-1?(H(),d):d+1)},[H]),M=r.useCallback(()=>B(d=>Math.max(0,d-1)),[]),z=r.useCallback(d=>{_(d),x("Help")},[]),P=Ce(o),E=r.useCallback(async(d,S,Q)=>{const ae=await P(d,S,Q);return ae.status===401&&(sessionStorage.removeItem(U),l(""),i(!0)),ae},[P]);r.useEffect(()=>{if(!o){c(null);return}fetch(`${ce}/health`).then(d=>d.json()).then(d=>c((d==null?void 0:d.status)==="ok")).catch(()=>c(!1))},[o]);const O=r.useCallback(async()=>{if(!o)return;f(!0),j(null);const{status:d,data:S}=await E("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(f(!1),d===200){const Q=Array.isArray(S)?S:(S==null?void 0:S.items)??(S==null?void 0:S.cards)??[];h(Q)}else j(`HTTP ${d}`)},[E,o]),L=r.useCallback(async()=>{if(!o)return;w(!0),y(null);const{status:d,data:S}=await E("GET","/brain/logs?limit=40").catch(()=>({status:0,data:null}));w(!1),d===200?T(Array.isArray(S)?S:(S==null?void 0:S.logs)??[]):y(`HTTP ${d}`)},[E,o]);r.useEffect(()=>{o&&(O(),L())},[o,O,L]),r.useEffect(()=>{if(!o)return;const d=setInterval(O,3e4);return()=>clearInterval(d)},[o,O]),r.useEffect(()=>{if(!o)return;const d=setInterval(L,3e4);return()=>clearInterval(d)},[o,L]);const q=d=>{sessionStorage.setItem(U,d),l(d),i(!1)},J=()=>{sessionStorage.removeItem(U),l(""),i(!1)},F=t===!0?"var(--green)":t===!1?"var(--red)":"var(--amber)",p=t===!0?"Online":t===!1?"Offline":"Checking",v=u.filter(d=>!X(d.title)).length,k=v>0?`Approvals (${v})`:"Approvals";return e.jsxs("div",{className:"kjle-root",children:[!o&&e.jsx(ze,{onLogin:q,wrongKey:s}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("span",{style:{fontSize:18,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(ee,{color:F,pulse:t===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:F},children:["GW ",p]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:n}),o&&e.jsx("button",{onClick:D,className:"btn-sm btn-secondary",style:{fontSize:11},title:"Replay the guided tour",children:"? Tour"}),o&&e.jsx("button",{onClick:J,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),o&&e.jsx("div",{className:"tabbar","data-tour":"tabbar",children:je.map(d=>e.jsx("button",{"data-tour":d==="Dashboard"?"tab-dashboard":void 0,className:`tab-btn${m===d?" active":""}`,onClick:()=>x(d),children:d==="Approvals"?k:d},d))}),o&&e.jsxs("div",{className:"tab-content",children:[m==="Dashboard"&&e.jsx(Ae,{gwOk:t,waitingItems:u,waitingLoading:g,onRefreshWaiting:O,waitingErr:C,logs:A,logsLoading:b,call:E,onHelp:()=>z("Dashboard")}),m==="Approvals"&&e.jsx(Re,{items:u,loading:g,onRefresh:O,err:C,call:E,onHelp:()=>z("Approvals")}),m==="Mail"&&e.jsx(Ee,{call:E,onHelp:()=>z("Mail")}),m==="Activity"&&e.jsx(Ie,{logs:A,loading:b,onRefresh:L,err:N,onHelp:()=>z("Activity")}),m==="Vault"&&e.jsx(Pe,{call:E,onHelp:()=>z("Vault")}),m==="Products"&&e.jsx(Oe,{onHelp:()=>z("Products")}),m==="Commands"&&e.jsx(Be,{call:E,onHelp:()=>z("Commands")}),m==="Help"&&e.jsx(De,{targetSection:Y,onClearTarget:()=>_(null),onStartTour:D})]}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(ee,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]}),R&&o&&e.jsx(Fe,{step:K,steps:ne,onNext:$,onBack:M,onSkip:H,onTabChange:x})]})}Z.createRoot(document.getElementById("root")).render(e.jsx(me.StrictMode,{children:e.jsx(He,{})}));
