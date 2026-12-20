import{r as a,a as ye,R as je}from"./react-wGySg1uH.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))i(c);new MutationObserver(c=>{for(const p of c)if(p.type==="childList")for(const o of p.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function s(c){const p={};return c.integrity&&(p.integrity=c.integrity),c.referrerPolicy&&(p.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?p.credentials="include":c.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function i(c){if(c.ep)return;c.ep=!0;const p=s(c);fetch(c.href,p)}})();var ge={exports:{}},re={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var we=a,Se=Symbol.for("react.element"),ke=Symbol.for("react.fragment"),Ce=Object.prototype.hasOwnProperty,Ne=we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Te={key:!0,ref:!0,__self:!0,__source:!0};function ve(t,r,s){var i,c={},p=null,o=null;s!==void 0&&(p=""+s),r.key!==void 0&&(p=""+r.key),r.ref!==void 0&&(o=r.ref);for(i in r)Ce.call(r,i)&&!Te.hasOwnProperty(i)&&(c[i]=r[i]);if(t&&t.defaultProps)for(i in r=t.defaultProps,r)c[i]===void 0&&(c[i]=r[i]);return{$$typeof:Se,type:t,key:p,ref:o,props:c,_owner:Ne.current}}re.Fragment=ke;re.jsx=ve;re.jsxs=ve;ge.exports=re;var e=ge.exports,ie={},me=ye;ie.createRoot=me.createRoot,ie.hydrateRoot=me.hydrateRoot;const fe="https://kj-ai-gateway.onrender.com",ee="gw_key",ue="kje_cockpit_tour_v1",he={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},ze=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],Ae=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],Ee=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands","Library","CCC","Progress","Help"],Re=["standup","session","build_state","build state","report","digest"],le=t=>{const r=(t??"").toLowerCase();return Re.some(s=>r.includes(s))},xe=[{title:"Welcome to Brain Cockpit",body:"This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",tab:null,selector:null},{title:"Status Strip",body:"At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",tab:"Dashboard",selector:"[data-tour='status-strip']"},{title:"Tabs Bar",body:"Everything is organized into tabs. Click any tab to switch views.",tab:null,selector:"[data-tour='tabbar']"},{title:"Dashboard Tab",body:"Your home view: the status strip, your top approvals, and recent activity.",tab:"Dashboard",selector:"[data-tour='tab-dashboard']"},{title:"Approvals Tab",body:"Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",tab:"Approvals",selector:"[data-tour='approvals-wrap']"},{title:"Approval Card Actions",body:"Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",tab:"Approvals",selector:"[data-tour='apv-section-need']"},{title:"Mail Tab",body:"HANDOFF and REPORT cards between your SC agents.",tab:"Mail",selector:"[data-tour='mail-panel']"},{title:"Activity Tab",body:"A live feed of what your SC agents just did.",tab:"Activity",selector:"[data-tour='activity-panel']"},{title:"Vault Tab",body:"Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",tab:"Vault",selector:"[data-tour='vault-panel']"},{title:"Products Tab",body:"A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",tab:"Products",selector:"[data-tour='products-panel']"},{title:"Commands Tab",body:"One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",tab:"Commands",selector:"[data-tour='commands-panel']"}],Oe=[{id:"Dashboard",title:"Dashboard",body:"Your home view. Shows the status strip (service health, today's cost, waiting and error counts) at the top, then your top 3 pending approvals and recent Brain activity side by side."},{id:"Approvals",title:"Approvals",body:`Items waiting on your decision, in two sections:

⛔ Needs your decision — Approve (green ✓) to proceed, Deny (red ✗) to hold.

👀 FYI / acknowledge — Informational digests. Click “▼ show” to expand.

The message box in each card lets you type a note and Send it directly to the SC lane. The card stays open so you can follow up. Approve/Deny also closes the card.`},{id:"Mail",title:"Mail",body:"Brain Cards: HANDOFF and REPORT messages between your SC agents. Use the project filter to narrow by project slug. Cards refresh every 30 seconds."},{id:"Activity",title:"Activity",body:"A live feed of Brain log entries — what your SC agents just did, tagged by project and log level (INFO, WARN, ERROR). Refreshes every 30 seconds. Click ↻ for an immediate refresh."},{id:"Vault",title:"Vault",body:`Secret manager for all Empire projects.

1. Search or click a project in the grid to load its keys.
2. Click Reveal next to any key to show its value.
3. Copy the value or Hide it when done.
4. Use the Add to Vault form to store new variables (project, service, key name, value).`},{id:"Products",title:"Products",body:"A searchable directory of every Empire site, portal, admin panel, and backend service. Click any tile to open in a new tab. Use the search bar to filter by name or URL. Services (orange tiles) are Render-hosted APIs."},{id:"Commands",title:"Commands",body:"One-click Brain tasks: each button sends a pre-filled HANDOFF card to the right SC agent. A confirmation dialog appears before sending. After sending, a status message confirms success or shows the HTTP error code."},{id:"CCC",title:"CCC",body:`Claude-in-Chrome relay and sessions board.

