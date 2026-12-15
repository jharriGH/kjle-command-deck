import{r as t,a as ge,R as fe}from"./react-wGySg1uH.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const o of l.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function s(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(i){if(i.ep)return;i.ep=!0;const l=s(i);fetch(i.href,l)}})();var be={exports:{}},ee={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ye=t,je=Symbol.for("react.element"),we=Symbol.for("react.fragment"),ke=Object.prototype.hasOwnProperty,Se=ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ne={key:!0,ref:!0,__self:!0,__source:!0};function he(a,r,s){var n,i={},l=null,o=null;s!==void 0&&(l=""+s),r.key!==void 0&&(l=""+r.key),r.ref!==void 0&&(o=r.ref);for(n in r)ke.call(r,n)&&!Ne.hasOwnProperty(n)&&(i[n]=r[n]);if(a&&a.defaultProps)for(n in r=a.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return{$$typeof:je,type:a,key:l,ref:o,props:i,_owner:Se.current}}ee.Fragment=we;ee.jsx=he;ee.jsxs=he;be.exports=ee;var e=be.exports,oe={},le=ge;oe.createRoot=le.createRoot,oe.hydrateRoot=le.hydrateRoot;const xe="https://kj-ai-gateway.onrender.com",X="gw_key",de="kje_cockpit_tour_v1",ce={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},Ce=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],ze=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],Te=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands","Library","Help"],Ae=["standup","session","build_state","build state","report","digest"],se=a=>{const r=(a??"").toLowerCase();return Ae.some(s=>r.includes(s))},pe=[{title:"Welcome to Brain Cockpit",body:"This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",tab:null,selector:null},{title:"Status Strip",body:"At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",tab:"Dashboard",selector:"[data-tour='status-strip']"},{title:"Tabs Bar",body:"Everything is organized into tabs. Click any tab to switch views.",tab:null,selector:"[data-tour='tabbar']"},{title:"Dashboard Tab",body:"Your home view: the status strip, your top approvals, and recent activity.",tab:"Dashboard",selector:"[data-tour='tab-dashboard']"},{title:"Approvals Tab",body:"Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",tab:"Approvals",selector:"[data-tour='approvals-wrap']"},{title:"Approval Card Actions",body:"Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",tab:"Approvals",selector:"[data-tour='apv-section-need']"},{title:"Mail Tab",body:"HANDOFF and REPORT cards between your SC agents.",tab:"Mail",selector:"[data-tour='mail-panel']"},{title:"Activity Tab",body:"A live feed of what your SC agents just did.",tab:"Activity",selector:"[data-tour='activity-panel']"},{title:"Vault Tab",body:"Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",tab:"Vault",selector:"[data-tour='vault-panel']"},{title:"Products Tab",body:"A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",tab:"Products",selector:"[data-tour='products-panel']"},{title:"Commands Tab",body:"One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",tab:"Commands",selector:"[data-tour='commands-panel']"}],Ee=[{id:"Dashboard",title:"Dashboard",body:"Your home view. Shows the status strip (service health, today's cost, waiting and error counts) at the top, then your top 3 pending approvals and recent Brain activity side by side."},{id:"Approvals",title:"Approvals",body:`Items waiting on your decision, in two sections:

⛔ Needs your decision — Approve (green ✓) to proceed, Deny (red ✗) to hold.

👀 FYI / acknowledge — Informational digests. Click “▼ show” to expand.

The message box in each card lets you type a note and Send it directly to the SC lane. The card stays open so you can follow up. Approve/Deny also closes the card.`},{id:"Mail",title:"Mail",body:"Brain Cards: HANDOFF and REPORT messages between your SC agents. Use the project filter to narrow by project slug. Cards refresh every 30 seconds."},{id:"Activity",title:"Activity",body:"A live feed of Brain log entries — what your SC agents just did, tagged by project and log level (INFO, WARN, ERROR). Refreshes every 30 seconds. Click ↻ for an immediate refresh."},{id:"Vault",title:"Vault",body:`Secret manager for all Empire projects.

