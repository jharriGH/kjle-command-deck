import{r as a,a as we,R as Se}from"./react-wGySg1uH.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))i(c);new MutationObserver(c=>{for(const m of c)if(m.type==="childList")for(const o of m.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function s(c){const m={};return c.integrity&&(m.integrity=c.integrity),c.referrerPolicy&&(m.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?m.credentials="include":c.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function i(c){if(c.ep)return;c.ep=!0;const m=s(c);fetch(c.href,m)}})();var ge={exports:{}},re={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ke=a,Ce=Symbol.for("react.element"),Ne=Symbol.for("react.fragment"),Te=Object.prototype.hasOwnProperty,ze=ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ae={key:!0,ref:!0,__self:!0,__source:!0};function ve(t,r,s){var i,c={},m=null,o=null;s!==void 0&&(m=""+s),r.key!==void 0&&(m=""+r.key),r.ref!==void 0&&(o=r.ref);for(i in r)Te.call(r,i)&&!Ae.hasOwnProperty(i)&&(c[i]=r[i]);if(t&&t.defaultProps)for(i in r=t.defaultProps,r)c[i]===void 0&&(c[i]=r[i]);return{$$typeof:Ce,type:t,key:m,ref:o,props:c,_owner:ze.current}}re.Fragment=Ne;re.jsx=ve;re.jsxs=ve;ge.exports=re;var e=ge.exports,ie={},me=we;ie.createRoot=me.createRoot,ie.hydrateRoot=me.hydrateRoot;const fe="https://kj-ai-gateway.onrender.com",ee="gw_key",ue="kje_cockpit_tour_v1",he={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},Ee=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],Re=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],Oe=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands","Library","CCC","Progress","Help"],Le=["standup","session","build_state","build state","report","digest"],Pe=t=>{const r=(t??"").toLowerCase();return Le.some(s=>r.includes(s))},ye=t=>{const r=((t==null?void 0:t.action_type)??"").toString().toLowerCase();return r==="auto"||r==="fyi"||r==="needs_jim"?r:"needs_jim"},le=t=>t!=null&&t.action_type?ye(t)==="fyi":Pe(t==null?void 0:t.title),xe=[{title:"Welcome to Brain Cockpit",body:"This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",tab:null,selector:null},{title:"Status Strip",body:"At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",tab:"Dashboard",selector:"[data-tour='status-strip']"},{title:"Tabs Bar",body:"Everything is organized into tabs. Click any tab to switch views.",tab:null,selector:"[data-tour='tabbar']"},{title:"Dashboard Tab",body:"Your home view: the status strip, your top approvals, and recent activity.",tab:"Dashboard",selector:"[data-tour='tab-dashboard']"},{title:"Approvals Tab",body:"Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",tab:"Approvals",selector:"[data-tour='approvals-wrap']"},{title:"Approval Card Actions",body:"Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",tab:"Approvals",selector:"[data-tour='apv-section-need']"},{title:"Mail Tab",body:"HANDOFF and REPORT cards between your SC agents.",tab:"Mail",selector:"[data-tour='mail-panel']"},{title:"Activity Tab",body:"A live feed of what your SC agents just did.",tab:"Activity",selector:"[data-tour='activity-panel']"},{title:"Vault Tab",body:"Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",tab:"Vault",selector:"[data-tour='vault-panel']"},{title:"Products Tab",body:"A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",tab:"Products",selector:"[data-tour='products-panel']"},{title:"Commands Tab",body:"One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",tab:"Commands",selector:"[data-tour='commands-panel']"}],Ie=[{id:"Dashboard",title:"Dashboard",body:"Your home view. Shows the status strip (service health, today's cost, waiting and error counts) at the top, then your top 3 pending approvals and recent Brain activity side by side."},{id:"Approvals",title:"Approvals",body:`Items waiting on your decision, in two sections:

⛔ Needs your decision — Approve (green ✓) to proceed, Deny (red ✗) to hold.

👀 FYI / acknowledge — Informational digests. Click “▼ show” to expand.

The message box in each card lets you type a note and Send it directly to the SC lane. The card stays open so you can follow up. Approve/Deny also closes the card.`},{id:"Mail",title:"Mail",body:"Brain Cards: HANDOFF and REPORT messages between your SC agents. Use the project filter to narrow by project slug. Cards refresh every 30 seconds."},{id:"Activity",title:"Activity",body:"A live feed of Brain log entries — what your SC agents just did, tagged by project and log level (INFO, WARN, ERROR). Refreshes every 30 seconds. Click ↻ for an immediate refresh."},{id:"Vault",title:"Vault",body:`Secret manager for all Empire projects.

1. Search or click a project in the grid to load its keys.
2. Click Reveal next to any key to show its value.
3. Copy the value or Hide it when done.
4. Use the Add to Vault form to store new variables (project, service, key name, value).`},{id:"Products",title:"Products",body:"A searchable directory of every Empire site, portal, admin panel, and backend service. Click any tile to open in a new tab. Use the search bar to filter by name or URL. Services (orange tiles) are Render-hosted APIs."},{id:"Commands",title:"Commands",body:"One-click Brain tasks: each button sends a pre-filled HANDOFF card to the right SC agent. A confirmation dialog appears before sending. After sending, a status message confirms success or shows the HTTP error code."},{id:"CCC",title:"CCC",body:`Claude-in-Chrome relay and sessions board.