1. Relay: fill To SC (lane slug), From / task, Type and Message, then Send. It saves a REPORT card addressed to that lane. Link straight in with #?to=<lane>&from=<task> to prefill.
2. CCC Sessions: every SESSION / REPORT card and any card from CCC, with lane, status and search filters. Auto-refreshes every 30s.
3. View expands the full card. Continue copies a resume prompt to paste into a new Claude-in-Chrome tab.`},{id:"Progress",title:"Progress",body:"Per-product build progress, one row per PROGRESS card. Tiles roll up overall %, product count, on track and blocked. Filter by status or search, sort by % or name, click a row for full detail. Auto-refreshes every 60s."}],Le=`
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
`;function Pe(){const[t,r]=a.useState("");return a.useEffect(()=>{const s=()=>{const c=new Date;r(`${String(c.getUTCHours()).padStart(2,"0")}:${String(c.getUTCMinutes()).padStart(2,"0")}:${String(c.getUTCSeconds()).padStart(2,"0")}Z`)};s();const i=setInterval(s,1e3);return()=>clearInterval(i)},[]),t}function te({color:t,pulse:r=!1,size:s=6}){return e.jsx("span",{className:`sdot${r?" pulse":""}`,style:{width:s,height:s,background:t}})}function ce({label:t,badge:r,badgeClass:s="",className:i="",style:c={},children:p,refreshing:o,onHelp:u}){return e.jsxs("div",{className:`panel ${i}`,style:c,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:t}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[o&&e.jsx("span",{className:"spinner"}),r&&e.jsx("span",{className:`panel-badge ${s}`,children:r}),u&&e.jsx(Z,{onClick:u})]})]}),e.jsx("div",{className:"panel-body",children:p})]})}function U(t){if(!t)return"—";const r=(Date.now()-new Date(t).getTime())/1e3;return r<5?"just now":r<60?`${Math.floor(r)}s ago`:r<3600?`${Math.floor(r/60)}m ago`:r<86400?`${Math.floor(r/3600)}h ago`:`${Math.floor(r/86400)}d ago`}function Ie(t){return a.useCallback(async(s,i,c=null)=>{const p={method:s,headers:{"x-api-key":t,"Content-Type":"application/json"}};c&&(p.body=JSON.stringify(c));const o=await fetch(`${fe}${i}`,p);return{status:o.status,data:o.status!==204?await o.json().catch(()=>null):null}},[t])}function $e({onLogin:t,wrongKey:r}){const[s,i]=a.useState(""),c=p=>{p.preventDefault(),s.trim()&&t(s.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:c,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),r&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:s,onChange:p=>i(p.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function De({gwOk:t,waitingCount:r,errorCount:s,autoReplier:i}){const c=[{name:"Gateway",up:t===!0,down:t===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],p=h=>h.up===!0?"var(--green)":h.down===!0?"var(--red)":"var(--amber)",o=(i==null?void 0:i.status)??"red",u=o==="green"?"var(--green)":o==="amber"?"var(--amber)":"var(--red)",x=o==="green"?"green":o==="amber"?"amber":"red",S=i!=null&&i.lastRunTs?U(i.lastRunTs):"none",b=(i==null?void 0:i.todayCount)??0;return e.jsxs("div",{className:"status-strip","data-tour":"status-strip",children:[c.map((h,A)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(te,{color:p(h),size:6,pulse:h.up===!0}),e.jsx("span",{className:"svc-name",children:h.name}),A<c.length-1&&e.jsx("span",{className:"strip-sep"})]},h.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${r>0?"amber":"neutral"}`,children:r})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${s>0?"red":"neutral"}`,children:s})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx(te,{color:u,size:6}),e.jsx("span",{className:"strip-label",children:"Auto-responder"}),e.jsx("span",{className:`strip-val ${x}`,style:{marginLeft:2},children:S}),b>0&&e.jsxs("span",{className:"strip-val neutral",style:{marginLeft:4},children:[b," today"]})]})]})}function Be({gwOk:t,waitingItems:r,waitingLoading:s,onRefreshWaiting:i,waitingErr:c,logs:p,logsLoading:o,call:u,onHelp:x,autoReplier:S}){const[b,h]=a.useState({}),[A,T]=a.useState({}),k=p.filter(n=>n.level==="error").length,y=r.slice(0,3),N=p.slice(0,5),R=async(n,g)=>{h(z=>({...z,[n]:!0}));const{status:j}=await u("POST","/brain/respond",{title:n,action:g}).catch(()=>({status:0}));h(z=>({...z,[n]:!1})),T(z=>({...z,[n]:{ok:j===200,msg:j===200?`${g} sent`:`HTTP ${j}`}})),j===200&&i()},P=n=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[n]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(De,{gwOk:t,waitingCount:r.length,errorCount:k,autoReplier:S}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",s&&e.jsx("span",{className:"spinner"}),x&&e.jsx(Z,{onClick:x})]}),c&&e.jsx("div",{className:"error-txt",children:c}),y.length===0&&!s&&!c&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),y.map(n=>{const g=n.title??n.id??"",j=n.type==="approve",z=b[g],$=A[g];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:g,children:g}),j?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:z,onClick:()=>R(g,"approve"),children:z?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:z,onClick:()=>R(g,"deny"),children:z?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:z,onClick:()=>R(g,"approve"),children:z?"…":"→"})]}),$&&e.jsxs("div",{style:{fontSize:11,color:$.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[$.ok?"✓ ":"✗ ",$.msg]})]},g)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",o&&e.jsx("span",{className:"spinner"})]}),N.length===0&&!o&&e.jsx("div",{className:"muted-txt",children:"No activity"}),N.map((n,g)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[n.level&&e.jsx("span",{style:{fontSize:10,color:P(n.level),fontWeight:600},children:n.level.toUpperCase()}),n.project&&e.jsx("span",{className:"tag",children:n.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:U(n.timestamp??n.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:n.content??n.summary??""})]},n.id??g))]})]})]})}function be({item:t,call:r,onRefresh:s,isFyiCard:i=!1}){const[c,p]=a.useState(!1),[o,u]=a.useState(""),[x,S]=a.useState(!1),[b,h]=a.useState(!1),[A,T]=a.useState(null),[k,y]=a.useState(null),N=t.id??t.title??"",R=t.title??N,P=async j=>{S(!0),T(null);const z={title:R,action:j};o.trim()&&(z.text=o.trim());const{status:$}=await r("POST","/brain/respond",z).catch(()=>({status:0}));S(!1),$===200?(T({ok:!0,msg:`${j} sent`}),u(""),s()):T({ok:!1,msg:"Failed — retry"})},n=async()=>{if(!o.trim()||b)return;h(!0),y(null);const{status:j}=await r("POST","/brain/respond",{title:R,action:"answer",text:o.trim()}).catch(()=>({status:0}));h(!1),j===200?(u(""),y("sent"),setTimeout(()=>y(null),2e3)):y("error")},g=x||b;return e.jsxs("div",{className:`apv-card${i?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:R,children:R}),t.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>p(j=>!j),children:c?"▲":"▼"})]}),t.summary&&e.jsx("div",{className:`apv-summary${c?" expanded":""}`,children:t.summary}),e.jsxs("div",{className:"apv-meta",children:[t.project&&e.jsx("span",{className:"tag amber",children:t.project}),e.jsx("span",{className:"apv-age",children:U(t.created_at)}),e.jsx("span",{className:"tag dim",children:t.type??"pending"})]}),e.jsxs("div",{className:"apv-actions",children:[e.jsx("textarea",{className:"apv-msg-input",placeholder:"Message this lane…",value:o,rows:1,onChange:j=>u(j.target.value)}),e.jsxs("div",{className:"apv-btn-row",children:[k==="sent"?e.jsx("span",{style:{fontSize:11,color:"var(--green)",padding:"5px 4px",whiteSpace:"nowrap"},children:"Sent ✓"}):e.jsx("button",{className:"btn-sm btn-primary",disabled:g||!o.trim(),onClick:n,children:b?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:g,onClick:()=>P("approve"),children:x?"…":"✓ Approve"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:g,onClick:()=>P("deny"),children:x?"…":"✗ Deny"})]})]}),k==="error"&&e.jsx("div",{className:"apv-flash",style:{color:"var(--red)"},children:"Failed — retry"}),A&&e.jsxs("div",{className:"apv-flash",style:{color:A.ok?"var(--green)":"var(--red)"},children:[A.ok?"✓ ":"✗ ",A.msg]})]})}function Fe({items:t,loading:r,onRefresh:s,err:i,call:c,onHelp:p}){const[o,u]=a.useState(!1),x=t.filter(b=>!le(b.title)),S=t.filter(b=>le(b.title));return e.jsxs("div",{className:"apv-wrap","data-tour":"approvals-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[t.length," item",t.length!==1?"s":""," waiting"]}),p&&e.jsx(Z,{onClick:p})]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,disabled:r,children:r?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),i&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:i}),e.jsxs("div",{"data-tour":"apv-section-need",children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:x.length})]}),x.length===0&&!r&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),x.map((b,h)=>e.jsx(be,{item:b,call:c,onRefresh:s},b.id??b.title??h))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:S.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>u(b=>!b),children:o?"▲ hide":"▼ show"})]}),o&&e.jsxs(e.Fragment,{children:[S.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),S.map((b,h)=>e.jsx(be,{item:b,call:c,onRefresh:s,isFyiCard:!0},b.id??b.title??h))]})]})]})}function _e({call:t,onHelp:r}){const[s,i]=a.useState([]),[c,p]=a.useState(!1),[o,u]=a.useState(null),[x,S]=a.useState(""),b=a.useCallback(async()=>{p(!0),u(null);const h=`/brain/cards?limit=30${x?`&project=${encodeURIComponent(x)}`:""}`,{status:A,data:T}=await t("GET",h).catch(()=>({status:0,data:null}));p(!1),A===200?i(Array.isArray(T)?T:(T==null?void 0:T.cards)??[]):u(`HTTP ${A}`)},[t,x]);return a.useEffect(()=>{b()},[b]),a.useEffect(()=>{const h=setInterval(b,3e4);return()=>clearInterval(h)},[b]),e.jsx("div",{className:"full-tab-panel","data-tour":"mail-panel",children:e.jsxs(ce,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:c,onHelp:r,children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:x,onChange:h=>S(h.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:b,children:"↻"})]}),o&&e.jsx("div",{className:"error-txt",children:o}),s.map((h,A)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[h.project&&e.jsx("span",{className:"tag",children:h.project}),h.status&&e.jsx("span",{className:`tag ${h.status==="open"?"amber":"green"}`,children:h.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:U(h.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:h.title}),h.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:h.content})]},h.id??A)),!c&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"}),e.jsx(He,{call:t})]})})}function He({call:t}){const[r,s]=a.useState([]),[i,c]=a.useState(!1),[p,o]=a.useState(null),[u,x]=a.useState(null),S=a.useCallback(async()=>{c(!0),o(null);const{status:k,data:y}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(c(!1),k!==200){o(`HTTP ${k}`);return}const R=(Array.isArray(y)?y:(y==null?void 0:y.cards)??[]).filter(P=>(P.title??"").toUpperCase().startsWith("HANDOFF")&&(P.content??"").includes("REPLY from SC-"));R.sort((P,n)=>new Date(n.updated_at??n.saved_at??0)-new Date(P.updated_at??P.saved_at??0)),s(R)},[t]);a.useEffect(()=>{S()},[S]),a.useEffect(()=>{const k=setInterval(S,3e4);return()=>clearInterval(k)},[S]);const b=r.slice(0,30),h=k=>{const y=(k.content??"").match(/REPLY from SC-([^\s\n:,]+)/i);return y?`SC-${y[1]}`:k.project??"SC"},A=k=>{const y=k.match(/(?:->|→)\s*(.+)/);return y?y[1].trim():k.replace(/^HANDOFF\s*/i,"").trim()},T=k=>{const y=k.indexOf("REPLY from SC-");return y===-1?k:k.slice(y)};return e.jsxs("div",{style:{marginTop:20,borderTop:"1px solid var(--border)",paddingTop:16},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:13,color:"var(--heading)"},children:"🤖 Auto-Replies"}),i&&e.jsx("span",{className:"spinner"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto",fontSize:11},onClick:S,children:"↻"})]}),e.jsx("div",{style:{fontSize:11,color:"var(--text-dim)",marginBottom:10,lineHeight:1.5},children:"SCs answer their own mail every 5 min — reply-only, never acts."}),p&&e.jsx("div",{className:"error-txt",children:p}),!i&&!p&&b.length===0&&e.jsx("div",{className:"muted-txt",children:"No auto-replies yet"}),b.map((k,y)=>{const N=k.id??k.title??y,R=u===N,P=h(k),n=A(k.title??""),g=k.updated_at??k.saved_at;return e.jsxs("div",{style:{padding:"8px 0",borderBottom:"1px solid var(--border)",cursor:"pointer"},onClick:()=>x(j=>j===N?null:N),children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",minWidth:0},children:[e.jsx("span",{className:"tag",children:P}),e.jsx("span",{style:{fontSize:13,fontWeight:500,color:"var(--text)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:n,children:n}),e.jsx("span",{className:"tag green",children:"✓ replied"}),e.jsxs("span",{style:{fontSize:11,color:"var(--text-dim)",flexShrink:0,whiteSpace:"nowrap"},children:["replied ",U(g)]})]}),R&&e.jsx("div",{style:{marginTop:8,padding:"10px 12px",background:"var(--panel-2)",borderRadius:"var(--radius-btn)",border:"1px solid var(--border)"},onClick:j=>j.stopPropagation(),children:e.jsx("pre",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",whiteSpace:"pre-wrap",wordBreak:"break-word",lineHeight:1.6,margin:0,maxHeight:320,overflowY:"auto"},children:T(k.content??"")})})]},N)}),r.length>30&&e.jsxs("div",{style:{fontSize:11,color:"var(--text-dim)",paddingTop:8},children:["showing 30 of ",r.length]})]})}function Me({logs:t,loading:r,onRefresh:s,err:i,onHelp:c}){const p=o=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[o]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel","data-tour":"activity-panel",children:e.jsxs(ce,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:r,onHelp:c,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,children:"↻ Refresh"})}),i&&e.jsx("div",{className:"error-txt",children:i}),t.map((o,u)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[o.level&&e.jsx("span",{style:{fontSize:10,color:p(o.level),fontWeight:600},children:o.level.toUpperCase()}),o.project&&e.jsx("span",{className:"tag",children:o.project}),o.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:o.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:U(o.timestamp??o.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:o.content??o.summary??""})]},o.id??u)),!r&&!i&&t.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function We({call:t,onHelp:r}){const[s,i]=a.useState([]),[c,p]=a.useState(!1),[o,u]=a.useState(null),[x,S]=a.useState({}),[b,h]=a.useState(""),[A,T]=a.useState(""),[k,y]=a.useState({}),[N,R]=a.useState(!1),[P,n]=a.useState(null),[g,j]=a.useState(""),[z,$]=a.useState({}),[W,H]=a.useState({}),[Y,G]=a.useState({}),[m,v]=a.useState(!1),[C,O]=a.useState({project:"",service:"",key:"",value:""}),[E,F]=a.useState(null);a.useEffect(()=>{p(!0),u(null),t("GET","/brain/vault").then(({status:d,data:w})=>{p(!1),d===200&&w?(i(w.projects??[]),S(w.summary??{})):u(`HTTP ${d}`)}).catch(()=>{p(!1),u("Network error")})},[t]),a.useEffect(()=>{b&&(R(!0),n(null),y({}),j(""),$({}),t("GET",`/brain/vault/${encodeURIComponent(b)}`).then(({status:d,data:w})=>{R(!1),d===200&&w?y(w.secrets??{}):n(`HTTP ${d}`)}).catch(()=>{R(!1),n("Network error")}))},[t,b]);const D=async d=>{H(B=>({...B,[d]:!0})),G(B=>({...B,[d]:null}));const{status:w,data:L}=await t("GET",`/brain/vault/${encodeURIComponent(b)}/${encodeURIComponent(d)}/reveal`).catch(()=>({status:0,data:null}));H(B=>({...B,[d]:!1})),w===200&&(L==null?void 0:L.value)!==void 0?$(B=>({...B,[d]:{value:L.value,visible:!0}})):G(B=>({...B,[d]:`HTTP ${w}`}))},V=d=>$(w=>({...w,[d]:{...w[d],visible:!1}})),M=d=>{var w;return(w=navigator.clipboard)==null?void 0:w.writeText(d).catch(()=>{})},J=async d=>{d.preventDefault(),F("loading");const{status:w}=await t("POST","/brain/vault",C).catch(()=>({status:0}));w===200||w===201?(F({ok:!0,msg:`${C.key} saved`}),O({project:"",service:"",key:"",value:""}),setTimeout(()=>{F(null),v(!1)},2500)):F({ok:!1,msg:`HTTP ${w}`})},Q=s.filter(d=>!A||d.toLowerCase().includes(A.toLowerCase())),l=Object.keys(k).filter(d=>!g||d.toLowerCase().includes(g.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},"data-tour":"vault-panel",children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",display:"flex",alignItems:"center",gap:8},children:["Vault — Project Browser",r&&e.jsx(Z,{onClick:r})]}),c&&e.jsx("span",{className:"spinner"})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:o}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:A,onChange:d=>T(d.target.value)}),!c&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:Q.map(d=>{var B;const w=((B=x[d])==null?void 0:B.key_count)??"?",L=b===d;return e.jsxs("button",{onClick:()=>h(d),style:{background:L?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${L?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:L?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:L?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:d}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:w})]},d)})})]}),b&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[b,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[l.length," key",l.length!==1?"s":""]})]}),N&&e.jsx("span",{className:"spinner"})]}),P&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:P}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:g,onChange:d=>j(d.target.value)}),!N&&!P&&l.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),l.map(d=>{const w=k[d]??{},L=z[d],B=W[d],f=Y[d];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:d}),w.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:w.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:w.masked_value??"••••••"}),!(L!=null&&L.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>D(d),disabled:B,children:B?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(L==null?void 0:L.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:L.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>M(L.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>V(d),children:"Hide"})]}),f&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:f})]},d)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:m?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{v(d=>!d),F(null)},children:m?"Cancel":"+ Add"})]}),m&&e.jsxs("form",{onSubmit:J,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(d=>e.jsx("input",{className:"compose-input",placeholder:d,value:C[d],onChange:w=>O(L=>({...L,[d]:w.target.value}))},d)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:C.value,onChange:d=>O(w=>({...w,value:d.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:E==="loading",children:E==="loading"?"Saving…":"Save to Vault"}),E&&E!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:E.ok?"var(--green)":"var(--red)"},children:[E.ok?"✓ ":"✗ ",E.msg]})]})]})]})}function Ue({onHelp:t}){const[r,s]=a.useState(""),i=r.trim().toLowerCase(),c=(o,u,x=!1)=>{const S=i?u.filter(([b,h])=>b.toLowerCase().includes(i)||h.toLowerCase().includes(i)):u;return S.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:o}),e.jsx("div",{className:"prod-tiles",children:S.map(([b,h])=>e.jsx("a",{href:h,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${x?" svc":""}`,title:h,children:b},b))})]},o)},p=ze.map(o=>[o,`https://${o}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap","data-tour":"products-panel",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[e.jsx("input",{className:"prod-search",style:{flex:1,margin:0},placeholder:"Search products, services, or URLs…",value:r,onChange:o=>s(o.target.value)}),t&&e.jsx(Z,{onClick:t})]}),Object.entries(he).map(([o,u])=>c(o,u,!1)),c("Render Services (APIs & Backends)",p,!0),i&&Object.values(he).every(o=>o.filter(([u,x])=>u.toLowerCase().includes(i)||x.toLowerCase().includes(i)).length===0)&&p.filter(([o,u])=>o.toLowerCase().includes(i)||u.toLowerCase().includes(i)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',r,'"']})]})}function Ge({call:t,onHelp:r}){const[s,i]=a.useState({}),[c,p]=a.useState({}),o=async u=>{const{slug:x,subject:S,body:b,label:h}=u;if(!window.confirm(`Send this command to ${x}?

"${S}"`))return;p(y=>({...y,[h]:!0})),i(y=>({...y,[h]:null}));const A=`HANDOFF -> ${x}: ${S}`,{status:T}=await t("POST","/brain/cards",{title:A,project:x,content:b}).catch(()=>({status:0}));p(y=>({...y,[h]:!1}));const k=T===200||T===201;i(y=>({...y,[h]:{ok:k,msg:k?`Sent to ${x}`:`HTTP ${T}`}})),k&&setTimeout(()=>i(y=>({...y,[h]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel","data-tour":"commands-panel",children:e.jsx(ce,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},onHelp:r,children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Ae.map(u=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:c[u.label],onClick:()=>o(u),children:c[u.label]?"…":u.label}),s[u.label]&&e.jsxs("div",{style:{fontSize:11,color:s[u.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[s[u.label].ok?"✓ ":"✗ ",s[u.label].msg]})]},u.label))})})})}function Z({onClick:t}){return e.jsx("button",{className:"help-hint-btn",onClick:t,title:"Help for this tab","aria-label":"Help for this tab",children:"?"})}function Ve(t){const i=typeof window<"u"?window.innerWidth:1024,c=typeof window<"u"?window.innerHeight:768,p=Math.min(300,i-32);if(!t)return{position:"fixed",left:Math.max(16,(i-p)/2),top:"50%",transform:"translateY(-50%)",width:p};let o=t.bottom+14,u=t.left+t.width/2-p/2;u=Math.max(16,Math.min(u,i-p-16));const x=170;if(o+x>c-16){const S=t.top-x-14;o=S>=16?S:Math.max(16,c/2-x/2)}return{position:"fixed",top:o,left:u,width:p}}function Ye({step:t,steps:r,onNext:s,onBack:i,onSkip:c,onTabChange:p}){const[o,u]=a.useState(null),x=r[t],S=r.length,b=t===S-1;a.useEffect(()=>{x.tab&&p(x.tab);const A=setTimeout(()=>{if(!x.selector){u(null);return}const T=document.querySelector(x.selector);if(T){try{T.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{}u(T.getBoundingClientRect())}else u(null)},200);return()=>clearTimeout(A)},[t]),a.useEffect(()=>{const A=()=>{if(!x.selector)return;const T=document.querySelector(x.selector);T&&u(T.getBoundingClientRect())};return window.addEventListener("resize",A),()=>window.removeEventListener("resize",A)},[t]);const h=Ve(o);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e4},onClick:A=>A.stopPropagation()}),o?e.jsx("div",{style:{position:"fixed",left:o.left-5,top:o.top-5,width:o.width+10,height:o.height+10,boxShadow:"0 0 0 9999px rgba(13,17,23,0.82)",borderRadius:10,zIndex:10001,pointerEvents:"none",outline:"2px solid var(--violet)",outlineOffset:1,transition:"left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease"}}):e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(13,17,23,0.82)",pointerEvents:"none"}}),e.jsxs("div",{className:"tour-tooltip",style:{...h,zIndex:10002},children:[e.jsx("div",{className:"tour-tooltip-title",children:x.title}),e.jsx("div",{className:"tour-tooltip-body",children:x.body}),e.jsxs("div",{className:"tour-tooltip-footer",children:[e.jsxs("span",{className:"tour-progress",children:[t+1," / ",S]}),e.jsxs("div",{className:"tour-btn-row",children:[t>0&&e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:i,children:"Back"}),e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:c,children:"Skip"}),b?e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:c,children:"Done"}):e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:s,children:"Next →"})]})]})]})]})}const Ke=["All","Sessions","Standups","Build states","Handoffs","Reports","Vault","Other"];function de(t){const r=(t??"").toUpperCase();return r.startsWith("SESSION")?"Sessions":r.startsWith("STANDUP")?"Standups":r.includes("BUILD_STATE")||r.includes("BUILD STATE")?"Build states":r.startsWith("HANDOFF")?"Handoffs":r.startsWith("REPORT")?"Reports":r.includes("VAULT KEY")||r.startsWith("VAULT")?"Vault":"Other"}function qe(t){if(!t)return"";const r=t.split(`
`).map(s=>s.trim()).filter(Boolean);for(const s of r)if(/^(STATUS|NEXT|WORKING ON|DONE|IN PROGRESS|TASK)/i.test(s))return s;return r[0]??""}function Je({call:t}){const[r,s]=a.useState("cards"),[i,c]=a.useState([]),[p,o]=a.useState(!1),[u,x]=a.useState(null),[S,b]=a.useState([]),[h,A]=a.useState(""),[T,k]=a.useState("All"),[y,N]=a.useState("All"),[R,P]=a.useState(null),n=a.useCallback(async()=>{const{status:m,data:v}=await t("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));m===200&&b(Array.isArray(v)?v:(v==null?void 0:v.logs)??[])},[t]),g=a.useCallback(async()=>{o(!0),x(null);const{status:m,data:v}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(o(!1),m===200){const C=Array.isArray(v)?v:(v==null?void 0:v.cards)??[];C.sort((O,E)=>new Date(E.updated_at??E.saved_at??0)-new Date(O.updated_at??O.saved_at??0)),c(C)}else{const C=v==null?void 0:v.detail,O=C?`: ${Array.isArray(C)?C.map(E=>E.msg).join(", "):C}`:"";x(`HTTP ${m}${O}`)}},[t]);a.useEffect(()=>{g(),n()},[]);const j=()=>{P(null),g(),n()},z=a.useMemo(()=>{const m={};for(const v of i){const C=v.project??"—";m[C]=(m[C]??0)+1}return Object.entries(m).sort((v,C)=>C[1]-v[1])},[i]),$=a.useMemo(()=>{const m=h.trim().toLowerCase();return i.filter(v=>!(T!=="All"&&(v.project??"—")!==T||y!=="All"&&de(v.title)!==y||m&&!`${v.title??""} ${v.project??""} ${v.content??""}`.toLowerCase().includes(m)))},[i,T,y,h]),W=$.slice(0,150),H=a.useMemo(()=>{const m=C=>{const O=(C.title??"").toUpperCase();return O.startsWith("SESSION")||O.startsWith("STANDUP")||O.includes("BUILD_STATE")||O.includes("BUILD STATE")},v={};for(const C of i.filter(m)){const O=C.project??"—";(!v[O]||new Date(C.updated_at??C.saved_at??0)>new Date(v[O].updated_at??v[O].saved_at??0))&&(v[O]=C)}return Object.values(v).sort((C,O)=>new Date(O.updated_at??O.saved_at??0)-new Date(C.updated_at??C.saved_at??0))},[i]),Y=m=>P(v=>v===m?null:m),G=m=>S.filter(v=>v.project===m).slice(0,8);return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("button",{className:`lib-mode-btn${r==="cards"?" active":""}`,onClick:()=>s("cards"),children:"🔎 All cards"}),e.jsx("button",{className:`lib-mode-btn${r==="board"?" active":""}`,onClick:()=>s("board"),children:"📋 Sessions board"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:j,disabled:p,children:p?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),u&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:u}),r==="cards"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search title, project, content…",value:h,onChange:m=>A(m.target.value)}),e.jsxs("select",{className:"lib-select",value:T,onChange:m=>k(m.target.value),children:[e.jsxs("option",{value:"All",children:["All projects (",i.length,")"]}),z.map(([m,v])=>e.jsxs("option",{value:m,children:[m," (",v,")"]},m))]}),e.jsx("select",{className:"lib-select",value:y,onChange:m=>N(m.target.value),children:Ke.map(m=>e.jsx("option",{value:m,children:m},m))})]}),e.jsx("div",{className:"lib-count-row",children:p?"Loading…":`Showing ${W.length} of ${$.length} card${$.length!==1?"s":""}${$.length>150?" (capped at 150)":""}`}),!p&&!u&&W.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No cards found"}),W.map(m=>{const v=m.id??m.title??"",C=R===v,O=m.updated_at??m.saved_at;return e.jsxs("div",{className:"lib-card-row",onClick:()=>Y(v),children:[e.jsx("div",{className:"lib-card-title",title:m.title,children:m.title??"(no title)"}),e.jsxs("div",{className:"lib-card-meta",children:[m.project&&e.jsx("span",{className:"tag",children:m.project}),e.jsx("span",{className:"tag dim",children:de(m.title)}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:U(O)})]}),!C&&e.jsx("div",{className:"lib-card-preview",children:m.content??""}),C&&e.jsxs("div",{className:"lib-card-expanded",onClick:E=>E.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:m.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",m.id??"—"," · Saved: ",m.saved_at?new Date(m.saved_at).toLocaleString():"—"," · Updated: ",m.updated_at?new Date(m.updated_at).toLocaleString():"—"]}),m.project&&e.jsxs("div",{className:"lib-logs-section",children:[e.jsxs("div",{className:"lib-logs-title",children:["Recent logs for ",m.project]}),G(m.project).length===0?e.jsx("div",{className:"muted-txt",children:"No logs"}):G(m.project).map((E,F)=>e.jsx("div",{className:"lib-log-row",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[e.jsx("span",{style:{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text-dim)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:E.content??E.summary??""}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:U(E.logged_at??E.timestamp??E.created_at)})]})},E.id??F))]})]})]},v)})]}),r==="board"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lib-board-legend",children:"Latest session/standup per lane — your live map of what every chat is working on."}),!p&&H.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No session cards found"}),e.jsx("div",{className:"lib-board-grid",children:H.map(m=>{const v=m.id??m.title??"",C=R===v,O=m.updated_at??m.saved_at,E=qe(m.content??"");return e.jsxs("div",{className:"lib-board-card",onClick:()=>Y(v),children:[e.jsx("div",{className:"lib-board-proj",children:m.project??"—"}),e.jsx("div",{className:"lib-board-title",title:m.title,children:m.title??"(no title)"}),e.jsx("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:6},children:e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:U(O)})}),!C&&e.jsx("div",{className:"lib-board-status",children:E}),C&&e.jsxs("div",{className:"lib-board-expanded",onClick:F=>F.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:m.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",m.id??"—"," · ",m.saved_at?new Date(m.saved_at).toLocaleString():"—"]})]})]},v)})})]})]})}const Qe=["on track","at risk","blocked"];function Xe(t){return t==="on track"?"green":t==="blocked"?"red":"amber"}function Ze(t){const r=i=>se(t.content,i),s=parseFloat(String(r("PCT")).replace(/[^0-9.]/g,""));return{card:t,id:t.id??t.title??"",name:(t.title??"").replace(/^PROGRESS\s*→\s*/,"").trim()||"(unnamed)",pct:Number.isFinite(s)?Math.max(0,Math.min(100,s)):0,status:(r("STATUS")||"on track").toLowerCase(),phase:r("PHASE"),now:r("NOW"),next:r("NEXT"),blockedOn:r("BLOCKED_ON"),updated:r("UPDATED")||ae(t)}}function et({call:t}){const[r,s]=a.useState([]),[i,c]=a.useState(!1),[p,o]=a.useState(null),[u,x]=a.useState(""),[S,b]=a.useState(null),[h,A]=a.useState("pct"),[T,k]=a.useState(null),y=a.useCallback(async()=>{c(!0),o(null);const{status:n,data:g}=await t("GET","/brain/cards?title=PROGRESS&limit=200").catch(()=>({status:0,data:null}));if(c(!1),n===200){const j=Array.isArray(g)?g:(g==null?void 0:g.cards)??[];s(j.filter(z=>(z.title??"").startsWith("PROGRESS → ")))}else{const j=g==null?void 0:g.detail,z=j?`: ${Array.isArray(j)?j.map($=>$.msg).join(", "):j}`:"";o(`HTTP ${n}${z}`)}},[t]);a.useEffect(()=>{y();const n=setInterval(y,6e4);return()=>clearInterval(n)},[y]);const N=a.useMemo(()=>{const n=new Set;return r.filter(g=>n.has(g.title)?!1:(n.add(g.title),!0)).map(Ze)},[r]),R=a.useMemo(()=>({overall:N.length?Math.round(N.reduce((n,g)=>n+g.pct,0)/N.length):0,products:N.length,onTrack:N.filter(n=>n.status==="on track").length,blocked:N.filter(n=>n.status==="blocked").length}),[N]),P=a.useMemo(()=>{const n=u.trim().toLowerCase(),g=N.filter(j=>!(S&&j.status!==S||n&&!`${j.name} ${j.phase} ${j.now} ${j.next} ${j.blockedOn}`.toLowerCase().includes(n)));return g.sort(h==="name"?(j,z)=>j.name.localeCompare(z.name):(j,z)=>z.pct-j.pct||j.name.localeCompare(z.name)),g},[N,u,S,h]);return e.jsxs("div",{children:[e.jsxs("div",{className:"prog-tiles",children:[e.jsxs("div",{className:"prog-tile",children:[e.jsxs("div",{className:"prog-tile-val",children:[R.overall,"%"]}),e.jsx("div",{className:"prog-tile-lbl",children:"Overall"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val",children:R.products}),e.jsx("div",{className:"prog-tile-lbl",children:"Products"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val green",children:R.onTrack}),e.jsx("div",{className:"prog-tile-lbl",children:"On track"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val red",children:R.blocked}),e.jsx("div",{className:"prog-tile-lbl",children:"Blocked"})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"📈 Progress"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:y,disabled:i,children:i?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search product, phase, now, next…",value:u,onChange:n=>x(n.target.value)}),Qe.map(n=>e.jsx("button",{className:`prog-chip${S===n?" active":""}`,onClick:()=>b(g=>g===n?null:n),children:n},n)),e.jsxs("button",{className:"prog-chip",onClick:()=>A(n=>n==="pct"?"name":"pct"),children:["Sort: ",h==="pct"?"% desc":"name"]})]}),p&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:p}),e.jsx("div",{className:"lib-count-row",children:i&&N.length===0?"Loading…":`Showing ${P.length} of ${N.length} product${N.length!==1?"s":""} · auto-refresh 60s`}),!i&&!p&&N.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"First nightly run is 12:36 AM."}),P.map(n=>{const g=T===n.id,j=Xe(n.status);return e.jsxs("div",{className:"prog-row",onClick:()=>k(z=>z===n.id?null:n.id),children:[e.jsxs("div",{className:"prog-row-head",children:[e.jsx("div",{className:"prog-name",title:n.name,children:n.name}),e.jsx("div",{style:{color:"var(--text-dim)"},children:n.phase||"—"}),e.jsx("div",{className:"prog-track",children:e.jsx("div",{className:`prog-fill ${j}`,style:{width:`${n.pct}%`}})}),e.jsxs("div",{style:{color:"var(--heading)",fontWeight:600},children:[Math.round(n.pct),"%"]}),e.jsx("div",{children:e.jsx("span",{className:`tag ${j}`,children:n.status})})]}),e.jsxs("div",{className:"prog-line",children:[n.now&&e.jsxs(e.Fragment,{children:["NOW: ",n.now," "]}),n.next&&e.jsxs(e.Fragment,{children:["· NEXT: ",n.next," "]}),n.blockedOn&&n.blockedOn.toLowerCase()!=="none"&&e.jsxs(e.Fragment,{children:["· BLOCKED_ON: ",n.blockedOn," "]}),n.updated&&e.jsxs(e.Fragment,{children:["· Updated ",U(n.updated)]})]}),g&&e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:8},onClick:z=>z.stopPropagation(),children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:n.card.title}),e.jsx("div",{className:"lib-card-full-content",children:n.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",n.card.id??"—"," · Updated: ",ae(n.card)?new Date(ae(n.card)).toLocaleString():"—"]})]})]},n.id)})]})]})}const tt=["result","question","blocked"],at=["open","answered","all"];function rt(){try{const t=(window.location.hash||"").replace(/^#/,""),r=t.includes("?")?t.slice(t.indexOf("?")+1):t,s=new URLSearchParams(r);return{to:s.get("to")??"",from:s.get("from")??""}}catch{return{to:"",from:""}}}function st(t){const r=t.title??"";return r.startsWith("SESSION")||r.startsWith("REPORT →")||(t.content??"").includes("FROM CCC")}function se(t,r){const s=new RegExp(`^\\s*${r}:\\s*(.+)$`,"mi").exec(t??"");return s?s[1].trim():""}function ot(t){if(t.project)return t.project;const r=t.title??"";return r.startsWith("REPORT →")&&r.slice(8).split(":")[0].trim()||"—"}function nt(t){const r=se(t.content,"FROM CCC");if(r)return r;const s=t.title??"";if(s.startsWith("REPORT →")){const i=s.split(":").slice(1).join(":").trim(),c=i.lastIndexOf(" — ");return c>=0?i.slice(c+3).trim():i}return s}function it(t){return se(t.content,"TYPE")||de(t.title)}function lt(t){const r=se(t.content,"STATUS");return r?r.split(/\s+/)[0].toLowerCase():"open"}function dt(t){return t==="answered"?"green":t==="blocked"?"red":"amber"}function ae(t){return t.updated_at??t.created_at??t.saved_at}async function ct(t){try{return await navigator.clipboard.writeText(t),!0}catch{try{const r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();const s=document.execCommand("copy");return document.body.removeChild(r),s}catch{return!1}}}function pt({call:t}){const r=a.useMemo(()=>rt(),[]),[s,i]=a.useState(r.to),[c,p]=a.useState(r.from),[o,u]=a.useState("result"),[x,S]=a.useState(""),[b,h]=a.useState(null),[A,T]=a.useState(!1),[k,y]=a.useState([]),[N,R]=a.useState(!1),[P,n]=a.useState(null),[g,j]=a.useState("All"),[z,$]=a.useState("all"),[W,H]=a.useState(""),[Y,G]=a.useState(null),[m,v]=a.useState(null),C=a.useRef(null),O=a.useCallback((l,d=!0)=>{v({msg:l,ok:d}),C.current&&clearTimeout(C.current),C.current=setTimeout(()=>v(null),3e3)},[]);a.useEffect(()=>()=>{C.current&&clearTimeout(C.current)},[]);const E=a.useCallback(async()=>{R(!0),n(null);const{status:l,data:d}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(R(!1),l===200){const w=Array.isArray(d)?d:(d==null?void 0:d.cards)??[];y(w)}else{const w=d==null?void 0:d.detail,L=w?`: ${Array.isArray(w)?w.map(B=>B.msg).join(", "):w}`:"";n(`HTTP ${l}${L}`)}},[t]);a.useEffect(()=>{E();const l=setInterval(E,3e4);return()=>clearInterval(l)},[E]);const F=a.useMemo(()=>{const l=new Set;for(const d of k)d.project&&l.add(d.project);return[...l].sort((d,w)=>d.localeCompare(w))},[k]),D=a.useMemo(()=>k.filter(st).map(l=>({card:l,id:l.id??l.title??"",lane:ot(l),task:nt(l),type:it(l),status:lt(l),ts:ae(l)})).sort((l,d)=>new Date(d.ts??0)-new Date(l.ts??0)),[k]),V=a.useMemo(()=>[...new Set(D.map(l=>l.lane))].sort((l,d)=>l.localeCompare(d)),[D]),M=a.useMemo(()=>{const l=W.trim().toLowerCase();return D.filter(d=>!(g!=="All"&&d.lane!==g||z!=="all"&&d.status!==z||l&&!`${d.card.title??""} ${d.lane} ${d.task} ${d.card.content??""}`.toLowerCase().includes(l)))},[D,g,z,W]),J=async l=>{l.preventDefault();const d=s.trim(),w=c.trim(),L=x.trim(),B=[!d&&"To SC",!w&&"From / task",!L&&"Message"].filter(Boolean);if(B.length){h(`Required: ${B.join(", ")}`);return}h(null),T(!0);const{status:f,data:I}=await t("POST","/brain/cards",{title:`REPORT → ${d}: ${o} — ${w}`,project:d,content:`FROM CCC: ${w}
TYPE: ${o}

${L}

STATUS: open
CREATED: ${new Date().toISOString()}`}).catch(()=>({status:0,data:null}));if(T(!1),f===200||f===201)O(`Sent to ${d}`,!0),S(""),E();else{const _=I==null?void 0:I.detail,K=_?`: ${Array.isArray(_)?_.map(oe=>oe.msg).join(", "):_}`:"";h(`Send failed — HTTP ${f}${K}`)}},Q=async l=>{const d=(l.card.content??"").slice(0,500),w=`Resume CCC task "${l.task}" for ${l.lane}. Last status: ${l.status}.

${d}`,L=await ct(w);O(L?"Copied — paste into a new Claude-in-Chrome tab":"Copy failed — clipboard blocked",L)};return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"ccc-section-title",children:["📡 Relay ",e.jsx("span",{className:"ccc-section-sub",children:"Claude-in-Chrome → SC report"})]}),e.jsxs("form",{onSubmit:J,className:"ccc-form",children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"To SC (lane slug)",list:"ccc-lane-list",value:s,onChange:l=>i(l.target.value)}),e.jsx("datalist",{id:"ccc-lane-list",children:F.map(l=>e.jsx("option",{value:l},l))}),e.jsx("input",{className:"lib-search",placeholder:"From / task",value:c,onChange:l=>p(l.target.value)}),e.jsx("select",{className:"lib-select",value:o,onChange:l=>u(l.target.value),children:tt.map(l=>e.jsx("option",{value:l,children:l},l))})]}),e.jsx("textarea",{className:"lib-search ccc-textarea",placeholder:"Message",rows:5,value:x,onChange:l=>S(l.target.value)}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:8},children:[e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:A,children:A?e.jsx("span",{className:"spinner"}):"Send"}),b&&e.jsx("span",{className:"error-txt",children:b})]})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"🧭 CCC Sessions"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:E,disabled:N,children:N?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search lane, task, content…",value:W,onChange:l=>H(l.target.value)}),e.jsxs("select",{className:"lib-select",value:g,onChange:l=>j(l.target.value),children:[e.jsx("option",{value:"All",children:"All lanes"}),V.map(l=>e.jsx("option",{value:l,children:l},l))]}),e.jsx("select",{className:"lib-select",value:z,onChange:l=>$(l.target.value),children:at.map(l=>e.jsx("option",{value:l,children:l},l))})]}),P&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:P}),e.jsx("div",{className:"lib-count-row",children:N&&D.length===0?"Loading…":`Showing ${M.length} of ${D.length} CCC card${D.length!==1?"s":""} · auto-refresh 30s`}),!N&&!P&&M.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No CCC sessions found"}),M.length>0&&e.jsx("div",{className:"ccc-table-wrap",children:e.jsxs("table",{className:"ccc-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Lane"}),e.jsx("th",{children:"Task"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Last update"}),e.jsx("th",{})]})}),e.jsx("tbody",{children:M.map(l=>{const d=Y===l.id;return[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("span",{className:"tag",children:l.lane})}),e.jsx("td",{className:"ccc-task",title:l.card.title,children:l.task}),e.jsx("td",{children:e.jsx("span",{className:"tag dim",children:l.type})}),e.jsx("td",{children:e.jsx("span",{className:`tag ${dt(l.status)}`,children:l.status})}),e.jsx("td",{style:{color:"var(--text-dim)",whiteSpace:"nowrap"},title:l.ts?new Date(l.ts).toLocaleString():"",children:U(l.ts)}),e.jsxs("td",{style:{whiteSpace:"nowrap",textAlign:"right"},children:[e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>G(w=>w===l.id?null:l.id),children:d?"Hide":"View"})," ",e.jsx("button",{className:"btn-sm btn-cyan",onClick:()=>Q(l),children:"Continue"})]})]},l.id),d&&e.jsx("tr",{children:e.jsx("td",{colSpan:6,children:e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:0},children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:l.card.title??"(no title)"}),e.jsx("div",{className:"lib-card-full-content",children:l.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",l.card.id??"—"," · Updated: ",l.ts?new Date(l.ts).toLocaleString():"—"]})]})})},`${l.id}-x`)]})})]})})]}),m&&e.jsxs("div",{className:`ccc-toast ${m.ok?"green":"red"}`,children:[m.ok?"✓ ":"✗ ",m.msg]})]})}function mt({targetSection:t,onClearTarget:r,onStartTour:s}){const i=a.useRef({});return a.useEffect(()=>{if(!t)return;const c=i.current[t];c&&c.scrollIntoView({behavior:"smooth",block:"start"}),r==null||r()},[t]),e.jsxs("div",{style:{padding:"20px 20px 32px",maxWidth:680},children:[e.jsxs("div",{className:"help-tour-cta",children:[e.jsxs("div",{className:"help-tour-cta-text",children:[e.jsx("div",{className:"help-tour-cta-title",children:"👑 Interactive Tour"}),"A quick 1-minute walkthrough of every panel and control in the Cockpit."]}),e.jsx("button",{className:"btn-sm btn-primary",onClick:s,children:"Start the Tour"})]}),e.jsx("div",{style:{marginBottom:16,fontSize:11,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"var(--text-dim)"},children:"Quick Reference"}),Oe.map(c=>e.jsxs("div",{className:"help-section",ref:p=>{i.current[c.id]=p},children:[e.jsx("div",{className:"help-section-h",children:c.title}),e.jsx("div",{className:"help-section-body",children:c.body})]},c.id)),e.jsxs("div",{className:"help-tips",children:[e.jsx("div",{className:"help-tips-title",children:"Tips"}),e.jsxs("div",{className:"help-tips-body",children:["Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.",`
`,"Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.",`
`,"Click the ? icon in any panel header to jump straight to that panel's help section."]})]})]})}function ut(){const t=a.useRef(!1),r=Pe(),[s,i]=a.useState(()=>sessionStorage.getItem(ee)??""),[c,p]=a.useState(!1),[o,u]=a.useState(null),[x,S]=a.useState(()=>/[?&#]to=/.test(window.location.hash||"")?"CCC":"Dashboard"),[b,h]=a.useState([]),[A,T]=a.useState(!1),[k,y]=a.useState(null),[N,R]=a.useState([]),[P,n]=a.useState(!1),[g,j]=a.useState(null),[z,$]=a.useState(!1),[W,H]=a.useState(0),[Y,G]=a.useState(null);a.useEffect(()=>{if(t.current)return;t.current=!0;const f=document.createElement("style");f.textContent=Le,document.head.appendChild(f)},[]),a.useEffect(()=>{if(!s)return;let f=!1;try{f=!!localStorage.getItem(ue)}catch{}if(!f){const I=setTimeout(()=>{H(0),$(!0)},1e3);return()=>clearTimeout(I)}},[s]);const m=a.useCallback(()=>{H(0),$(!0)},[]),v=a.useCallback(()=>{$(!1);try{localStorage.setItem(ue,"1")}catch{}},[]),C=a.useCallback(()=>{H(f=>f>=xe.length-1?(v(),f):f+1)},[v]),O=a.useCallback(()=>H(f=>Math.max(0,f-1)),[]),E=a.useCallback(f=>{G(f),S("Help")},[]),F=Ie(s),D=a.useCallback(async(f,I,_)=>{const K=await F(f,I,_);return K.status===401&&(sessionStorage.removeItem(ee),i(""),p(!0)),K},[F]);a.useEffect(()=>{if(!s){u(null);return}fetch(`${fe}/health`).then(f=>f.json()).then(f=>u((f==null?void 0:f.status)==="ok")).catch(()=>u(!1))},[s]);const V=a.useCallback(async()=>{if(!s)return;T(!0),y(null);const{status:f,data:I}=await D("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(T(!1),f===200){const _=Array.isArray(I)?I:(I==null?void 0:I.items)??(I==null?void 0:I.cards)??[];h(_)}else y(`HTTP ${f}`)},[D,s]),M=a.useCallback(async()=>{if(!s)return;n(!0),j(null);const{status:f,data:I}=await D("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));n(!1),f===200?R(Array.isArray(I)?I:(I==null?void 0:I.logs)??[]):j(`HTTP ${f}`)},[D,s]);a.useEffect(()=>{s&&(V(),M())},[s,V,M]),a.useEffect(()=>{if(!s)return;const f=setInterval(V,3e4);return()=>clearInterval(f)},[s,V]),a.useEffect(()=>{if(!s)return;const f=setInterval(M,3e4);return()=>clearInterval(f)},[s,M]);const J=f=>{sessionStorage.setItem(ee,f),i(f),p(!1)},Q=()=>{sessionStorage.removeItem(ee),i(""),p(!1)},l=o===!0?"var(--green)":o===!1?"var(--red)":"var(--amber)",d=o===!0?"Online":o===!1?"Offline":"Checking",w=b.filter(f=>!le(f.title)).length,L=w>0?`Approvals (${w})`:"Approvals",B=a.useMemo(()=>{const f=new Date;f.setHours(0,0,0,0);const I=q=>{const ne=(q.agent??"").toLowerCase(),X=(q.content??"").toLowerCase();return ne==="mail_auto_responder"||X.includes("mail_auto_responder")||X.startsWith("mail_reply_")},_=N.find(I),K=_?_.logged_at??_.timestamp??_.created_at:null,oe=N.filter(q=>{const ne=q.content??"",X=q.logged_at??q.timestamp??q.created_at;return ne.startsWith("mail_reply_")&&X&&new Date(X)>=f}).length,pe=K?(Date.now()-new Date(K).getTime())/6e4:1/0;return{status:pe<10?"green":pe<20?"amber":"red",lastRunTs:K,todayCount:oe}},[N]);return e.jsxs("div",{className:"kjle-root",children:[!s&&e.jsx($e,{onLogin:J,wrongKey:c}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("span",{style:{fontSize:18,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(te,{color:l,pulse:o===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:l},children:["GW ",d]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:r}),s&&e.jsx("button",{onClick:m,className:"btn-sm btn-secondary",style:{fontSize:11},title:"Replay the guided tour",children:"? Tour"}),s&&e.jsx("button",{onClick:Q,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),s&&e.jsx("div",{className:"tabbar","data-tour":"tabbar",children:Ee.map(f=>e.jsx("button",{"data-tour":f==="Dashboard"?"tab-dashboard":void 0,className:`tab-btn${x===f?" active":""}`,onClick:()=>S(f),children:f==="Approvals"?L:f},f))}),s&&e.jsxs("div",{className:"tab-content",children:[x==="Dashboard"&&e.jsx(Be,{gwOk:o,waitingItems:b,waitingLoading:A,onRefreshWaiting:V,waitingErr:k,logs:N,logsLoading:P,call:D,onHelp:()=>E("Dashboard"),autoReplier:B}),x==="Approvals"&&e.jsx(Fe,{items:b,loading:A,onRefresh:V,err:k,call:D,onHelp:()=>E("Approvals")}),x==="Mail"&&e.jsx(_e,{call:D,onHelp:()=>E("Mail")}),x==="Activity"&&e.jsx(Me,{logs:N,loading:P,onRefresh:M,err:g,onHelp:()=>E("Activity")}),x==="Vault"&&e.jsx(We,{call:D,onHelp:()=>E("Vault")}),x==="Products"&&e.jsx(Ue,{onHelp:()=>E("Products")}),x==="Commands"&&e.jsx(Ge,{call:D,onHelp:()=>E("Commands")}),x==="Library"&&e.jsx(Je,{call:D}),x==="CCC"&&e.jsx(pt,{call:D}),x==="Progress"&&e.jsx(et,{call:D}),x==="Help"&&e.jsx(mt,{targetSection:Y,onClearTarget:()=>G(null),onStartTour:m})]}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(te,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]}),z&&s&&e.jsx(Ye,{step:W,steps:xe,onNext:C,onBack:O,onSkip:v,onTabChange:S})]})}ie.createRoot(document.getElementById("root")).render(e.jsx(je.StrictMode,{children:e.jsx(ut,{})}));