1. Search or click a project in the grid to load its keys.
2. Click Reveal next to any key to show its value.
3. Copy the value or Hide it when done.
4. Use the Add to Vault form to store new variables (project, service, key name, value).`},{id:"Products",title:"Products",body:"A searchable directory of every Empire site, portal, admin panel, and backend service. Click any tile to open in a new tab. Use the search bar to filter by name or URL. Services (orange tiles) are Render-hosted APIs."},{id:"Commands",title:"Commands",body:"One-click Brain tasks: each button sends a pre-filled HANDOFF card to the right SC agent. A confirmation dialog appears before sending. After sending, a status message confirms success or shows the HTTP error code."}],Ie=`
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
`;function Re(){const[a,r]=t.useState("");return t.useEffect(()=>{const s=()=>{const i=new Date;r(`${String(i.getUTCHours()).padStart(2,"0")}:${String(i.getUTCMinutes()).padStart(2,"0")}:${String(i.getUTCSeconds()).padStart(2,"0")}Z`)};s();const n=setInterval(s,1e3);return()=>clearInterval(n)},[]),a}function Z({color:a,pulse:r=!1,size:s=6}){return e.jsx("span",{className:`sdot${r?" pulse":""}`,style:{width:s,height:s,background:a}})}function ne({label:a,badge:r,badgeClass:s="",className:n="",style:i={},children:l,refreshing:o,onHelp:c}){return e.jsxs("div",{className:`panel ${n}`,style:i,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:a}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[o&&e.jsx("span",{className:"spinner"}),r&&e.jsx("span",{className:`panel-badge ${s}`,children:r}),c&&e.jsx(Q,{onClick:c})]})]}),e.jsx("div",{className:"panel-body",children:l})]})}function H(a){if(!a)return"—";const r=(Date.now()-new Date(a).getTime())/1e3;return r<5?"just now":r<60?`${Math.floor(r)}s ago`:r<3600?`${Math.floor(r/60)}m ago`:r<86400?`${Math.floor(r/3600)}h ago`:`${Math.floor(r/86400)}d ago`}function Le(a){return t.useCallback(async(s,n,i=null)=>{const l={method:s,headers:{"x-api-key":a,"Content-Type":"application/json"}};i&&(l.body=JSON.stringify(i));const o=await fetch(`${xe}${n}`,l);return{status:o.status,data:o.status!==204?await o.json().catch(()=>null):null}},[a])}function Oe({onLogin:a,wrongKey:r}){const[s,n]=t.useState(""),i=l=>{l.preventDefault(),s.trim()&&a(s.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:i,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),r&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:s,onChange:l=>n(l.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function Pe({gwOk:a,waitingCount:r,errorCount:s,autoReplier:n}){const i=[{name:"Gateway",up:a===!0,down:a===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],l=m=>m.up===!0?"var(--green)":m.down===!0?"var(--red)":"var(--amber)",o=(n==null?void 0:n.status)??"red",c=o==="green"?"var(--green)":o==="amber"?"var(--amber)":"var(--red)",p=o==="green"?"green":o==="amber"?"amber":"red",y=n!=null&&n.lastRunTs?H(n.lastRunTs):"none",u=(n==null?void 0:n.todayCount)??0;return e.jsxs("div",{className:"status-strip","data-tour":"status-strip",children:[i.map((m,k)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(Z,{color:l(m),size:6,pulse:m.up===!0}),e.jsx("span",{className:"svc-name",children:m.name}),k<i.length-1&&e.jsx("span",{className:"strip-sep"})]},m.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${r>0?"amber":"neutral"}`,children:r})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${s>0?"red":"neutral"}`,children:s})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx(Z,{color:c,size:6}),e.jsx("span",{className:"strip-label",children:"Auto-responder"}),e.jsx("span",{className:`strip-val ${p}`,style:{marginLeft:2},children:y}),u>0&&e.jsxs("span",{className:"strip-val neutral",style:{marginLeft:4},children:[u," today"]})]})]})}function Be({gwOk:a,waitingItems:r,waitingLoading:s,onRefreshWaiting:n,waitingErr:i,logs:l,logsLoading:o,call:c,onHelp:p,autoReplier:y}){const[u,m]=t.useState({}),[k,w]=t.useState({}),f=l.filter(g=>g.level==="error").length,v=r.slice(0,3),R=l.slice(0,5),A=async(g,C)=>{m(L=>({...L,[g]:!0}));const{status:z}=await c("POST","/brain/respond",{title:g,action:C}).catch(()=>({status:0}));m(L=>({...L,[g]:!1})),w(L=>({...L,[g]:{ok:z===200,msg:z===200?`${C} sent`:`HTTP ${z}`}})),z===200&&n()},E=g=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[g]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(Pe,{gwOk:a,waitingCount:r.length,errorCount:f,autoReplier:y}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",s&&e.jsx("span",{className:"spinner"}),p&&e.jsx(Q,{onClick:p})]}),i&&e.jsx("div",{className:"error-txt",children:i}),v.length===0&&!s&&!i&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),v.map(g=>{const C=g.title??g.id??"",z=g.type==="approve",L=u[C],P=k[C];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:C,children:C}),z?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:L,onClick:()=>A(C,"approve"),children:L?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:L,onClick:()=>A(C,"deny"),children:L?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:L,onClick:()=>A(C,"approve"),children:L?"…":"→"})]}),P&&e.jsxs("div",{style:{fontSize:11,color:P.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[P.ok?"✓ ":"✗ ",P.msg]})]},C)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",o&&e.jsx("span",{className:"spinner"})]}),R.length===0&&!o&&e.jsx("div",{className:"muted-txt",children:"No activity"}),R.map((g,C)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[g.level&&e.jsx("span",{style:{fontSize:10,color:E(g.level),fontWeight:600},children:g.level.toUpperCase()}),g.project&&e.jsx("span",{className:"tag",children:g.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:H(g.timestamp??g.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:g.content??g.summary??""})]},g.id??C))]})]})]})}function me({item:a,call:r,onRefresh:s,isFyiCard:n=!1}){const[i,l]=t.useState(!1),[o,c]=t.useState(""),[p,y]=t.useState(!1),[u,m]=t.useState(!1),[k,w]=t.useState(null),[f,v]=t.useState(null),R=a.id??a.title??"",A=a.title??R,E=async z=>{y(!0),w(null);const L={title:A,action:z};o.trim()&&(L.text=o.trim());const{status:P}=await r("POST","/brain/respond",L).catch(()=>({status:0}));y(!1),P===200?(w({ok:!0,msg:`${z} sent`}),c(""),s()):w({ok:!1,msg:"Failed — retry"})},g=async()=>{if(!o.trim()||u)return;m(!0),v(null);const{status:z}=await r("POST","/brain/respond",{title:A,action:"answer",text:o.trim()}).catch(()=>({status:0}));m(!1),z===200?(c(""),v("sent"),setTimeout(()=>v(null),2e3)):v("error")},C=p||u;return e.jsxs("div",{className:`apv-card${n?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:A,children:A}),a.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>l(z=>!z),children:i?"▲":"▼"})]}),a.summary&&e.jsx("div",{className:`apv-summary${i?" expanded":""}`,children:a.summary}),e.jsxs("div",{className:"apv-meta",children:[a.project&&e.jsx("span",{className:"tag amber",children:a.project}),e.jsx("span",{className:"apv-age",children:H(a.created_at)}),e.jsx("span",{className:"tag dim",children:a.type??"pending"})]}),e.jsxs("div",{className:"apv-actions",children:[e.jsx("textarea",{className:"apv-msg-input",placeholder:"Message this lane…",value:o,rows:1,onChange:z=>c(z.target.value)}),e.jsxs("div",{className:"apv-btn-row",children:[f==="sent"?e.jsx("span",{style:{fontSize:11,color:"var(--green)",padding:"5px 4px",whiteSpace:"nowrap"},children:"Sent ✓"}):e.jsx("button",{className:"btn-sm btn-primary",disabled:C||!o.trim(),onClick:g,children:u?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:C,onClick:()=>E("approve"),children:p?"…":"✓ Approve"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:C,onClick:()=>E("deny"),children:p?"…":"✗ Deny"})]})]}),f==="error"&&e.jsx("div",{className:"apv-flash",style:{color:"var(--red)"},children:"Failed — retry"}),k&&e.jsxs("div",{className:"apv-flash",style:{color:k.ok?"var(--green)":"var(--red)"},children:[k.ok?"✓ ":"✗ ",k.msg]})]})}function De({items:a,loading:r,onRefresh:s,err:n,call:i,onHelp:l}){const[o,c]=t.useState(!1),p=a.filter(u=>!se(u.title)),y=a.filter(u=>se(u.title));return e.jsxs("div",{className:"apv-wrap","data-tour":"approvals-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[a.length," item",a.length!==1?"s":""," waiting"]}),l&&e.jsx(Q,{onClick:l})]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,disabled:r,children:r?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),n&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:n}),e.jsxs("div",{"data-tour":"apv-section-need",children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:p.length})]}),p.length===0&&!r&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),p.map((u,m)=>e.jsx(me,{item:u,call:i,onRefresh:s},u.id??u.title??m))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:y.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>c(u=>!u),children:o?"▲ hide":"▼ show"})]}),o&&e.jsxs(e.Fragment,{children:[y.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),y.map((u,m)=>e.jsx(me,{item:u,call:i,onRefresh:s,isFyiCard:!0},u.id??u.title??m))]})]})]})}function _e({call:a,onHelp:r}){const[s,n]=t.useState([]),[i,l]=t.useState(!1),[o,c]=t.useState(null),[p,y]=t.useState(""),u=t.useCallback(async()=>{l(!0),c(null);const m=`/brain/cards?limit=30${p?`&project=${encodeURIComponent(p)}`:""}`,{status:k,data:w}=await a("GET",m).catch(()=>({status:0,data:null}));l(!1),k===200?n(Array.isArray(w)?w:(w==null?void 0:w.cards)??[]):c(`HTTP ${k}`)},[a,p]);return t.useEffect(()=>{u()},[u]),t.useEffect(()=>{const m=setInterval(u,3e4);return()=>clearInterval(m)},[u]),e.jsx("div",{className:"full-tab-panel","data-tour":"mail-panel",children:e.jsxs(ne,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:i,onHelp:r,children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:p,onChange:m=>y(m.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:u,children:"↻"})]}),o&&e.jsx("div",{className:"error-txt",children:o}),s.map((m,k)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[m.project&&e.jsx("span",{className:"tag",children:m.project}),m.status&&e.jsx("span",{className:`tag ${m.status==="open"?"amber":"green"}`,children:m.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:H(m.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:m.title}),m.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:m.content})]},m.id??k)),!i&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"}),e.jsx(Fe,{call:a})]})})}function Fe({call:a}){const[r,s]=t.useState([]),[n,i]=t.useState(!1),[l,o]=t.useState(null),[c,p]=t.useState(null),y=t.useCallback(async()=>{i(!0),o(null);const{status:f,data:v}=await a("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(i(!1),f!==200){o(`HTTP ${f}`);return}const A=(Array.isArray(v)?v:(v==null?void 0:v.cards)??[]).filter(E=>(E.title??"").toUpperCase().startsWith("HANDOFF")&&(E.content??"").includes("REPLY from SC-"));A.sort((E,g)=>new Date(g.updated_at??g.saved_at??0)-new Date(E.updated_at??E.saved_at??0)),s(A)},[a]);t.useEffect(()=>{y()},[y]),t.useEffect(()=>{const f=setInterval(y,3e4);return()=>clearInterval(f)},[y]);const u=r.slice(0,30),m=f=>{const v=(f.content??"").match(/REPLY from SC-([^\s\n:,]+)/i);return v?`SC-${v[1]}`:f.project??"SC"},k=f=>{const v=f.match(/(?:->|→)\s*(.+)/);return v?v[1].trim():f.replace(/^HANDOFF\s*/i,"").trim()},w=f=>{const v=f.indexOf("REPLY from SC-");return v===-1?f:f.slice(v)};return e.jsxs("div",{style:{marginTop:20,borderTop:"1px solid var(--border)",paddingTop:16},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:13,color:"var(--heading)"},children:"🤖 Auto-Replies"}),n&&e.jsx("span",{className:"spinner"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto",fontSize:11},onClick:y,children:"↻"})]}),e.jsx("div",{style:{fontSize:11,color:"var(--text-dim)",marginBottom:10,lineHeight:1.5},children:"SCs answer their own mail every 5 min — reply-only, never acts."}),l&&e.jsx("div",{className:"error-txt",children:l}),!n&&!l&&u.length===0&&e.jsx("div",{className:"muted-txt",children:"No auto-replies yet"}),u.map((f,v)=>{const R=f.id??f.title??v,A=c===R,E=m(f),g=k(f.title??""),C=f.updated_at??f.saved_at;return e.jsxs("div",{style:{padding:"8px 0",borderBottom:"1px solid var(--border)",cursor:"pointer"},onClick:()=>p(z=>z===R?null:R),children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",minWidth:0},children:[e.jsx("span",{className:"tag",children:E}),e.jsx("span",{style:{fontSize:13,fontWeight:500,color:"var(--text)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:g,children:g}),e.jsx("span",{className:"tag green",children:"✓ replied"}),e.jsxs("span",{style:{fontSize:11,color:"var(--text-dim)",flexShrink:0,whiteSpace:"nowrap"},children:["replied ",H(C)]})]}),A&&e.jsx("div",{style:{marginTop:8,padding:"10px 12px",background:"var(--panel-2)",borderRadius:"var(--radius-btn)",border:"1px solid var(--border)"},onClick:z=>z.stopPropagation(),children:e.jsx("pre",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",whiteSpace:"pre-wrap",wordBreak:"break-word",lineHeight:1.6,margin:0,maxHeight:320,overflowY:"auto"},children:w(f.content??"")})})]},R)}),r.length>30&&e.jsxs("div",{style:{fontSize:11,color:"var(--text-dim)",paddingTop:8},children:["showing 30 of ",r.length]})]})}function He({logs:a,loading:r,onRefresh:s,err:n,onHelp:i}){const l=o=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[o]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel","data-tour":"activity-panel",children:e.jsxs(ne,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:r,onHelp:i,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,children:"↻ Refresh"})}),n&&e.jsx("div",{className:"error-txt",children:n}),a.map((o,c)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[o.level&&e.jsx("span",{style:{fontSize:10,color:l(o.level),fontWeight:600},children:o.level.toUpperCase()}),o.project&&e.jsx("span",{className:"tag",children:o.project}),o.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:o.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:H(o.timestamp??o.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:o.content??o.summary??""})]},o.id??c)),!r&&!n&&a.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function $e({call:a,onHelp:r}){const[s,n]=t.useState([]),[i,l]=t.useState(!1),[o,c]=t.useState(null),[p,y]=t.useState({}),[u,m]=t.useState(""),[k,w]=t.useState(""),[f,v]=t.useState({}),[R,A]=t.useState(!1),[E,g]=t.useState(null),[C,z]=t.useState(""),[L,P]=t.useState({}),[U,F]=t.useState({}),[K,$]=t.useState({}),[d,h]=t.useState(!1),[j,T]=t.useState({project:"",service:"",key:"",value:""}),[N,D]=t.useState(null);t.useEffect(()=>{l(!0),c(null),a("GET","/brain/vault").then(({status:b,data:S})=>{l(!1),b===200&&S?(n(S.projects??[]),y(S.summary??{})):c(`HTTP ${b}`)}).catch(()=>{l(!1),c("Network error")})},[a]),t.useEffect(()=>{u&&(A(!0),g(null),v({}),z(""),P({}),a("GET",`/brain/vault/${encodeURIComponent(u)}`).then(({status:b,data:S})=>{A(!1),b===200&&S?v(S.secrets??{}):g(`HTTP ${b}`)}).catch(()=>{A(!1),g("Network error")}))},[a,u]);const _=async b=>{F(B=>({...B,[b]:!0})),$(B=>({...B,[b]:null}));const{status:S,data:I}=await a("GET",`/brain/vault/${encodeURIComponent(u)}/${encodeURIComponent(b)}/reveal`).catch(()=>({status:0,data:null}));F(B=>({...B,[b]:!1})),S===200&&(I==null?void 0:I.value)!==void 0?P(B=>({...B,[b]:{value:I.value,visible:!0}})):$(B=>({...B,[b]:`HTTP ${S}`}))},W=b=>P(S=>({...S,[b]:{...S[b],visible:!1}})),G=b=>{var S;return(S=navigator.clipboard)==null?void 0:S.writeText(b).catch(()=>{})},te=async b=>{b.preventDefault(),D("loading");const{status:S}=await a("POST","/brain/vault",j).catch(()=>({status:0}));S===200||S===201?(D({ok:!0,msg:`${j.key} saved`}),T({project:"",service:"",key:"",value:""}),setTimeout(()=>{D(null),h(!1)},2500)):D({ok:!1,msg:`HTTP ${S}`})},ae=s.filter(b=>!k||b.toLowerCase().includes(k.toLowerCase())),Y=Object.keys(f).filter(b=>!C||b.toLowerCase().includes(C.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},"data-tour":"vault-panel",children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",display:"flex",alignItems:"center",gap:8},children:["Vault — Project Browser",r&&e.jsx(Q,{onClick:r})]}),i&&e.jsx("span",{className:"spinner"})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:o}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:k,onChange:b=>w(b.target.value)}),!i&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:ae.map(b=>{var B;const S=((B=p[b])==null?void 0:B.key_count)??"?",I=u===b;return e.jsxs("button",{onClick:()=>m(b),style:{background:I?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${I?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:I?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:I?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:b}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:S})]},b)})})]}),u&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[u,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[Y.length," key",Y.length!==1?"s":""]})]}),R&&e.jsx("span",{className:"spinner"})]}),E&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:E}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:C,onChange:b=>z(b.target.value)}),!R&&!E&&Y.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),Y.map(b=>{const S=f[b]??{},I=L[b],B=U[b],x=K[b];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:b}),S.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:S.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:S.masked_value??"••••••"}),!(I!=null&&I.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>_(b),disabled:B,children:B?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(I==null?void 0:I.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:I.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>G(I.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>W(b),children:"Hide"})]}),x&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:x})]},b)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:d?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{h(b=>!b),D(null)},children:d?"Cancel":"+ Add"})]}),d&&e.jsxs("form",{onSubmit:te,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(b=>e.jsx("input",{className:"compose-input",placeholder:b,value:j[b],onChange:S=>T(I=>({...I,[b]:S.target.value}))},b)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:j.value,onChange:b=>T(S=>({...S,value:b.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:N==="loading",children:N==="loading"?"Saving…":"Save to Vault"}),N&&N!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:N.ok?"var(--green)":"var(--red)"},children:[N.ok?"✓ ":"✗ ",N.msg]})]})]})]})}function We({onHelp:a}){const[r,s]=t.useState(""),n=r.trim().toLowerCase(),i=(o,c,p=!1)=>{const y=n?c.filter(([u,m])=>u.toLowerCase().includes(n)||m.toLowerCase().includes(n)):c;return y.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:o}),e.jsx("div",{className:"prod-tiles",children:y.map(([u,m])=>e.jsx("a",{href:m,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${p?" svc":""}`,title:m,children:u},u))})]},o)},l=Ce.map(o=>[o,`https://${o}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap","data-tour":"products-panel",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[e.jsx("input",{className:"prod-search",style:{flex:1,margin:0},placeholder:"Search products, services, or URLs…",value:r,onChange:o=>s(o.target.value)}),a&&e.jsx(Q,{onClick:a})]}),Object.entries(ce).map(([o,c])=>i(o,c,!1)),i("Render Services (APIs & Backends)",l,!0),n&&Object.values(ce).every(o=>o.filter(([c,p])=>c.toLowerCase().includes(n)||p.toLowerCase().includes(n)).length===0)&&l.filter(([o,c])=>o.toLowerCase().includes(n)||c.toLowerCase().includes(n)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',r,'"']})]})}function Me({call:a,onHelp:r}){const[s,n]=t.useState({}),[i,l]=t.useState({}),o=async c=>{const{slug:p,subject:y,body:u,label:m}=c;if(!window.confirm(`Send this command to ${p}?

"${y}"`))return;l(v=>({...v,[m]:!0})),n(v=>({...v,[m]:null}));const k=`HANDOFF -> ${p}: ${y}`,{status:w}=await a("POST","/brain/cards",{title:k,project:p,content:u}).catch(()=>({status:0}));l(v=>({...v,[m]:!1}));const f=w===200||w===201;n(v=>({...v,[m]:{ok:f,msg:f?`Sent to ${p}`:`HTTP ${w}`}})),f&&setTimeout(()=>n(v=>({...v,[m]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel","data-tour":"commands-panel",children:e.jsx(ne,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},onHelp:r,children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:ze.map(c=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:i[c.label],onClick:()=>o(c),children:i[c.label]?"…":c.label}),s[c.label]&&e.jsxs("div",{style:{fontSize:11,color:s[c.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[s[c.label].ok?"✓ ":"✗ ",s[c.label].msg]})]},c.label))})})})}function Q({onClick:a}){return e.jsx("button",{className:"help-hint-btn",onClick:a,title:"Help for this tab","aria-label":"Help for this tab",children:"?"})}function Ue(a){const n=typeof window<"u"?window.innerWidth:1024,i=typeof window<"u"?window.innerHeight:768,l=Math.min(300,n-32);if(!a)return{position:"fixed",left:Math.max(16,(n-l)/2),top:"50%",transform:"translateY(-50%)",width:l};let o=a.bottom+14,c=a.left+a.width/2-l/2;c=Math.max(16,Math.min(c,n-l-16));const p=170;if(o+p>i-16){const y=a.top-p-14;o=y>=16?y:Math.max(16,i/2-p/2)}return{position:"fixed",top:o,left:c,width:l}}function Ge({step:a,steps:r,onNext:s,onBack:n,onSkip:i,onTabChange:l}){const[o,c]=t.useState(null),p=r[a],y=r.length,u=a===y-1;t.useEffect(()=>{p.tab&&l(p.tab);const k=setTimeout(()=>{if(!p.selector){c(null);return}const w=document.querySelector(p.selector);if(w){try{w.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{}c(w.getBoundingClientRect())}else c(null)},200);return()=>clearTimeout(k)},[a]),t.useEffect(()=>{const k=()=>{if(!p.selector)return;const w=document.querySelector(p.selector);w&&c(w.getBoundingClientRect())};return window.addEventListener("resize",k),()=>window.removeEventListener("resize",k)},[a]);const m=Ue(o);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e4},onClick:k=>k.stopPropagation()}),o?e.jsx("div",{style:{position:"fixed",left:o.left-5,top:o.top-5,width:o.width+10,height:o.height+10,boxShadow:"0 0 0 9999px rgba(13,17,23,0.82)",borderRadius:10,zIndex:10001,pointerEvents:"none",outline:"2px solid var(--violet)",outlineOffset:1,transition:"left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease"}}):e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(13,17,23,0.82)",pointerEvents:"none"}}),e.jsxs("div",{className:"tour-tooltip",style:{...m,zIndex:10002},children:[e.jsx("div",{className:"tour-tooltip-title",children:p.title}),e.jsx("div",{className:"tour-tooltip-body",children:p.body}),e.jsxs("div",{className:"tour-tooltip-footer",children:[e.jsxs("span",{className:"tour-progress",children:[a+1," / ",y]}),e.jsxs("div",{className:"tour-btn-row",children:[a>0&&e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:n,children:"Back"}),e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:i,children:"Skip"}),u?e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:i,children:"Done"}):e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:s,children:"Next →"})]})]})]})]})}const Ye=["All","Sessions","Standups","Build states","Handoffs","Reports","Vault","Other"];function ue(a){const r=(a??"").toUpperCase();return r.startsWith("SESSION")?"Sessions":r.startsWith("STANDUP")?"Standups":r.includes("BUILD_STATE")||r.includes("BUILD STATE")?"Build states":r.startsWith("HANDOFF")?"Handoffs":r.startsWith("REPORT")?"Reports":r.includes("VAULT KEY")||r.startsWith("VAULT")?"Vault":"Other"}function Ve(a){if(!a)return"";const r=a.split(`
`).map(s=>s.trim()).filter(Boolean);for(const s of r)if(/^(STATUS|NEXT|WORKING ON|DONE|IN PROGRESS|TASK)/i.test(s))return s;return r[0]??""}function Ke({call:a}){const[r,s]=t.useState("cards"),[n,i]=t.useState([]),[l,o]=t.useState(!1),[c,p]=t.useState(null),[y,u]=t.useState([]),[m,k]=t.useState(""),[w,f]=t.useState("All"),[v,R]=t.useState("All"),[A,E]=t.useState(null),g=t.useCallback(async()=>{const{status:d,data:h}=await a("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));d===200&&u(Array.isArray(h)?h:(h==null?void 0:h.logs)??[])},[a]),C=t.useCallback(async()=>{o(!0),p(null);const{status:d,data:h}=await a("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(o(!1),d===200){const j=Array.isArray(h)?h:(h==null?void 0:h.cards)??[];j.sort((T,N)=>new Date(N.updated_at??N.saved_at??0)-new Date(T.updated_at??T.saved_at??0)),i(j)}else{const j=h==null?void 0:h.detail,T=j?`: ${Array.isArray(j)?j.map(N=>N.msg).join(", "):j}`:"";p(`HTTP ${d}${T}`)}},[a]);t.useEffect(()=>{C(),g()},[]);const z=()=>{E(null),C(),g()},L=t.useMemo(()=>{const d={};for(const h of n){const j=h.project??"—";d[j]=(d[j]??0)+1}return Object.entries(d).sort((h,j)=>j[1]-h[1])},[n]),P=t.useMemo(()=>{const d=m.trim().toLowerCase();return n.filter(h=>!(w!=="All"&&(h.project??"—")!==w||v!=="All"&&ue(h.title)!==v||d&&!`${h.title??""} ${h.project??""} ${h.content??""}`.toLowerCase().includes(d)))},[n,w,v,m]),U=P.slice(0,150),F=t.useMemo(()=>{const d=j=>{const T=(j.title??"").toUpperCase();return T.startsWith("SESSION")||T.startsWith("STANDUP")||T.includes("BUILD_STATE")||T.includes("BUILD STATE")},h={};for(const j of n.filter(d)){const T=j.project??"—";(!h[T]||new Date(j.updated_at??j.saved_at??0)>new Date(h[T].updated_at??h[T].saved_at??0))&&(h[T]=j)}return Object.values(h).sort((j,T)=>new Date(T.updated_at??T.saved_at??0)-new Date(j.updated_at??j.saved_at??0))},[n]),K=d=>E(h=>h===d?null:d),$=d=>y.filter(h=>h.project===d).slice(0,8);return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("button",{className:`lib-mode-btn${r==="cards"?" active":""}`,onClick:()=>s("cards"),children:"🔎 All cards"}),e.jsx("button",{className:`lib-mode-btn${r==="board"?" active":""}`,onClick:()=>s("board"),children:"📋 Sessions board"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:z,disabled:l,children:l?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),c&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:c}),r==="cards"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search title, project, content…",value:m,onChange:d=>k(d.target.value)}),e.jsxs("select",{className:"lib-select",value:w,onChange:d=>f(d.target.value),children:[e.jsxs("option",{value:"All",children:["All projects (",n.length,")"]}),L.map(([d,h])=>e.jsxs("option",{value:d,children:[d," (",h,")"]},d))]}),e.jsx("select",{className:"lib-select",value:v,onChange:d=>R(d.target.value),children:Ye.map(d=>e.jsx("option",{value:d,children:d},d))})]}),e.jsx("div",{className:"lib-count-row",children:l?"Loading…":`Showing ${U.length} of ${P.length} card${P.length!==1?"s":""}${P.length>150?" (capped at 150)":""}`}),!l&&!c&&U.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No cards found"}),U.map(d=>{const h=d.id??d.title??"",j=A===h,T=d.updated_at??d.saved_at;return e.jsxs("div",{className:"lib-card-row",onClick:()=>K(h),children:[e.jsx("div",{className:"lib-card-title",title:d.title,children:d.title??"(no title)"}),e.jsxs("div",{className:"lib-card-meta",children:[d.project&&e.jsx("span",{className:"tag",children:d.project}),e.jsx("span",{className:"tag dim",children:ue(d.title)}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:H(T)})]}),!j&&e.jsx("div",{className:"lib-card-preview",children:d.content??""}),j&&e.jsxs("div",{className:"lib-card-expanded",onClick:N=>N.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:d.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",d.id??"—"," · Saved: ",d.saved_at?new Date(d.saved_at).toLocaleString():"—"," · Updated: ",d.updated_at?new Date(d.updated_at).toLocaleString():"—"]}),d.project&&e.jsxs("div",{className:"lib-logs-section",children:[e.jsxs("div",{className:"lib-logs-title",children:["Recent logs for ",d.project]}),$(d.project).length===0?e.jsx("div",{className:"muted-txt",children:"No logs"}):$(d.project).map((N,D)=>e.jsx("div",{className:"lib-log-row",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[e.jsx("span",{style:{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text-dim)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:N.content??N.summary??""}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:H(N.logged_at??N.timestamp??N.created_at)})]})},N.id??D))]})]})]},h)})]}),r==="board"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lib-board-legend",children:"Latest session/standup per lane — your live map of what every chat is working on."}),!l&&F.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No session cards found"}),e.jsx("div",{className:"lib-board-grid",children:F.map(d=>{const h=d.id??d.title??"",j=A===h,T=d.updated_at??d.saved_at,N=Ve(d.content??"");return e.jsxs("div",{className:"lib-board-card",onClick:()=>K(h),children:[e.jsx("div",{className:"lib-board-proj",children:d.project??"—"}),e.jsx("div",{className:"lib-board-title",title:d.title,children:d.title??"(no title)"}),e.jsx("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:6},children:e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:H(T)})}),!j&&e.jsx("div",{className:"lib-board-status",children:N}),j&&e.jsxs("div",{className:"lib-board-expanded",onClick:D=>D.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:d.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",d.id??"—"," · ",d.saved_at?new Date(d.saved_at).toLocaleString():"—"]})]})]},h)})})]})]})}function qe({targetSection:a,onClearTarget:r,onStartTour:s}){const n=t.useRef({});return t.useEffect(()=>{if(!a)return;const i=n.current[a];i&&i.scrollIntoView({behavior:"smooth",block:"start"}),r==null||r()},[a]),e.jsxs("div",{style:{padding:"20px 20px 32px",maxWidth:680},children:[e.jsxs("div",{className:"help-tour-cta",children:[e.jsxs("div",{className:"help-tour-cta-text",children:[e.jsx("div",{className:"help-tour-cta-title",children:"👑 Interactive Tour"}),"A quick 1-minute walkthrough of every panel and control in the Cockpit."]}),e.jsx("button",{className:"btn-sm btn-primary",onClick:s,children:"Start the Tour"})]}),e.jsx("div",{style:{marginBottom:16,fontSize:11,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"var(--text-dim)"},children:"Quick Reference"}),Ee.map(i=>e.jsxs("div",{className:"help-section",ref:l=>{n.current[i.id]=l},children:[e.jsx("div",{className:"help-section-h",children:i.title}),e.jsx("div",{className:"help-section-body",children:i.body})]},i.id)),e.jsxs("div",{className:"help-tips",children:[e.jsx("div",{className:"help-tips-title",children:"Tips"}),e.jsxs("div",{className:"help-tips-body",children:["Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.",`
`,"Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.",`
`,"Click the ? icon in any panel header to jump straight to that panel's help section."]})]})]})}function Je(){const a=t.useRef(!1),r=Re(),[s,n]=t.useState(()=>sessionStorage.getItem(X)??""),[i,l]=t.useState(!1),[o,c]=t.useState(null),[p,y]=t.useState("Dashboard"),[u,m]=t.useState([]),[k,w]=t.useState(!1),[f,v]=t.useState(null),[R,A]=t.useState([]),[E,g]=t.useState(!1),[C,z]=t.useState(null),[L,P]=t.useState(!1),[U,F]=t.useState(0),[K,$]=t.useState(null);t.useEffect(()=>{if(a.current)return;a.current=!0;const x=document.createElement("style");x.textContent=Ie,document.head.appendChild(x)},[]),t.useEffect(()=>{if(!s)return;let x=!1;try{x=!!localStorage.getItem(de)}catch{}if(!x){const O=setTimeout(()=>{F(0),P(!0)},1e3);return()=>clearTimeout(O)}},[s]);const d=t.useCallback(()=>{F(0),P(!0)},[]),h=t.useCallback(()=>{P(!1);try{localStorage.setItem(de,"1")}catch{}},[]),j=t.useCallback(()=>{F(x=>x>=pe.length-1?(h(),x):x+1)},[h]),T=t.useCallback(()=>F(x=>Math.max(0,x-1)),[]),N=t.useCallback(x=>{$(x),y("Help")},[]),D=Le(s),_=t.useCallback(async(x,O,M)=>{const q=await D(x,O,M);return q.status===401&&(sessionStorage.removeItem(X),n(""),l(!0)),q},[D]);t.useEffect(()=>{if(!s){c(null);return}fetch(`${xe}/health`).then(x=>x.json()).then(x=>c((x==null?void 0:x.status)==="ok")).catch(()=>c(!1))},[s]);const W=t.useCallback(async()=>{if(!s)return;w(!0),v(null);const{status:x,data:O}=await _("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(w(!1),x===200){const M=Array.isArray(O)?O:(O==null?void 0:O.items)??(O==null?void 0:O.cards)??[];m(M)}else v(`HTTP ${x}`)},[_,s]),G=t.useCallback(async()=>{if(!s)return;g(!0),z(null);const{status:x,data:O}=await _("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));g(!1),x===200?A(Array.isArray(O)?O:(O==null?void 0:O.logs)??[]):z(`HTTP ${x}`)},[_,s]);t.useEffect(()=>{s&&(W(),G())},[s,W,G]),t.useEffect(()=>{if(!s)return;const x=setInterval(W,3e4);return()=>clearInterval(x)},[s,W]),t.useEffect(()=>{if(!s)return;const x=setInterval(G,3e4);return()=>clearInterval(x)},[s,G]);const te=x=>{sessionStorage.setItem(X,x),n(x),l(!1)},ae=()=>{sessionStorage.removeItem(X),n(""),l(!1)},Y=o===!0?"var(--green)":o===!1?"var(--red)":"var(--amber)",b=o===!0?"Online":o===!1?"Offline":"Checking",S=u.filter(x=>!se(x.title)).length,I=S>0?`Approvals (${S})`:"Approvals",B=t.useMemo(()=>{const x=new Date;x.setHours(0,0,0,0);const O=V=>{const re=(V.agent??"").toLowerCase(),J=(V.content??"").toLowerCase();return re==="mail_auto_responder"||J.includes("mail_auto_responder")||J.startsWith("mail_reply_")},M=R.find(O),q=M?M.logged_at??M.timestamp??M.created_at:null,ve=R.filter(V=>{const re=V.content??"",J=V.logged_at??V.timestamp??V.created_at;return re.startsWith("mail_reply_")&&J&&new Date(J)>=x}).length,ie=q?(Date.now()-new Date(q).getTime())/6e4:1/0;return{status:ie<10?"green":ie<20?"amber":"red",lastRunTs:q,todayCount:ve}},[R]);return e.jsxs("div",{className:"kjle-root",children:[!s&&e.jsx(Oe,{onLogin:te,wrongKey:i}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("span",{style:{fontSize:18,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(Z,{color:Y,pulse:o===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:Y},children:["GW ",b]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:r}),s&&e.jsx("button",{onClick:d,className:"btn-sm btn-secondary",style:{fontSize:11},title:"Replay the guided tour",children:"? Tour"}),s&&e.jsx("button",{onClick:ae,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),s&&e.jsx("div",{className:"tabbar","data-tour":"tabbar",children:Te.map(x=>e.jsx("button",{"data-tour":x==="Dashboard"?"tab-dashboard":void 0,className:`tab-btn${p===x?" active":""}`,onClick:()=>y(x),children:x==="Approvals"?I:x},x))}),s&&e.jsxs("div",{className:"tab-content",children:[p==="Dashboard"&&e.jsx(Be,{gwOk:o,waitingItems:u,waitingLoading:k,onRefreshWaiting:W,waitingErr:f,logs:R,logsLoading:E,call:_,onHelp:()=>N("Dashboard"),autoReplier:B}),p==="Approvals"&&e.jsx(De,{items:u,loading:k,onRefresh:W,err:f,call:_,onHelp:()=>N("Approvals")}),p==="Mail"&&e.jsx(_e,{call:_,onHelp:()=>N("Mail")}),p==="Activity"&&e.jsx(He,{logs:R,loading:E,onRefresh:G,err:C,onHelp:()=>N("Activity")}),p==="Vault"&&e.jsx($e,{call:_,onHelp:()=>N("Vault")}),p==="Products"&&e.jsx(We,{onHelp:()=>N("Products")}),p==="Commands"&&e.jsx(Me,{call:_,onHelp:()=>N("Commands")}),p==="Library"&&e.jsx(Ke,{call:_}),p==="Help"&&e.jsx(qe,{targetSection:K,onClearTarget:()=>$(null),onStartTour:d})]}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(Z,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]}),L&&s&&e.jsx(Ge,{step:U,steps:pe,onNext:j,onBack:T,onSkip:h,onTabChange:y})]})}oe.createRoot(document.getElementById("root")).render(e.jsx(fe.StrictMode,{children:e.jsx(Je,{})}));