1. Relay: fill To SC (lane slug), From / task, Type and Message, then Send. It saves a REPORT card addressed to that lane. Link straight in with #?to=<lane>&from=<task> to prefill.
2. CCC Sessions: every SESSION / REPORT card and any card from CCC, with lane, status and search filters. Auto-refreshes every 30s.
3. View expands the full card. Continue copies a resume prompt to paste into a new Claude-in-Chrome tab.`},{id:"Progress",title:"Progress",body:"Per-product build progress, one row per PROGRESS card. Tiles roll up overall %, product count, on track and blocked. Filter by status or search, sort by % or name, click a row for full detail. Auto-refreshes every 60s."}],$e=`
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
`;function De(){const[t,r]=a.useState("");return a.useEffect(()=>{const s=()=>{const c=new Date;r(`${String(c.getUTCHours()).padStart(2,"0")}:${String(c.getUTCMinutes()).padStart(2,"0")}:${String(c.getUTCSeconds()).padStart(2,"0")}Z`)};s();const i=setInterval(s,1e3);return()=>clearInterval(i)},[]),t}function te({color:t,pulse:r=!1,size:s=6}){return e.jsx("span",{className:`sdot${r?" pulse":""}`,style:{width:s,height:s,background:t}})}function ce({label:t,badge:r,badgeClass:s="",className:i="",style:c={},children:m,refreshing:o,onHelp:h}){return e.jsxs("div",{className:`panel ${i}`,style:c,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:t}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[o&&e.jsx("span",{className:"spinner"}),r&&e.jsx("span",{className:`panel-badge ${s}`,children:r}),h&&e.jsx(Z,{onClick:h})]})]}),e.jsx("div",{className:"panel-body",children:m})]})}function G(t){if(!t)return"—";const r=(Date.now()-new Date(t).getTime())/1e3;return r<5?"just now":r<60?`${Math.floor(r)}s ago`:r<3600?`${Math.floor(r/60)}m ago`:r<86400?`${Math.floor(r/3600)}h ago`:`${Math.floor(r/86400)}d ago`}function Fe(t){return a.useCallback(async(s,i,c=null)=>{const m={method:s,headers:{"x-api-key":t,"Content-Type":"application/json"}};c&&(m.body=JSON.stringify(c));const o=await fetch(`${fe}${i}`,m);return{status:o.status,data:o.status!==204?await o.json().catch(()=>null):null}},[t])}function _e({onLogin:t,wrongKey:r}){const[s,i]=a.useState(""),c=m=>{m.preventDefault(),s.trim()&&t(s.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:c,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),r&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:s,onChange:m=>i(m.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function Be({gwOk:t,waitingCount:r,errorCount:s,autoReplier:i}){const c=[{name:"Gateway",up:t===!0,down:t===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],m=b=>b.up===!0?"var(--green)":b.down===!0?"var(--red)":"var(--amber)",o=(i==null?void 0:i.status)??"red",h=o==="green"?"var(--green)":o==="amber"?"var(--amber)":"var(--red)",x=o==="green"?"green":o==="amber"?"amber":"red",S=i!=null&&i.lastRunTs?G(i.lastRunTs):"none",g=(i==null?void 0:i.todayCount)??0;return e.jsxs("div",{className:"status-strip","data-tour":"status-strip",children:[c.map((b,A)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(te,{color:m(b),size:6,pulse:b.up===!0}),e.jsx("span",{className:"svc-name",children:b.name}),A<c.length-1&&e.jsx("span",{className:"strip-sep"})]},b.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${r>0?"amber":"neutral"}`,children:r})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${s>0?"red":"neutral"}`,children:s})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx(te,{color:h,size:6}),e.jsx("span",{className:"strip-label",children:"Auto-responder"}),e.jsx("span",{className:`strip-val ${x}`,style:{marginLeft:2},children:S}),g>0&&e.jsxs("span",{className:"strip-val neutral",style:{marginLeft:4},children:[g," today"]})]})]})}function He({gwOk:t,waitingItems:r,waitingLoading:s,onRefreshWaiting:i,waitingErr:c,logs:m,logsLoading:o,call:h,onHelp:x,autoReplier:S}){const[g,b]=a.useState({}),[A,z]=a.useState({}),C=m.filter(n=>n.level==="error").length,y=r.slice(0,3),N=m.slice(0,5),P=async(n,j)=>{b(T=>({...T,[n]:!0}));const{status:k}=await h("POST","/brain/respond",{title:n,action:j}).catch(()=>({status:0}));b(T=>({...T,[n]:!1})),z(T=>({...T,[n]:{ok:k===200,msg:k===200?`${j} sent`:`HTTP ${k}`}})),k===200&&i()},O=n=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[n]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(Be,{gwOk:t,waitingCount:r.length,errorCount:C,autoReplier:S}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",s&&e.jsx("span",{className:"spinner"}),x&&e.jsx(Z,{onClick:x})]}),c&&e.jsx("div",{className:"error-txt",children:c}),y.length===0&&!s&&!c&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),y.map(n=>{const j=n.title??n.id??"",k=n.type==="approve",T=g[j],I=A[j];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:j,children:j}),k?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:T,onClick:()=>P(j,"approve"),children:T?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:T,onClick:()=>P(j,"deny"),children:T?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:T,onClick:()=>P(j,"approve"),children:T?"…":"→"})]}),I&&e.jsxs("div",{style:{fontSize:11,color:I.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[I.ok?"✓ ":"✗ ",I.msg]})]},j)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",o&&e.jsx("span",{className:"spinner"})]}),N.length===0&&!o&&e.jsx("div",{className:"muted-txt",children:"No activity"}),N.map((n,j)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[n.level&&e.jsx("span",{style:{fontSize:10,color:O(n.level),fontWeight:600},children:n.level.toUpperCase()}),n.project&&e.jsx("span",{className:"tag",children:n.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:G(n.timestamp??n.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:n.content??n.summary??""})]},n.id??j))]})]})]})}function be({item:t,call:r,onRefresh:s,isFyiCard:i=!1}){const[c,m]=a.useState(!1),[o,h]=a.useState(""),[x,S]=a.useState(!1),[g,b]=a.useState(!1),[A,z]=a.useState(null),[C,y]=a.useState(null),[N,P]=a.useState(null),O=a.useRef(null);a.useEffect(()=>()=>{O.current&&clearTimeout(O.current)},[]);const n=(u,v=!0)=>{P({msg:u,ok:v}),O.current&&clearTimeout(O.current),O.current=setTimeout(()=>P(null),4e3)},j=t.id??t.title??"",k=t.title??j,T=ye(t),I=(t.step??"").toString().trim(),_=async u=>{S(!0),z(null);const v={title:k,action:u};o.trim()&&(v.text=o.trim());const{status:R}=await r("POST","/brain/respond",v).catch(()=>({status:0}));S(!1),R===200?(z({ok:!0,msg:`${u} sent`}),h(""),s()):z({ok:!1,msg:"Failed — retry"})},B=async()=>{S(!0),z(null);const{status:u,data:v}=await r("POST","/brain/approve-run",{title:k}).catch(()=>({status:0,data:null}));if(u===404){S(!1),n("approve-run not available, used normal approve",!0),await _("approve");return}if(S(!1),u===200){const R=String((v==null?void 0:v.result)??(v==null?void 0:v.outcome)??(v==null?void 0:v.status)??"recorded-only");n(`Approve & run: ${R}`,!/block/i.test(R)),/block/i.test(R)||s()}else z({ok:!1,msg:`Approve & run failed (HTTP ${u})`})},V=async()=>{const u=await je(I);n(u?"Step copied":"Copy failed",u)},W=async()=>{if(!o.trim()||g)return;b(!0),y(null);const{status:u}=await r("POST","/brain/respond",{title:k,action:"answer",text:o.trim()}).catch(()=>({status:0}));b(!1),u===200?(h(""),y("sent"),setTimeout(()=>y(null),2e3)):y("error")},p=x||g;return e.jsxs("div",{className:`apv-card${i?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:k,children:k}),t.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>m(u=>!u),children:c?"▲":"▼"})]}),t.summary&&e.jsx("div",{className:`apv-summary${c?" expanded":""}`,children:t.summary}),e.jsxs("div",{className:"apv-meta",children:[t.project&&e.jsx("span",{className:"tag amber",children:t.project}),e.jsx("span",{className:"apv-age",children:G(t.created_at)}),e.jsx("span",{className:"tag dim",children:t.type??"pending"}),e.jsx("span",{className:`apv-badge ${T}`,children:T==="auto"?"✓ auto — nothing more from you":T==="fyi"?"FYI":"✋ needs your step"})]}),T==="needs_jim"&&e.jsx("div",{className:"apv-step",children:I?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"apv-step-box",children:I}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:V,children:"Copy"})]}):e.jsx("div",{className:"apv-step-box empty",children:"Step: ask the lane SC for the exact command."})}),e.jsxs("div",{className:"apv-actions",children:[e.jsx("textarea",{className:"apv-msg-input",placeholder:"Message this lane…",value:o,rows:1,onChange:u=>h(u.target.value)}),e.jsxs("div",{className:"apv-btn-row",children:[C==="sent"?e.jsx("span",{style:{fontSize:11,color:"var(--green)",padding:"5px 4px",whiteSpace:"nowrap"},children:"Sent ✓"}):e.jsx("button",{className:"btn-sm btn-primary",disabled:p||!o.trim(),onClick:W,children:g?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:p,onClick:()=>_("approve"),children:x?"…":"✓ Approve"}),T==="auto"&&e.jsx("button",{className:"btn-sm btn-cyan",disabled:p,onClick:B,children:x?"…":"▶ Approve & run"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:p,onClick:()=>_("deny"),children:x?"…":"✗ Deny"})]})]}),C==="error"&&e.jsx("div",{className:"apv-flash",style:{color:"var(--red)"},children:"Failed — retry"}),A&&e.jsxs("div",{className:"apv-flash",style:{color:A.ok?"var(--green)":"var(--red)"},children:[A.ok?"✓ ":"✗ ",A.msg]}),N&&e.jsx("div",{className:`ccc-toast ${N.ok?"green":"red"}`,children:N.msg})]})}function Me({items:t,loading:r,onRefresh:s,err:i,call:c,onHelp:m}){const[o,h]=a.useState(!1),x=t.filter(g=>!le(g)),S=t.filter(g=>le(g));return e.jsxs("div",{className:"apv-wrap","data-tour":"approvals-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[t.length," item",t.length!==1?"s":""," waiting"]}),m&&e.jsx(Z,{onClick:m})]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,disabled:r,children:r?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),i&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:i}),e.jsxs("div",{"data-tour":"apv-section-need",children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:x.length})]}),x.length===0&&!r&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),x.map((g,b)=>e.jsx(be,{item:g,call:c,onRefresh:s},g.id??g.title??b))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:S.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>h(g=>!g),children:o?"▲ hide":"▼ show"})]}),o&&e.jsxs(e.Fragment,{children:[S.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),S.map((g,b)=>e.jsx(be,{item:g,call:c,onRefresh:s,isFyiCard:!0},g.id??g.title??b))]})]})]})}function We({call:t,onHelp:r}){const[s,i]=a.useState([]),[c,m]=a.useState(!1),[o,h]=a.useState(null),[x,S]=a.useState(""),g=a.useCallback(async()=>{m(!0),h(null);const b=`/brain/cards?limit=30${x?`&project=${encodeURIComponent(x)}`:""}`,{status:A,data:z}=await t("GET",b).catch(()=>({status:0,data:null}));m(!1),A===200?i(Array.isArray(z)?z:(z==null?void 0:z.cards)??[]):h(`HTTP ${A}`)},[t,x]);return a.useEffect(()=>{g()},[g]),a.useEffect(()=>{const b=setInterval(g,3e4);return()=>clearInterval(b)},[g]),e.jsx("div",{className:"full-tab-panel","data-tour":"mail-panel",children:e.jsxs(ce,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:c,onHelp:r,children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:x,onChange:b=>S(b.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:g,children:"↻"})]}),o&&e.jsx("div",{className:"error-txt",children:o}),s.map((b,A)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[b.project&&e.jsx("span",{className:"tag",children:b.project}),b.status&&e.jsx("span",{className:`tag ${b.status==="open"?"amber":"green"}`,children:b.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:G(b.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:b.title}),b.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:b.content})]},b.id??A)),!c&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"}),e.jsx(Ue,{call:t})]})})}function Ue({call:t}){const[r,s]=a.useState([]),[i,c]=a.useState(!1),[m,o]=a.useState(null),[h,x]=a.useState(null),S=a.useCallback(async()=>{c(!0),o(null);const{status:C,data:y}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(c(!1),C!==200){o(`HTTP ${C}`);return}const P=(Array.isArray(y)?y:(y==null?void 0:y.cards)??[]).filter(O=>(O.title??"").toUpperCase().startsWith("HANDOFF")&&(O.content??"").includes("REPLY from SC-"));P.sort((O,n)=>new Date(n.updated_at??n.saved_at??0)-new Date(O.updated_at??O.saved_at??0)),s(P)},[t]);a.useEffect(()=>{S()},[S]),a.useEffect(()=>{const C=setInterval(S,3e4);return()=>clearInterval(C)},[S]);const g=r.slice(0,30),b=C=>{const y=(C.content??"").match(/REPLY from SC-([^\s\n:,]+)/i);return y?`SC-${y[1]}`:C.project??"SC"},A=C=>{const y=C.match(/(?:->|→)\s*(.+)/);return y?y[1].trim():C.replace(/^HANDOFF\s*/i,"").trim()},z=C=>{const y=C.indexOf("REPLY from SC-");return y===-1?C:C.slice(y)};return e.jsxs("div",{style:{marginTop:20,borderTop:"1px solid var(--border)",paddingTop:16},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:13,color:"var(--heading)"},children:"🤖 Auto-Replies"}),i&&e.jsx("span",{className:"spinner"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto",fontSize:11},onClick:S,children:"↻"})]}),e.jsx("div",{style:{fontSize:11,color:"var(--text-dim)",marginBottom:10,lineHeight:1.5},children:"SCs answer their own mail every 5 min — reply-only, never acts."}),m&&e.jsx("div",{className:"error-txt",children:m}),!i&&!m&&g.length===0&&e.jsx("div",{className:"muted-txt",children:"No auto-replies yet"}),g.map((C,y)=>{const N=C.id??C.title??y,P=h===N,O=b(C),n=A(C.title??""),j=C.updated_at??C.saved_at;return e.jsxs("div",{style:{padding:"8px 0",borderBottom:"1px solid var(--border)",cursor:"pointer"},onClick:()=>x(k=>k===N?null:N),children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",minWidth:0},children:[e.jsx("span",{className:"tag",children:O}),e.jsx("span",{style:{fontSize:13,fontWeight:500,color:"var(--text)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:n,children:n}),e.jsx("span",{className:"tag green",children:"✓ replied"}),e.jsxs("span",{style:{fontSize:11,color:"var(--text-dim)",flexShrink:0,whiteSpace:"nowrap"},children:["replied ",G(j)]})]}),P&&e.jsx("div",{style:{marginTop:8,padding:"10px 12px",background:"var(--panel-2)",borderRadius:"var(--radius-btn)",border:"1px solid var(--border)"},onClick:k=>k.stopPropagation(),children:e.jsx("pre",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",whiteSpace:"pre-wrap",wordBreak:"break-word",lineHeight:1.6,margin:0,maxHeight:320,overflowY:"auto"},children:z(C.content??"")})})]},N)}),r.length>30&&e.jsxs("div",{style:{fontSize:11,color:"var(--text-dim)",paddingTop:8},children:["showing 30 of ",r.length]})]})}function Ge({logs:t,loading:r,onRefresh:s,err:i,onHelp:c}){const m=o=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[o]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel","data-tour":"activity-panel",children:e.jsxs(ce,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:r,onHelp:c,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,children:"↻ Refresh"})}),i&&e.jsx("div",{className:"error-txt",children:i}),t.map((o,h)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[o.level&&e.jsx("span",{style:{fontSize:10,color:m(o.level),fontWeight:600},children:o.level.toUpperCase()}),o.project&&e.jsx("span",{className:"tag",children:o.project}),o.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:o.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:G(o.timestamp??o.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:o.content??o.summary??""})]},o.id??h)),!r&&!i&&t.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function Ve({call:t,onHelp:r}){const[s,i]=a.useState([]),[c,m]=a.useState(!1),[o,h]=a.useState(null),[x,S]=a.useState({}),[g,b]=a.useState(""),[A,z]=a.useState(""),[C,y]=a.useState({}),[N,P]=a.useState(!1),[O,n]=a.useState(null),[j,k]=a.useState(""),[T,I]=a.useState({}),[_,B]=a.useState({}),[V,W]=a.useState({}),[p,u]=a.useState(!1),[v,R]=a.useState({project:"",service:"",key:"",value:""}),[E,H]=a.useState(null);a.useEffect(()=>{m(!0),h(null),t("GET","/brain/vault").then(({status:d,data:w})=>{m(!1),d===200&&w?(i(w.projects??[]),S(w.summary??{})):h(`HTTP ${d}`)}).catch(()=>{m(!1),h("Network error")})},[t]),a.useEffect(()=>{g&&(P(!0),n(null),y({}),k(""),I({}),t("GET",`/brain/vault/${encodeURIComponent(g)}`).then(({status:d,data:w})=>{P(!1),d===200&&w?y(w.secrets??{}):n(`HTTP ${d}`)}).catch(()=>{P(!1),n("Network error")}))},[t,g]);const D=async d=>{B(F=>({...F,[d]:!0})),W(F=>({...F,[d]:null}));const{status:w,data:L}=await t("GET",`/brain/vault/${encodeURIComponent(g)}/${encodeURIComponent(d)}/reveal`).catch(()=>({status:0,data:null}));B(F=>({...F,[d]:!1})),w===200&&(L==null?void 0:L.value)!==void 0?I(F=>({...F,[d]:{value:L.value,visible:!0}})):W(F=>({...F,[d]:`HTTP ${w}`}))},Y=d=>I(w=>({...w,[d]:{...w[d],visible:!1}})),U=d=>{var w;return(w=navigator.clipboard)==null?void 0:w.writeText(d).catch(()=>{})},J=async d=>{d.preventDefault(),H("loading");const{status:w}=await t("POST","/brain/vault",v).catch(()=>({status:0}));w===200||w===201?(H({ok:!0,msg:`${v.key} saved`}),R({project:"",service:"",key:"",value:""}),setTimeout(()=>{H(null),u(!1)},2500)):H({ok:!1,msg:`HTTP ${w}`})},Q=s.filter(d=>!A||d.toLowerCase().includes(A.toLowerCase())),l=Object.keys(C).filter(d=>!j||d.toLowerCase().includes(j.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},"data-tour":"vault-panel",children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",display:"flex",alignItems:"center",gap:8},children:["Vault — Project Browser",r&&e.jsx(Z,{onClick:r})]}),c&&e.jsx("span",{className:"spinner"})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:o}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:A,onChange:d=>z(d.target.value)}),!c&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:Q.map(d=>{var F;const w=((F=x[d])==null?void 0:F.key_count)??"?",L=g===d;return e.jsxs("button",{onClick:()=>b(d),style:{background:L?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${L?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:L?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:L?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:d}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:w})]},d)})})]}),g&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[g,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[l.length," key",l.length!==1?"s":""]})]}),N&&e.jsx("span",{className:"spinner"})]}),O&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:O}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:j,onChange:d=>k(d.target.value)}),!N&&!O&&l.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),l.map(d=>{const w=C[d]??{},L=T[d],F=_[d],f=V[d];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:d}),w.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:w.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:w.masked_value??"••••••"}),!(L!=null&&L.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>D(d),disabled:F,children:F?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(L==null?void 0:L.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:L.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>U(L.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>Y(d),children:"Hide"})]}),f&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:f})]},d)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:p?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{u(d=>!d),H(null)},children:p?"Cancel":"+ Add"})]}),p&&e.jsxs("form",{onSubmit:J,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(d=>e.jsx("input",{className:"compose-input",placeholder:d,value:v[d],onChange:w=>R(L=>({...L,[d]:w.target.value}))},d)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:v.value,onChange:d=>R(w=>({...w,value:d.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:E==="loading",children:E==="loading"?"Saving…":"Save to Vault"}),E&&E!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:E.ok?"var(--green)":"var(--red)"},children:[E.ok?"✓ ":"✗ ",E.msg]})]})]})]})}function Ye({onHelp:t}){const[r,s]=a.useState(""),i=r.trim().toLowerCase(),c=(o,h,x=!1)=>{const S=i?h.filter(([g,b])=>g.toLowerCase().includes(i)||b.toLowerCase().includes(i)):h;return S.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:o}),e.jsx("div",{className:"prod-tiles",children:S.map(([g,b])=>e.jsx("a",{href:b,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${x?" svc":""}`,title:b,children:g},g))})]},o)},m=Ee.map(o=>[o,`https://${o}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap","data-tour":"products-panel",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[e.jsx("input",{className:"prod-search",style:{flex:1,margin:0},placeholder:"Search products, services, or URLs…",value:r,onChange:o=>s(o.target.value)}),t&&e.jsx(Z,{onClick:t})]}),Object.entries(he).map(([o,h])=>c(o,h,!1)),c("Render Services (APIs & Backends)",m,!0),i&&Object.values(he).every(o=>o.filter(([h,x])=>h.toLowerCase().includes(i)||x.toLowerCase().includes(i)).length===0)&&m.filter(([o,h])=>o.toLowerCase().includes(i)||h.toLowerCase().includes(i)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',r,'"']})]})}function Ke({call:t,onHelp:r}){const[s,i]=a.useState({}),[c,m]=a.useState({}),o=async h=>{const{slug:x,subject:S,body:g,label:b}=h;if(!window.confirm(`Send this command to ${x}?

"${S}"`))return;m(y=>({...y,[b]:!0})),i(y=>({...y,[b]:null}));const A=`HANDOFF -> ${x}: ${S}`,{status:z}=await t("POST","/brain/cards",{title:A,project:x,content:g}).catch(()=>({status:0}));m(y=>({...y,[b]:!1}));const C=z===200||z===201;i(y=>({...y,[b]:{ok:C,msg:C?`Sent to ${x}`:`HTTP ${z}`}})),C&&setTimeout(()=>i(y=>({...y,[b]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel","data-tour":"commands-panel",children:e.jsx(ce,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},onHelp:r,children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Re.map(h=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:c[h.label],onClick:()=>o(h),children:c[h.label]?"…":h.label}),s[h.label]&&e.jsxs("div",{style:{fontSize:11,color:s[h.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[s[h.label].ok?"✓ ":"✗ ",s[h.label].msg]})]},h.label))})})})}function Z({onClick:t}){return e.jsx("button",{className:"help-hint-btn",onClick:t,title:"Help for this tab","aria-label":"Help for this tab",children:"?"})}function qe(t){const i=typeof window<"u"?window.innerWidth:1024,c=typeof window<"u"?window.innerHeight:768,m=Math.min(300,i-32);if(!t)return{position:"fixed",left:Math.max(16,(i-m)/2),top:"50%",transform:"translateY(-50%)",width:m};let o=t.bottom+14,h=t.left+t.width/2-m/2;h=Math.max(16,Math.min(h,i-m-16));const x=170;if(o+x>c-16){const S=t.top-x-14;o=S>=16?S:Math.max(16,c/2-x/2)}return{position:"fixed",top:o,left:h,width:m}}function Je({step:t,steps:r,onNext:s,onBack:i,onSkip:c,onTabChange:m}){const[o,h]=a.useState(null),x=r[t],S=r.length,g=t===S-1;a.useEffect(()=>{x.tab&&m(x.tab);const A=setTimeout(()=>{if(!x.selector){h(null);return}const z=document.querySelector(x.selector);if(z){try{z.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{}h(z.getBoundingClientRect())}else h(null)},200);return()=>clearTimeout(A)},[t]),a.useEffect(()=>{const A=()=>{if(!x.selector)return;const z=document.querySelector(x.selector);z&&h(z.getBoundingClientRect())};return window.addEventListener("resize",A),()=>window.removeEventListener("resize",A)},[t]);const b=qe(o);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e4},onClick:A=>A.stopPropagation()}),o?e.jsx("div",{style:{position:"fixed",left:o.left-5,top:o.top-5,width:o.width+10,height:o.height+10,boxShadow:"0 0 0 9999px rgba(13,17,23,0.82)",borderRadius:10,zIndex:10001,pointerEvents:"none",outline:"2px solid var(--violet)",outlineOffset:1,transition:"left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease"}}):e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(13,17,23,0.82)",pointerEvents:"none"}}),e.jsxs("div",{className:"tour-tooltip",style:{...b,zIndex:10002},children:[e.jsx("div",{className:"tour-tooltip-title",children:x.title}),e.jsx("div",{className:"tour-tooltip-body",children:x.body}),e.jsxs("div",{className:"tour-tooltip-footer",children:[e.jsxs("span",{className:"tour-progress",children:[t+1," / ",S]}),e.jsxs("div",{className:"tour-btn-row",children:[t>0&&e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:i,children:"Back"}),e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:c,children:"Skip"}),g?e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:c,children:"Done"}):e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:s,children:"Next →"})]})]})]})]})}const Qe=["All","Sessions","Standups","Build states","Handoffs","Reports","Vault","Other"];function de(t){const r=(t??"").toUpperCase();return r.startsWith("SESSION")?"Sessions":r.startsWith("STANDUP")?"Standups":r.includes("BUILD_STATE")||r.includes("BUILD STATE")?"Build states":r.startsWith("HANDOFF")?"Handoffs":r.startsWith("REPORT")?"Reports":r.includes("VAULT KEY")||r.startsWith("VAULT")?"Vault":"Other"}function Xe(t){if(!t)return"";const r=t.split(`
`).map(s=>s.trim()).filter(Boolean);for(const s of r)if(/^(STATUS|NEXT|WORKING ON|DONE|IN PROGRESS|TASK)/i.test(s))return s;return r[0]??""}function Ze({call:t}){const[r,s]=a.useState("cards"),[i,c]=a.useState([]),[m,o]=a.useState(!1),[h,x]=a.useState(null),[S,g]=a.useState([]),[b,A]=a.useState(""),[z,C]=a.useState("All"),[y,N]=a.useState("All"),[P,O]=a.useState(null),n=a.useCallback(async()=>{const{status:p,data:u}=await t("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));p===200&&g(Array.isArray(u)?u:(u==null?void 0:u.logs)??[])},[t]),j=a.useCallback(async()=>{o(!0),x(null);const{status:p,data:u}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(o(!1),p===200){const v=Array.isArray(u)?u:(u==null?void 0:u.cards)??[];v.sort((R,E)=>new Date(E.updated_at??E.saved_at??0)-new Date(R.updated_at??R.saved_at??0)),c(v)}else{const v=u==null?void 0:u.detail,R=v?`: ${Array.isArray(v)?v.map(E=>E.msg).join(", "):v}`:"";x(`HTTP ${p}${R}`)}},[t]);a.useEffect(()=>{j(),n()},[]);const k=()=>{O(null),j(),n()},T=a.useMemo(()=>{const p={};for(const u of i){const v=u.project??"—";p[v]=(p[v]??0)+1}return Object.entries(p).sort((u,v)=>v[1]-u[1])},[i]),I=a.useMemo(()=>{const p=b.trim().toLowerCase();return i.filter(u=>!(z!=="All"&&(u.project??"—")!==z||y!=="All"&&de(u.title)!==y||p&&!`${u.title??""} ${u.project??""} ${u.content??""}`.toLowerCase().includes(p)))},[i,z,y,b]),_=I.slice(0,150),B=a.useMemo(()=>{const p=v=>{const R=(v.title??"").toUpperCase();return R.startsWith("SESSION")||R.startsWith("STANDUP")||R.includes("BUILD_STATE")||R.includes("BUILD STATE")},u={};for(const v of i.filter(p)){const R=v.project??"—";(!u[R]||new Date(v.updated_at??v.saved_at??0)>new Date(u[R].updated_at??u[R].saved_at??0))&&(u[R]=v)}return Object.values(u).sort((v,R)=>new Date(R.updated_at??R.saved_at??0)-new Date(v.updated_at??v.saved_at??0))},[i]),V=p=>O(u=>u===p?null:p),W=p=>S.filter(u=>u.project===p).slice(0,8);return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("button",{className:`lib-mode-btn${r==="cards"?" active":""}`,onClick:()=>s("cards"),children:"🔎 All cards"}),e.jsx("button",{className:`lib-mode-btn${r==="board"?" active":""}`,onClick:()=>s("board"),children:"📋 Sessions board"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:k,disabled:m,children:m?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),h&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:h}),r==="cards"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search title, project, content…",value:b,onChange:p=>A(p.target.value)}),e.jsxs("select",{className:"lib-select",value:z,onChange:p=>C(p.target.value),children:[e.jsxs("option",{value:"All",children:["All projects (",i.length,")"]}),T.map(([p,u])=>e.jsxs("option",{value:p,children:[p," (",u,")"]},p))]}),e.jsx("select",{className:"lib-select",value:y,onChange:p=>N(p.target.value),children:Qe.map(p=>e.jsx("option",{value:p,children:p},p))})]}),e.jsx("div",{className:"lib-count-row",children:m?"Loading…":`Showing ${_.length} of ${I.length} card${I.length!==1?"s":""}${I.length>150?" (capped at 150)":""}`}),!m&&!h&&_.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No cards found"}),_.map(p=>{const u=p.id??p.title??"",v=P===u,R=p.updated_at??p.saved_at;return e.jsxs("div",{className:"lib-card-row",onClick:()=>V(u),children:[e.jsx("div",{className:"lib-card-title",title:p.title,children:p.title??"(no title)"}),e.jsxs("div",{className:"lib-card-meta",children:[p.project&&e.jsx("span",{className:"tag",children:p.project}),e.jsx("span",{className:"tag dim",children:de(p.title)}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:G(R)})]}),!v&&e.jsx("div",{className:"lib-card-preview",children:p.content??""}),v&&e.jsxs("div",{className:"lib-card-expanded",onClick:E=>E.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:p.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",p.id??"—"," · Saved: ",p.saved_at?new Date(p.saved_at).toLocaleString():"—"," · Updated: ",p.updated_at?new Date(p.updated_at).toLocaleString():"—"]}),p.project&&e.jsxs("div",{className:"lib-logs-section",children:[e.jsxs("div",{className:"lib-logs-title",children:["Recent logs for ",p.project]}),W(p.project).length===0?e.jsx("div",{className:"muted-txt",children:"No logs"}):W(p.project).map((E,H)=>e.jsx("div",{className:"lib-log-row",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[e.jsx("span",{style:{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text-dim)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:E.content??E.summary??""}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:G(E.logged_at??E.timestamp??E.created_at)})]})},E.id??H))]})]})]},u)})]}),r==="board"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lib-board-legend",children:"Latest session/standup per lane — your live map of what every chat is working on."}),!m&&B.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No session cards found"}),e.jsx("div",{className:"lib-board-grid",children:B.map(p=>{const u=p.id??p.title??"",v=P===u,R=p.updated_at??p.saved_at,E=Xe(p.content??"");return e.jsxs("div",{className:"lib-board-card",onClick:()=>V(u),children:[e.jsx("div",{className:"lib-board-proj",children:p.project??"—"}),e.jsx("div",{className:"lib-board-title",title:p.title,children:p.title??"(no title)"}),e.jsx("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:6},children:e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:G(R)})}),!v&&e.jsx("div",{className:"lib-board-status",children:E}),v&&e.jsxs("div",{className:"lib-board-expanded",onClick:H=>H.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:p.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",p.id??"—"," · ",p.saved_at?new Date(p.saved_at).toLocaleString():"—"]})]})]},u)})})]})]})}const et=["on track","at risk","blocked"];function tt(t){return t==="on track"?"green":t==="blocked"?"red":"amber"}function at(t){const r=i=>se(t.content,i),s=parseFloat(String(r("PCT")).replace(/[^0-9.]/g,""));return{card:t,id:t.id??t.title??"",name:(t.title??"").replace(/^PROGRESS\s*→\s*/,"").trim()||"(unnamed)",pct:Number.isFinite(s)?Math.max(0,Math.min(100,s)):0,status:(r("STATUS")||"on track").toLowerCase(),phase:r("PHASE"),now:r("NOW"),next:r("NEXT"),blockedOn:r("BLOCKED_ON"),updated:r("UPDATED")||ae(t)}}function rt({call:t}){const[r,s]=a.useState([]),[i,c]=a.useState(!1),[m,o]=a.useState(null),[h,x]=a.useState(""),[S,g]=a.useState(null),[b,A]=a.useState("pct"),[z,C]=a.useState(null),y=a.useCallback(async()=>{c(!0),o(null);const{status:n,data:j}=await t("GET","/brain/cards?title=PROGRESS&limit=200").catch(()=>({status:0,data:null}));if(c(!1),n===200){const k=Array.isArray(j)?j:(j==null?void 0:j.cards)??[];s(k.filter(T=>(T.title??"").startsWith("PROGRESS → ")))}else{const k=j==null?void 0:j.detail,T=k?`: ${Array.isArray(k)?k.map(I=>I.msg).join(", "):k}`:"";o(`HTTP ${n}${T}`)}},[t]);a.useEffect(()=>{y();const n=setInterval(y,6e4);return()=>clearInterval(n)},[y]);const N=a.useMemo(()=>{const n=new Set;return r.filter(j=>n.has(j.title)?!1:(n.add(j.title),!0)).map(at)},[r]),P=a.useMemo(()=>({overall:N.length?Math.round(N.reduce((n,j)=>n+j.pct,0)/N.length):0,products:N.length,onTrack:N.filter(n=>n.status==="on track").length,blocked:N.filter(n=>n.status==="blocked").length}),[N]),O=a.useMemo(()=>{const n=h.trim().toLowerCase(),j=N.filter(k=>!(S&&k.status!==S||n&&!`${k.name} ${k.phase} ${k.now} ${k.next} ${k.blockedOn}`.toLowerCase().includes(n)));return j.sort(b==="name"?(k,T)=>k.name.localeCompare(T.name):(k,T)=>T.pct-k.pct||k.name.localeCompare(T.name)),j},[N,h,S,b]);return e.jsxs("div",{children:[e.jsxs("div",{className:"prog-tiles",children:[e.jsxs("div",{className:"prog-tile",children:[e.jsxs("div",{className:"prog-tile-val",children:[P.overall,"%"]}),e.jsx("div",{className:"prog-tile-lbl",children:"Overall"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val",children:P.products}),e.jsx("div",{className:"prog-tile-lbl",children:"Products"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val green",children:P.onTrack}),e.jsx("div",{className:"prog-tile-lbl",children:"On track"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val red",children:P.blocked}),e.jsx("div",{className:"prog-tile-lbl",children:"Blocked"})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"📈 Progress"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:y,disabled:i,children:i?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search product, phase, now, next…",value:h,onChange:n=>x(n.target.value)}),et.map(n=>e.jsx("button",{className:`prog-chip${S===n?" active":""}`,onClick:()=>g(j=>j===n?null:n),children:n},n)),e.jsxs("button",{className:"prog-chip",onClick:()=>A(n=>n==="pct"?"name":"pct"),children:["Sort: ",b==="pct"?"% desc":"name"]})]}),m&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:m}),e.jsx("div",{className:"lib-count-row",children:i&&N.length===0?"Loading…":`Showing ${O.length} of ${N.length} product${N.length!==1?"s":""} · auto-refresh 60s`}),!i&&!m&&N.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"First nightly run is 12:36 AM."}),O.map(n=>{const j=z===n.id,k=tt(n.status);return e.jsxs("div",{className:"prog-row",onClick:()=>C(T=>T===n.id?null:n.id),children:[e.jsxs("div",{className:"prog-row-head",children:[e.jsx("div",{className:"prog-name",title:n.name,children:n.name}),e.jsx("div",{style:{color:"var(--text-dim)"},children:n.phase||"—"}),e.jsx("div",{className:"prog-track",children:e.jsx("div",{className:`prog-fill ${k}`,style:{width:`${n.pct}%`}})}),e.jsxs("div",{style:{color:"var(--heading)",fontWeight:600},children:[Math.round(n.pct),"%"]}),e.jsx("div",{children:e.jsx("span",{className:`tag ${k}`,children:n.status})})]}),e.jsxs("div",{className:"prog-line",children:[n.now&&e.jsxs(e.Fragment,{children:["NOW: ",n.now," "]}),n.next&&e.jsxs(e.Fragment,{children:["· NEXT: ",n.next," "]}),n.blockedOn&&n.blockedOn.toLowerCase()!=="none"&&e.jsxs(e.Fragment,{children:["· BLOCKED_ON: ",n.blockedOn," "]}),n.updated&&e.jsxs(e.Fragment,{children:["· Updated ",G(n.updated)]})]}),j&&e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:8},onClick:T=>T.stopPropagation(),children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:n.card.title}),e.jsx("div",{className:"lib-card-full-content",children:n.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",n.card.id??"—"," · Updated: ",ae(n.card)?new Date(ae(n.card)).toLocaleString():"—"]})]})]},n.id)})]})]})}const st=["result","question","blocked"],ot=["open","answered","all"];function nt(){try{const t=(window.location.hash||"").replace(/^#/,""),r=t.includes("?")?t.slice(t.indexOf("?")+1):t,s=new URLSearchParams(r);return{to:s.get("to")??"",from:s.get("from")??""}}catch{return{to:"",from:""}}}function it(t){const r=t.title??"";return r.startsWith("SESSION")||r.startsWith("REPORT →")||(t.content??"").includes("FROM CCC")}function se(t,r){const s=new RegExp(`^\\s*${r}:\\s*(.+)$`,"mi").exec(t??"");return s?s[1].trim():""}function lt(t){if(t.project)return t.project;const r=t.title??"";return r.startsWith("REPORT →")&&r.slice(8).split(":")[0].trim()||"—"}function dt(t){const r=se(t.content,"FROM CCC");if(r)return r;const s=t.title??"";if(s.startsWith("REPORT →")){const i=s.split(":").slice(1).join(":").trim(),c=i.lastIndexOf(" — ");return c>=0?i.slice(c+3).trim():i}return s}function ct(t){return se(t.content,"TYPE")||de(t.title)}function pt(t){const r=se(t.content,"STATUS");return r?r.split(/\s+/)[0].toLowerCase():"open"}function mt(t){return t==="answered"?"green":t==="blocked"?"red":"amber"}function ae(t){return t.updated_at??t.created_at??t.saved_at}async function je(t){try{return await navigator.clipboard.writeText(t),!0}catch{try{const r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();const s=document.execCommand("copy");return document.body.removeChild(r),s}catch{return!1}}}function ut({call:t}){const r=a.useMemo(()=>nt(),[]),[s,i]=a.useState(r.to),[c,m]=a.useState(r.from),[o,h]=a.useState("result"),[x,S]=a.useState(""),[g,b]=a.useState(null),[A,z]=a.useState(!1),[C,y]=a.useState([]),[N,P]=a.useState(!1),[O,n]=a.useState(null),[j,k]=a.useState("All"),[T,I]=a.useState("all"),[_,B]=a.useState(""),[V,W]=a.useState(null),[p,u]=a.useState(null),v=a.useRef(null),R=a.useCallback((l,d=!0)=>{u({msg:l,ok:d}),v.current&&clearTimeout(v.current),v.current=setTimeout(()=>u(null),3e3)},[]);a.useEffect(()=>()=>{v.current&&clearTimeout(v.current)},[]);const E=a.useCallback(async()=>{P(!0),n(null);const{status:l,data:d}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(P(!1),l===200){const w=Array.isArray(d)?d:(d==null?void 0:d.cards)??[];y(w)}else{const w=d==null?void 0:d.detail,L=w?`: ${Array.isArray(w)?w.map(F=>F.msg).join(", "):w}`:"";n(`HTTP ${l}${L}`)}},[t]);a.useEffect(()=>{E();const l=setInterval(E,3e4);return()=>clearInterval(l)},[E]);const H=a.useMemo(()=>{const l=new Set;for(const d of C)d.project&&l.add(d.project);return[...l].sort((d,w)=>d.localeCompare(w))},[C]),D=a.useMemo(()=>C.filter(it).map(l=>({card:l,id:l.id??l.title??"",lane:lt(l),task:dt(l),type:ct(l),status:pt(l),ts:ae(l)})).sort((l,d)=>new Date(d.ts??0)-new Date(l.ts??0)),[C]),Y=a.useMemo(()=>[...new Set(D.map(l=>l.lane))].sort((l,d)=>l.localeCompare(d)),[D]),U=a.useMemo(()=>{const l=_.trim().toLowerCase();return D.filter(d=>!(j!=="All"&&d.lane!==j||T!=="all"&&d.status!==T||l&&!`${d.card.title??""} ${d.lane} ${d.task} ${d.card.content??""}`.toLowerCase().includes(l)))},[D,j,T,_]),J=async l=>{l.preventDefault();const d=s.trim(),w=c.trim(),L=x.trim(),F=[!d&&"To SC",!w&&"From / task",!L&&"Message"].filter(Boolean);if(F.length){b(`Required: ${F.join(", ")}`);return}b(null),z(!0);const{status:f,data:$}=await t("POST","/brain/cards",{title:`REPORT → ${d}: ${o} — ${w}`,project:d,content:`FROM CCC: ${w}
TYPE: ${o}

${L}

STATUS: open
CREATED: ${new Date().toISOString()}`}).catch(()=>({status:0,data:null}));if(z(!1),f===200||f===201)R(`Sent to ${d}`,!0),S(""),E();else{const M=$==null?void 0:$.detail,K=M?`: ${Array.isArray(M)?M.map(oe=>oe.msg).join(", "):M}`:"";b(`Send failed — HTTP ${f}${K}`)}},Q=async l=>{const d=(l.card.content??"").slice(0,500),w=`Resume CCC task "${l.task}" for ${l.lane}. Last status: ${l.status}.

${d}`,L=await je(w);R(L?"Copied — paste into a new Claude-in-Chrome tab":"Copy failed — clipboard blocked",L)};return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"ccc-section-title",children:["📡 Relay ",e.jsx("span",{className:"ccc-section-sub",children:"Claude-in-Chrome → SC report"})]}),e.jsxs("form",{onSubmit:J,className:"ccc-form",children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"To SC (lane slug)",list:"ccc-lane-list",value:s,onChange:l=>i(l.target.value)}),e.jsx("datalist",{id:"ccc-lane-list",children:H.map(l=>e.jsx("option",{value:l},l))}),e.jsx("input",{className:"lib-search",placeholder:"From / task",value:c,onChange:l=>m(l.target.value)}),e.jsx("select",{className:"lib-select",value:o,onChange:l=>h(l.target.value),children:st.map(l=>e.jsx("option",{value:l,children:l},l))})]}),e.jsx("textarea",{className:"lib-search ccc-textarea",placeholder:"Message",rows:5,value:x,onChange:l=>S(l.target.value)}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:8},children:[e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:A,children:A?e.jsx("span",{className:"spinner"}):"Send"}),g&&e.jsx("span",{className:"error-txt",children:g})]})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"🧭 CCC Sessions"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:E,disabled:N,children:N?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search lane, task, content…",value:_,onChange:l=>B(l.target.value)}),e.jsxs("select",{className:"lib-select",value:j,onChange:l=>k(l.target.value),children:[e.jsx("option",{value:"All",children:"All lanes"}),Y.map(l=>e.jsx("option",{value:l,children:l},l))]}),e.jsx("select",{className:"lib-select",value:T,onChange:l=>I(l.target.value),children:ot.map(l=>e.jsx("option",{value:l,children:l},l))})]}),O&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:O}),e.jsx("div",{className:"lib-count-row",children:N&&D.length===0?"Loading…":`Showing ${U.length} of ${D.length} CCC card${D.length!==1?"s":""} · auto-refresh 30s`}),!N&&!O&&U.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No CCC sessions found"}),U.length>0&&e.jsx("div",{className:"ccc-table-wrap",children:e.jsxs("table",{className:"ccc-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Lane"}),e.jsx("th",{children:"Task"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Last update"}),e.jsx("th",{})]})}),e.jsx("tbody",{children:U.map(l=>{const d=V===l.id;return[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("span",{className:"tag",children:l.lane})}),e.jsx("td",{className:"ccc-task",title:l.card.title,children:l.task}),e.jsx("td",{children:e.jsx("span",{className:"tag dim",children:l.type})}),e.jsx("td",{children:e.jsx("span",{className:`tag ${mt(l.status)}`,children:l.status})}),e.jsx("td",{style:{color:"var(--text-dim)",whiteSpace:"nowrap"},title:l.ts?new Date(l.ts).toLocaleString():"",children:G(l.ts)}),e.jsxs("td",{style:{whiteSpace:"nowrap",textAlign:"right"},children:[e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>W(w=>w===l.id?null:l.id),children:d?"Hide":"View"})," ",e.jsx("button",{className:"btn-sm btn-cyan",onClick:()=>Q(l),children:"Continue"})]})]},l.id),d&&e.jsx("tr",{children:e.jsx("td",{colSpan:6,children:e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:0},children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:l.card.title??"(no title)"}),e.jsx("div",{className:"lib-card-full-content",children:l.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",l.card.id??"—"," · Updated: ",l.ts?new Date(l.ts).toLocaleString():"—"]})]})})},`${l.id}-x`)]})})]})})]}),p&&e.jsxs("div",{className:`ccc-toast ${p.ok?"green":"red"}`,children:[p.ok?"✓ ":"✗ ",p.msg]})]})}function ht({targetSection:t,onClearTarget:r,onStartTour:s}){const i=a.useRef({});return a.useEffect(()=>{if(!t)return;const c=i.current[t];c&&c.scrollIntoView({behavior:"smooth",block:"start"}),r==null||r()},[t]),e.jsxs("div",{style:{padding:"20px 20px 32px",maxWidth:680},children:[e.jsxs("div",{className:"help-tour-cta",children:[e.jsxs("div",{className:"help-tour-cta-text",children:[e.jsx("div",{className:"help-tour-cta-title",children:"👑 Interactive Tour"}),"A quick 1-minute walkthrough of every panel and control in the Cockpit."]}),e.jsx("button",{className:"btn-sm btn-primary",onClick:s,children:"Start the Tour"})]}),e.jsx("div",{style:{marginBottom:16,fontSize:11,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"var(--text-dim)"},children:"Quick Reference"}),Ie.map(c=>e.jsxs("div",{className:"help-section",ref:m=>{i.current[c.id]=m},children:[e.jsx("div",{className:"help-section-h",children:c.title}),e.jsx("div",{className:"help-section-body",children:c.body})]},c.id)),e.jsxs("div",{className:"help-tips",children:[e.jsx("div",{className:"help-tips-title",children:"Tips"}),e.jsxs("div",{className:"help-tips-body",children:["Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.",`
`,"Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.",`
`,"Click the ? icon in any panel header to jump straight to that panel's help section."]})]})]})}function xt(){const t=a.useRef(!1),r=De(),[s,i]=a.useState(()=>sessionStorage.getItem(ee)??""),[c,m]=a.useState(!1),[o,h]=a.useState(null),[x,S]=a.useState(()=>/[?&#]to=/.test(window.location.hash||"")?"CCC":"Dashboard"),[g,b]=a.useState([]),[A,z]=a.useState(!1),[C,y]=a.useState(null),[N,P]=a.useState([]),[O,n]=a.useState(!1),[j,k]=a.useState(null),[T,I]=a.useState(!1),[_,B]=a.useState(0),[V,W]=a.useState(null);a.useEffect(()=>{if(t.current)return;t.current=!0;const f=document.createElement("style");f.textContent=$e,document.head.appendChild(f)},[]),a.useEffect(()=>{if(!s)return;let f=!1;try{f=!!localStorage.getItem(ue)}catch{}if(!f){const $=setTimeout(()=>{B(0),I(!0)},1e3);return()=>clearTimeout($)}},[s]);const p=a.useCallback(()=>{B(0),I(!0)},[]),u=a.useCallback(()=>{I(!1);try{localStorage.setItem(ue,"1")}catch{}},[]),v=a.useCallback(()=>{B(f=>f>=xe.length-1?(u(),f):f+1)},[u]),R=a.useCallback(()=>B(f=>Math.max(0,f-1)),[]),E=a.useCallback(f=>{W(f),S("Help")},[]),H=Fe(s),D=a.useCallback(async(f,$,M)=>{const K=await H(f,$,M);return K.status===401&&(sessionStorage.removeItem(ee),i(""),m(!0)),K},[H]);a.useEffect(()=>{if(!s){h(null);return}fetch(`${fe}/health`).then(f=>f.json()).then(f=>h((f==null?void 0:f.status)==="ok")).catch(()=>h(!1))},[s]);const Y=a.useCallback(async()=>{if(!s)return;z(!0),y(null);const{status:f,data:$}=await D("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(z(!1),f===200){const M=Array.isArray($)?$:($==null?void 0:$.items)??($==null?void 0:$.cards)??[];b(M)}else y(`HTTP ${f}`)},[D,s]),U=a.useCallback(async()=>{if(!s)return;n(!0),k(null);const{status:f,data:$}=await D("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));n(!1),f===200?P(Array.isArray($)?$:($==null?void 0:$.logs)??[]):k(`HTTP ${f}`)},[D,s]);a.useEffect(()=>{s&&(Y(),U())},[s,Y,U]),a.useEffect(()=>{if(!s)return;const f=setInterval(Y,3e4);return()=>clearInterval(f)},[s,Y]),a.useEffect(()=>{if(!s)return;const f=setInterval(U,3e4);return()=>clearInterval(f)},[s,U]);const J=f=>{sessionStorage.setItem(ee,f),i(f),m(!1)},Q=()=>{sessionStorage.removeItem(ee),i(""),m(!1)},l=o===!0?"var(--green)":o===!1?"var(--red)":"var(--amber)",d=o===!0?"Online":o===!1?"Offline":"Checking",w=g.filter(f=>!le(f)).length,L=w>0?`Approvals (${w})`:"Approvals",F=a.useMemo(()=>{const f=new Date;f.setHours(0,0,0,0);const $=q=>{const ne=(q.agent??"").toLowerCase(),X=(q.content??"").toLowerCase();return ne==="mail_auto_responder"||X.includes("mail_auto_responder")||X.startsWith("mail_reply_")},M=N.find($),K=M?M.logged_at??M.timestamp??M.created_at:null,oe=N.filter(q=>{const ne=q.content??"",X=q.logged_at??q.timestamp??q.created_at;return ne.startsWith("mail_reply_")&&X&&new Date(X)>=f}).length,pe=K?(Date.now()-new Date(K).getTime())/6e4:1/0;return{status:pe<10?"green":pe<20?"amber":"red",lastRunTs:K,todayCount:oe}},[N]);return e.jsxs("div",{className:"kjle-root",children:[!s&&e.jsx(_e,{onLogin:J,wrongKey:c}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("span",{style:{fontSize:18,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(te,{color:l,pulse:o===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:l},children:["GW ",d]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:r}),s&&e.jsx("button",{onClick:p,className:"btn-sm btn-secondary",style:{fontSize:11},title:"Replay the guided tour",children:"? Tour"}),s&&e.jsx("button",{onClick:Q,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),s&&e.jsx("div",{className:"tabbar","data-tour":"tabbar",children:Oe.map(f=>e.jsx("button",{"data-tour":f==="Dashboard"?"tab-dashboard":void 0,className:`tab-btn${x===f?" active":""}`,onClick:()=>S(f),children:f==="Approvals"?L:f},f))}),s&&e.jsxs("div",{className:"tab-content",children:[x==="Dashboard"&&e.jsx(He,{gwOk:o,waitingItems:g,waitingLoading:A,onRefreshWaiting:Y,waitingErr:C,logs:N,logsLoading:O,call:D,onHelp:()=>E("Dashboard"),autoReplier:F}),x==="Approvals"&&e.jsx(Me,{items:g,loading:A,onRefresh:Y,err:C,call:D,onHelp:()=>E("Approvals")}),x==="Mail"&&e.jsx(We,{call:D,onHelp:()=>E("Mail")}),x==="Activity"&&e.jsx(Ge,{logs:N,loading:O,onRefresh:U,err:j,onHelp:()=>E("Activity")}),x==="Vault"&&e.jsx(Ve,{call:D,onHelp:()=>E("Vault")}),x==="Products"&&e.jsx(Ye,{onHelp:()=>E("Products")}),x==="Commands"&&e.jsx(Ke,{call:D,onHelp:()=>E("Commands")}),x==="Library"&&e.jsx(Ze,{call:D}),x==="CCC"&&e.jsx(ut,{call:D}),x==="Progress"&&e.jsx(rt,{call:D}),x==="Help"&&e.jsx(ht,{targetSection:V,onClearTarget:()=>W(null),onStartTour:p})]}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(te,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]}),T&&s&&e.jsx(Je,{step:_,steps:xe,onNext:v,onBack:R,onSkip:u,onTabChange:S})]})}ie.createRoot(document.getElementById("root")).render(e.jsx(Se.StrictMode,{children:e.jsx(xt,{})}));
