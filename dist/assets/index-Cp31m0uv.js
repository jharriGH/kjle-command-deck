import{r,a as Re,R as Le}from"./react-wGySg1uH.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const o of l.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function s(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(i){if(i.ep)return;i.ep=!0;const l=s(i);fetch(i.href,l)}})();var ke={exports:{}},oe={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Oe=r,Pe=Symbol.for("react.element"),$e=Symbol.for("react.fragment"),Ie=Object.prototype.hasOwnProperty,Be=Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,De={key:!0,ref:!0,__self:!0,__source:!0};function Ne(t,a,s){var n,i={},l=null,o=null;s!==void 0&&(l=""+s),a.key!==void 0&&(l=""+a.key),a.ref!==void 0&&(o=a.ref);for(n in a)Ie.call(a,n)&&!De.hasOwnProperty(n)&&(i[n]=a[n]);if(t&&t.defaultProps)for(n in a=t.defaultProps,a)i[n]===void 0&&(i[n]=a[n]);return{$$typeof:Pe,type:t,key:l,ref:o,props:i,_owner:Be.current}}oe.Fragment=$e;oe.jsx=Ne;oe.jsxs=Ne;ke.exports=oe;var e=ke.exports,pe={},be=Re;pe.createRoot=be.createRoot,pe.hydrateRoot=be.hydrateRoot;const Ce="https://kj-ai-gateway.onrender.com",re="gw_key",fe="kje_cockpit_tour_v1",ve={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},Fe=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],_e=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],Me=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands","Library","CCC","Progress","Ask Brain","Memories","Help"],ye="kje_prog_last_overall",je="kje_nudge_log",He=["standup","session","build_state","build state","report","digest"],We=t=>{const a=(t??"").toLowerCase();return He.some(s=>a.includes(s))},Te=t=>{const a=((t==null?void 0:t.action_type)??"").toString().toLowerCase();return a==="auto"||a==="fyi"||a==="needs_jim"?a:"needs_jim"},ue=t=>t!=null&&t.action_type?Te(t)==="fyi":We(t==null?void 0:t.title),we=[{title:"Welcome to Brain Cockpit",body:"This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",tab:null,selector:null},{title:"Status Strip",body:"At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",tab:"Dashboard",selector:"[data-tour='status-strip']"},{title:"Tabs Bar",body:"Everything is organized into tabs. Click any tab to switch views.",tab:null,selector:"[data-tour='tabbar']"},{title:"Dashboard Tab",body:"Your home view: the status strip, your top approvals, and recent activity.",tab:"Dashboard",selector:"[data-tour='tab-dashboard']"},{title:"Approvals Tab",body:"Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",tab:"Approvals",selector:"[data-tour='approvals-wrap']"},{title:"Approval Card Actions",body:"Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",tab:"Approvals",selector:"[data-tour='apv-section-need']"},{title:"Mail Tab",body:"HANDOFF and REPORT cards between your SC agents.",tab:"Mail",selector:"[data-tour='mail-panel']"},{title:"Activity Tab",body:"A live feed of what your SC agents just did.",tab:"Activity",selector:"[data-tour='activity-panel']"},{title:"Vault Tab",body:"Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",tab:"Vault",selector:"[data-tour='vault-panel']"},{title:"Products Tab",body:"A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",tab:"Products",selector:"[data-tour='products-panel']"},{title:"Commands Tab",body:"One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",tab:"Commands",selector:"[data-tour='commands-panel']"}],Ue=[{id:"Dashboard",title:"Dashboard",body:`Your home view.

• Status strip: Gateway / Brain / Dispatch / Sender health, today's cost, Waiting and Errors counts.
• Auto-responder dot: green = mail auto-responder ran in the last 10 min, amber = 10-20 min, red = older. Shows replies sent today.
• Waiting on you: your top pending approvals with quick ✓ / ✗.
• Recent Activity: the latest Brain log lines.
• Auto-Replies: the most recent replies the auto-responder sent back to SC lanes.`},{id:"Approvals",title:"Approvals",body:`Everything waiting on you, split into ⛔ Needs your decision and 👀 FYI.

• Badges: '✓ auto — nothing more from you' = a safe, pre-approved step the system can run itself. '✋ needs your step' = something only you can do or decide. FYI = read and acknowledge.
• Step box: shows the exact next step for that item, with a Copy button.
• Approve & run: only ✓ auto items actually run a command. Approving any other item just records your yes and closes the card — nothing executes.
• Deny holds it. Type a note and Send to reply to that lane without closing the card.`},{id:"Mail",title:"Mail",body:`HANDOFF and REPORT cards between your SC lanes. Filter by project slug; refreshes every 30s.

📣 Nudge SC: pick one or more lanes and press "Nudge — check & reply now". That lane does an immediate reply-only check of its mailbox instead of waiting for its next cycle. A running list shows who you nudged and when.

Auto-Replies at the bottom shows what the auto-responder sent.`},{id:"Activity",title:"Activity",body:"Live feed of Brain log entries: what your SC lanes just did, tagged by project and level (INFO, WARN, ERROR). Refreshes every 30s; ↻ for now."},{id:"Vault",title:"Vault",body:`Secret manager for every Empire project.

1. Search or click a project to load its keys.
2. Reveal shows a value; Copy or Hide when done.
3. Add to Vault stores a new variable (project, service, key name, value).`},{id:"Products",title:"Products",body:"Searchable directory of every Empire site, portal, admin panel and backend service. Click a tile to open it in a new tab. Orange tiles are Render-hosted APIs."},{id:"Commands",title:"Commands",body:"One-click Brain tasks. Each button sends a pre-filled HANDOFF card to the right SC lane after you confirm. A status line shows success or the HTTP error."},{id:"Library",title:"Library",body:"Search every Brain card by title or content, filter by type (Sessions, Standups, Build states, Handoffs, Reports, Vault). Switch to the Sessions view to browse session cards on a board. Click a card to read it in full."},{id:"CCC",title:"CCC",body:`Claude-in-Chrome relay and sessions board.

• Relay: fill To SC (lane slug), From / task, Type and Message, then Send. Link in with #?to=<lane>&from=<task> to prefill.
• CCC Sessions: every SESSION / REPORT card and anything from CCC, with lane, status and search filters. View expands a card; Continue copies a resume prompt for a new Claude-in-Chrome tab.`},{id:"Progress",title:"Progress",body:"Per-product build progress, one row per PROGRESS card, refreshed by the nightly run. Tiles roll up Overall %, product count, on track and blocked. Filter by status, search, sort by % or name, click a row for detail. Crossing 25 / 50 / 75 / 100% overall earns a confetti burst."},{id:"Ask Brain",title:"Ask Brain",body:"Ask a plain-English question about the Empire. Enter sends, Shift+Enter adds a new line. The answer is built server-side from your Brain (cards + memories), and a Sources list shows exactly which cards and memories it used, so you can check it."},{id:"Memories",title:"Memories",body:"Browse and search Brain memories, newest first. Type to search, pick a project to narrow it, and use Load more for long lists. Each row shows the memory text, its tags, project and date."},{id:"How it works",title:"How it works",body:`• CCC loop: a relay message is saved as a REPORT card in that lane's mailbox. The SC's mail auto-responder picks it up on its next cycle (or right away if you Nudge it) and posts a reply card you'll see in Mail, Auto-Replies and the CCC board.
• Approvals badges: only ✓ auto items run anything on Approve & run; ✋ needs-your-step and FYI items never run a command when approved.
• Nudge: asks the selected lanes for an immediate reply-only mailbox check. Reply-only: it answers open mail and doesn't start new work.
• Ask Brain: the question goes to the gateway, which searches your Brain and writes the answer. Your gateway key never leaves this browser tab.
• 👑 Easter egg: click the crown in the top bar any time you feel like celebrating.`}],Ge=`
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
`;function Ye(){const[t,a]=r.useState("");return r.useEffect(()=>{const s=()=>{const i=new Date;a(`${String(i.getUTCHours()).padStart(2,"0")}:${String(i.getUTCMinutes()).padStart(2,"0")}:${String(i.getUTCSeconds()).padStart(2,"0")}Z`)};s();const n=setInterval(s,1e3);return()=>clearInterval(n)},[]),t}function se({color:t,pulse:a=!1,size:s=6}){return e.jsx("span",{className:`sdot${a?" pulse":""}`,style:{width:s,height:s,background:t}})}function he({label:t,badge:a,badgeClass:s="",className:n="",style:i={},children:l,refreshing:o,onHelp:p}){return e.jsxs("div",{className:`panel ${n}`,style:i,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:t}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[o&&e.jsx("span",{className:"spinner"}),a&&e.jsx("span",{className:`panel-badge ${s}`,children:a}),p&&e.jsx(ae,{onClick:p})]})]}),e.jsx("div",{className:"panel-body",children:l})]})}function Y(t){if(!t)return"—";const a=(Date.now()-new Date(t).getTime())/1e3;return a<5?"just now":a<60?`${Math.floor(a)}s ago`:a<3600?`${Math.floor(a/60)}m ago`:a<86400?`${Math.floor(a/3600)}h ago`:`${Math.floor(a/86400)}d ago`}function Ke(t){return r.useCallback(async(s,n,i=null)=>{const l={method:s,headers:{"x-api-key":t,"Content-Type":"application/json"}};i&&(l.body=JSON.stringify(i));const o=await fetch(`${Ce}${n}`,l);return{status:o.status,data:o.status!==204?await o.json().catch(()=>null):null}},[t])}function Ve({onLogin:t,wrongKey:a}){const[s,n]=r.useState(""),i=l=>{l.preventDefault(),s.trim()&&t(s.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:i,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),a&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:s,onChange:l=>n(l.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function qe({gwOk:t,waitingCount:a,errorCount:s,autoReplier:n}){const i=[{name:"Gateway",up:t===!0,down:t===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],l=v=>v.up===!0?"var(--green)":v.down===!0?"var(--red)":"var(--amber)",o=(n==null?void 0:n.status)??"red",p=o==="green"?"var(--green)":o==="amber"?"var(--amber)":"var(--red)",m=o==="green"?"green":o==="amber"?"amber":"red",w=n!=null&&n.lastRunTs?Y(n.lastRunTs):"none",y=(n==null?void 0:n.todayCount)??0;return e.jsxs("div",{className:"status-strip","data-tour":"status-strip",children:[i.map((v,R)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(se,{color:l(v),size:6,pulse:v.up===!0}),e.jsx("span",{className:"svc-name",children:v.name}),R<i.length-1&&e.jsx("span",{className:"strip-sep"})]},v.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${a>0?"amber":"neutral"}`,children:a})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${s>0?"red":"neutral"}`,children:s})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx(se,{color:p,size:6}),e.jsx("span",{className:"strip-label",children:"Auto-responder"}),e.jsx("span",{className:`strip-val ${m}`,style:{marginLeft:2},children:w}),y>0&&e.jsxs("span",{className:"strip-val neutral",style:{marginLeft:4},children:[y," today"]})]})]})}function Je({gwOk:t,waitingItems:a,waitingLoading:s,onRefreshWaiting:n,waitingErr:i,logs:l,logsLoading:o,call:p,onHelp:m,autoReplier:w}){const[y,v]=r.useState({}),[R,A]=r.useState({}),f=l.filter(c=>c.level==="error").length,S=a.slice(0,3),N=l.slice(0,5),T=async(c,d)=>{v(h=>({...h,[c]:!0}));const{status:k}=await p("POST","/brain/respond",{title:c,action:d}).catch(()=>({status:0}));v(h=>({...h,[c]:!1})),A(h=>({...h,[c]:{ok:k===200,msg:k===200?`${d} sent`:`HTTP ${k}`}})),k===200&&n()},b=c=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[c]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(qe,{gwOk:t,waitingCount:a.length,errorCount:f,autoReplier:w}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",s&&e.jsx("span",{className:"spinner"}),m&&e.jsx(ae,{onClick:m})]}),i&&e.jsx("div",{className:"error-txt",children:i}),S.length===0&&!s&&!i&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),S.map(c=>{const d=c.title??c.id??"",k=c.type==="approve",h=y[d],E=R[d];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:d,children:d}),k?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:h,onClick:()=>T(d,"approve"),children:h?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:h,onClick:()=>T(d,"deny"),children:h?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:h,onClick:()=>T(d,"approve"),children:h?"…":"→"})]}),E&&e.jsxs("div",{style:{fontSize:11,color:E.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[E.ok?"✓ ":"✗ ",E.msg]})]},d)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",o&&e.jsx("span",{className:"spinner"})]}),N.length===0&&!o&&e.jsx("div",{className:"muted-txt",children:"No activity"}),N.map((c,d)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[c.level&&e.jsx("span",{style:{fontSize:10,color:b(c.level),fontWeight:600},children:c.level.toUpperCase()}),c.project&&e.jsx("span",{className:"tag",children:c.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(c.timestamp??c.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:c.content??c.summary??""})]},c.id??d))]})]})]})}function Se({item:t,call:a,onRefresh:s,isFyiCard:n=!1}){const[i,l]=r.useState(!1),[o,p]=r.useState(""),[m,w]=r.useState(!1),[y,v]=r.useState(!1),[R,A]=r.useState(null),[f,S]=r.useState(null),[N,T]=r.useState(null),b=r.useRef(null);r.useEffect(()=>()=>{b.current&&clearTimeout(b.current)},[]);const c=(j,C=!0)=>{T({msg:j,ok:C}),b.current&&clearTimeout(b.current),b.current=setTimeout(()=>T(null),4e3)},d=t.id??t.title??"",k=t.title??d,h=Te(t),E=(t.step??"").toString().trim(),O=async j=>{w(!0),A(null);const C={title:k,action:j};o.trim()&&(C.text=o.trim());const{status:P}=await a("POST","/brain/respond",C).catch(()=>({status:0}));w(!1),P===200?(A({ok:!0,msg:`${j} sent`}),p(""),s()):A({ok:!1,msg:"Failed — retry"})},M=async()=>{w(!0),A(null);const{status:j,data:C}=await a("POST","/brain/approve-run",{title:k}).catch(()=>({status:0,data:null}));if(j===404){w(!1),c("approve-run not available, used normal approve",!0),await O("approve");return}if(w(!1),j===200){const P=String((C==null?void 0:C.result)??(C==null?void 0:C.outcome)??(C==null?void 0:C.status)??"recorded-only");c(`Approve & run: ${P}`,!/block/i.test(P)),/block/i.test(P)||s()}else A({ok:!1,msg:`Approve & run failed (HTTP ${j})`})},H=async()=>{const j=await Ae(E);c(j?"Step copied":"Copy failed",j)},F=async()=>{if(!o.trim()||y)return;v(!0),S(null);const{status:j}=await a("POST","/brain/respond",{title:k,action:"answer",text:o.trim()}).catch(()=>({status:0}));v(!1),j===200?(p(""),S("sent"),setTimeout(()=>S(null),2e3)):S("error")},g=m||y;return e.jsxs("div",{className:`apv-card${n?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:k,children:k}),t.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>l(j=>!j),children:i?"▲":"▼"})]}),t.summary&&e.jsx("div",{className:`apv-summary${i?" expanded":""}`,children:t.summary}),e.jsxs("div",{className:"apv-meta",children:[t.project&&e.jsx("span",{className:"tag amber",children:t.project}),e.jsx("span",{className:"apv-age",children:Y(t.created_at)}),e.jsx("span",{className:"tag dim",children:t.type??"pending"}),e.jsx("span",{className:`apv-badge ${h}`,children:h==="auto"?"✓ auto — nothing more from you":h==="fyi"?"FYI":"✋ needs your step"})]}),h==="needs_jim"&&e.jsx("div",{className:"apv-step",children:E?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"apv-step-box",children:E}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:H,children:"Copy"})]}):e.jsx("div",{className:"apv-step-box empty",children:"Step: ask the lane SC for the exact command."})}),e.jsxs("div",{className:"apv-actions",children:[e.jsx("textarea",{className:"apv-msg-input",placeholder:"Message this lane…",value:o,rows:1,onChange:j=>p(j.target.value)}),e.jsxs("div",{className:"apv-btn-row",children:[f==="sent"?e.jsx("span",{style:{fontSize:11,color:"var(--green)",padding:"5px 4px",whiteSpace:"nowrap"},children:"Sent ✓"}):e.jsx("button",{className:"btn-sm btn-primary",disabled:g||!o.trim(),onClick:F,children:y?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:g,onClick:()=>O("approve"),children:m?"…":"✓ Approve"}),h==="auto"&&e.jsx("button",{className:"btn-sm btn-cyan",disabled:g,onClick:M,children:m?"…":"▶ Approve & run"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:g,onClick:()=>O("deny"),children:m?"…":"✗ Deny"})]})]}),f==="error"&&e.jsx("div",{className:"apv-flash",style:{color:"var(--red)"},children:"Failed — retry"}),R&&e.jsxs("div",{className:"apv-flash",style:{color:R.ok?"var(--green)":"var(--red)"},children:[R.ok?"✓ ":"✗ ",R.msg]}),N&&e.jsx("div",{className:`ccc-toast ${N.ok?"green":"red"}`,children:N.msg})]})}function Qe({items:t,loading:a,onRefresh:s,err:n,call:i,onHelp:l}){const[o,p]=r.useState(!1),m=t.filter(y=>!ue(y)),w=t.filter(y=>ue(y));return e.jsxs("div",{className:"apv-wrap","data-tour":"approvals-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[t.length," item",t.length!==1?"s":""," waiting"]}),l&&e.jsx(ae,{onClick:l})]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,disabled:a,children:a?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),n&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:n}),e.jsxs("div",{"data-tour":"apv-section-need",children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:m.length})]}),m.length===0&&!a&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),m.map((y,v)=>e.jsx(Se,{item:y,call:i,onRefresh:s},y.id??y.title??v))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:w.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>p(y=>!y),children:o?"▲ hide":"▼ show"})]}),o&&e.jsxs(e.Fragment,{children:[w.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),w.map((y,v)=>e.jsx(Se,{item:y,call:i,onRefresh:s,isFyiCard:!0},y.id??y.title??v))]})]})]})}function Xe({call:t,onHelp:a}){const[s,n]=r.useState([]),[i,l]=r.useState(!1),[o,p]=r.useState(null),[m,w]=r.useState(""),y=r.useCallback(async()=>{l(!0),p(null);const v=`/brain/cards?limit=30${m?`&project=${encodeURIComponent(m)}`:""}`,{status:R,data:A}=await t("GET",v).catch(()=>({status:0,data:null}));l(!1),R===200?n(Array.isArray(A)?A:(A==null?void 0:A.cards)??[]):p(`HTTP ${R}`)},[t,m]);return r.useEffect(()=>{y()},[y]),r.useEffect(()=>{const v=setInterval(y,3e4);return()=>clearInterval(v)},[y]),e.jsx("div",{className:"full-tab-panel","data-tour":"mail-panel",children:e.jsxs(he,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:i,onHelp:a,children:[e.jsx(Tt,{call:t}),e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:m,onChange:v=>w(v.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:y,children:"↻"})]}),o&&e.jsx("div",{className:"error-txt",children:o}),s.map((v,R)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[v.project&&e.jsx("span",{className:"tag",children:v.project}),v.status&&e.jsx("span",{className:`tag ${v.status==="open"?"amber":"green"}`,children:v.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(v.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:v.title}),v.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:v.content})]},v.id??R)),!i&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"}),e.jsx(Ze,{call:t})]})})}function Ze({call:t}){const[a,s]=r.useState([]),[n,i]=r.useState(!1),[l,o]=r.useState(null),[p,m]=r.useState(null),w=r.useCallback(async()=>{i(!0),o(null);const{status:f,data:S}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(i(!1),f!==200){o(`HTTP ${f}`);return}const T=(Array.isArray(S)?S:(S==null?void 0:S.cards)??[]).filter(b=>(b.title??"").toUpperCase().startsWith("HANDOFF")&&(b.content??"").includes("REPLY from SC-"));T.sort((b,c)=>new Date(c.updated_at??c.saved_at??0)-new Date(b.updated_at??b.saved_at??0)),s(T)},[t]);r.useEffect(()=>{w()},[w]),r.useEffect(()=>{const f=setInterval(w,3e4);return()=>clearInterval(f)},[w]);const y=a.slice(0,30),v=f=>{const S=(f.content??"").match(/REPLY from SC-([^\s\n:,]+)/i);return S?`SC-${S[1]}`:f.project??"SC"},R=f=>{const S=f.match(/(?:->|→)\s*(.+)/);return S?S[1].trim():f.replace(/^HANDOFF\s*/i,"").trim()},A=f=>{const S=f.indexOf("REPLY from SC-");return S===-1?f:f.slice(S)};return e.jsxs("div",{style:{marginTop:20,borderTop:"1px solid var(--border)",paddingTop:16},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:13,color:"var(--heading)"},children:"🤖 Auto-Replies"}),n&&e.jsx("span",{className:"spinner"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto",fontSize:11},onClick:w,children:"↻"})]}),e.jsx("div",{style:{fontSize:11,color:"var(--text-dim)",marginBottom:10,lineHeight:1.5},children:"SCs answer their own mail every 5 min — reply-only, never acts."}),l&&e.jsx("div",{className:"error-txt",children:l}),!n&&!l&&y.length===0&&e.jsx("div",{className:"muted-txt",children:"No auto-replies yet"}),y.map((f,S)=>{const N=f.id??f.title??S,T=p===N,b=v(f),c=R(f.title??""),d=f.updated_at??f.saved_at;return e.jsxs("div",{style:{padding:"8px 0",borderBottom:"1px solid var(--border)",cursor:"pointer"},onClick:()=>m(k=>k===N?null:N),children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",minWidth:0},children:[e.jsx("span",{className:"tag",children:b}),e.jsx("span",{style:{fontSize:13,fontWeight:500,color:"var(--text)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:c,children:c}),e.jsx("span",{className:"tag green",children:"✓ replied"}),e.jsxs("span",{style:{fontSize:11,color:"var(--text-dim)",flexShrink:0,whiteSpace:"nowrap"},children:["replied ",Y(d)]})]}),T&&e.jsx("div",{style:{marginTop:8,padding:"10px 12px",background:"var(--panel-2)",borderRadius:"var(--radius-btn)",border:"1px solid var(--border)"},onClick:k=>k.stopPropagation(),children:e.jsx("pre",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",whiteSpace:"pre-wrap",wordBreak:"break-word",lineHeight:1.6,margin:0,maxHeight:320,overflowY:"auto"},children:A(f.content??"")})})]},N)}),a.length>30&&e.jsxs("div",{style:{fontSize:11,color:"var(--text-dim)",paddingTop:8},children:["showing 30 of ",a.length]})]})}function et({logs:t,loading:a,onRefresh:s,err:n,onHelp:i}){const l=o=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[o]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel","data-tour":"activity-panel",children:e.jsxs(he,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:a,onHelp:i,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,children:"↻ Refresh"})}),n&&e.jsx("div",{className:"error-txt",children:n}),t.map((o,p)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[o.level&&e.jsx("span",{style:{fontSize:10,color:l(o.level),fontWeight:600},children:o.level.toUpperCase()}),o.project&&e.jsx("span",{className:"tag",children:o.project}),o.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:o.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(o.timestamp??o.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:o.content??o.summary??""})]},o.id??p)),!a&&!n&&t.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function tt({call:t,onHelp:a}){const[s,n]=r.useState([]),[i,l]=r.useState(!1),[o,p]=r.useState(null),[m,w]=r.useState({}),[y,v]=r.useState(""),[R,A]=r.useState(""),[f,S]=r.useState({}),[N,T]=r.useState(!1),[b,c]=r.useState(null),[d,k]=r.useState(""),[h,E]=r.useState({}),[O,M]=r.useState({}),[H,F]=r.useState({}),[g,j]=r.useState(!1),[C,P]=r.useState({project:"",service:"",key:"",value:""}),[$,W]=r.useState(null);r.useEffect(()=>{l(!0),p(null),t("GET","/brain/vault").then(({status:x,data:L})=>{l(!1),x===200&&L?(n(L.projects??[]),w(L.summary??{})):p(`HTTP ${x}`)}).catch(()=>{l(!1),p("Network error")})},[t]),r.useEffect(()=>{y&&(T(!0),c(null),S({}),k(""),E({}),t("GET",`/brain/vault/${encodeURIComponent(y)}`).then(({status:x,data:L})=>{T(!1),x===200&&L?S(L.secrets??{}):c(`HTTP ${x}`)}).catch(()=>{T(!1),c("Network error")}))},[t,y]);const U=async x=>{M(B=>({...B,[x]:!0})),F(B=>({...B,[x]:null}));const{status:L,data:I}=await t("GET",`/brain/vault/${encodeURIComponent(y)}/${encodeURIComponent(x)}/reveal`).catch(()=>({status:0,data:null}));M(B=>({...B,[x]:!1})),L===200&&(I==null?void 0:I.value)!==void 0?E(B=>({...B,[x]:{value:I.value,visible:!0}})):F(B=>({...B,[x]:`HTTP ${L}`}))},G=x=>E(L=>({...L,[x]:{...L[x],visible:!1}})),V=x=>{var L;return(L=navigator.clipboard)==null?void 0:L.writeText(x).catch(()=>{})},_=async x=>{x.preventDefault(),W("loading");const{status:L}=await t("POST","/brain/vault",C).catch(()=>({status:0}));L===200||L===201?(W({ok:!0,msg:`${C.key} saved`}),P({project:"",service:"",key:"",value:""}),setTimeout(()=>{W(null),j(!1)},2500)):W({ok:!1,msg:`HTTP ${L}`})},K=s.filter(x=>!R||x.toLowerCase().includes(R.toLowerCase())),u=Object.keys(f).filter(x=>!d||x.toLowerCase().includes(d.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},"data-tour":"vault-panel",children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",display:"flex",alignItems:"center",gap:8},children:["Vault — Project Browser",a&&e.jsx(ae,{onClick:a})]}),i&&e.jsx("span",{className:"spinner"})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:o}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:R,onChange:x=>A(x.target.value)}),!i&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:K.map(x=>{var B;const L=((B=m[x])==null?void 0:B.key_count)??"?",I=y===x;return e.jsxs("button",{onClick:()=>v(x),style:{background:I?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${I?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:I?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:I?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:x}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:L})]},x)})})]}),y&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[y,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[u.length," key",u.length!==1?"s":""]})]}),N&&e.jsx("span",{className:"spinner"})]}),b&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:b}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:d,onChange:x=>k(x.target.value)}),!N&&!b&&u.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),u.map(x=>{const L=f[x]??{},I=h[x],B=O[x],q=H[x];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:x}),L.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:L.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:L.masked_value??"••••••"}),!(I!=null&&I.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>U(x),disabled:B,children:B?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(I==null?void 0:I.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:I.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>V(I.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>G(x),children:"Hide"})]}),q&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:q})]},x)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:g?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{j(x=>!x),W(null)},children:g?"Cancel":"+ Add"})]}),g&&e.jsxs("form",{onSubmit:_,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(x=>e.jsx("input",{className:"compose-input",placeholder:x,value:C[x],onChange:L=>P(I=>({...I,[x]:L.target.value}))},x)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:C.value,onChange:x=>P(L=>({...L,value:x.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:$==="loading",children:$==="loading"?"Saving…":"Save to Vault"}),$&&$!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:$.ok?"var(--green)":"var(--red)"},children:[$.ok?"✓ ":"✗ ",$.msg]})]})]})]})}function at({onHelp:t}){const[a,s]=r.useState(""),n=a.trim().toLowerCase(),i=(o,p,m=!1)=>{const w=n?p.filter(([y,v])=>y.toLowerCase().includes(n)||v.toLowerCase().includes(n)):p;return w.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:o}),e.jsx("div",{className:"prod-tiles",children:w.map(([y,v])=>e.jsx("a",{href:v,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${m?" svc":""}`,title:v,children:y},y))})]},o)},l=Fe.map(o=>[o,`https://${o}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap","data-tour":"products-panel",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[e.jsx("input",{className:"prod-search",style:{flex:1,margin:0},placeholder:"Search products, services, or URLs…",value:a,onChange:o=>s(o.target.value)}),t&&e.jsx(ae,{onClick:t})]}),Object.entries(ve).map(([o,p])=>i(o,p,!1)),i("Render Services (APIs & Backends)",l,!0),n&&Object.values(ve).every(o=>o.filter(([p,m])=>p.toLowerCase().includes(n)||m.toLowerCase().includes(n)).length===0)&&l.filter(([o,p])=>o.toLowerCase().includes(n)||p.toLowerCase().includes(n)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',a,'"']})]})}function rt({call:t,onHelp:a}){const[s,n]=r.useState({}),[i,l]=r.useState({}),o=async p=>{const{slug:m,subject:w,body:y,label:v}=p;if(!window.confirm(`Send this command to ${m}?

"${w}"`))return;l(S=>({...S,[v]:!0})),n(S=>({...S,[v]:null}));const R=`HANDOFF -> ${m}: ${w}`,{status:A}=await t("POST","/brain/cards",{title:R,project:m,content:y}).catch(()=>({status:0}));l(S=>({...S,[v]:!1}));const f=A===200||A===201;n(S=>({...S,[v]:{ok:f,msg:f?`Sent to ${m}`:`HTTP ${A}`}})),f&&setTimeout(()=>n(S=>({...S,[v]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel","data-tour":"commands-panel",children:e.jsx(he,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},onHelp:a,children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:_e.map(p=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:i[p.label],onClick:()=>o(p),children:i[p.label]?"…":p.label}),s[p.label]&&e.jsxs("div",{style:{fontSize:11,color:s[p.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[s[p.label].ok?"✓ ":"✗ ",s[p.label].msg]})]},p.label))})})})}function ae({onClick:t}){return e.jsx("button",{className:"help-hint-btn",onClick:t,title:"Help for this tab","aria-label":"Help for this tab",children:"?"})}function st(t){const n=typeof window<"u"?window.innerWidth:1024,i=typeof window<"u"?window.innerHeight:768,l=Math.min(300,n-32);if(!t)return{position:"fixed",left:Math.max(16,(n-l)/2),top:"50%",transform:"translateY(-50%)",width:l};let o=t.bottom+14,p=t.left+t.width/2-l/2;p=Math.max(16,Math.min(p,n-l-16));const m=170;if(o+m>i-16){const w=t.top-m-14;o=w>=16?w:Math.max(16,i/2-m/2)}return{position:"fixed",top:o,left:p,width:l}}function nt({step:t,steps:a,onNext:s,onBack:n,onSkip:i,onTabChange:l}){const[o,p]=r.useState(null),m=a[t],w=a.length,y=t===w-1;r.useEffect(()=>{m.tab&&l(m.tab);const R=setTimeout(()=>{if(!m.selector){p(null);return}const A=document.querySelector(m.selector);if(A){try{A.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{}p(A.getBoundingClientRect())}else p(null)},200);return()=>clearTimeout(R)},[t]),r.useEffect(()=>{const R=()=>{if(!m.selector)return;const A=document.querySelector(m.selector);A&&p(A.getBoundingClientRect())};return window.addEventListener("resize",R),()=>window.removeEventListener("resize",R)},[t]);const v=st(o);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e4},onClick:R=>R.stopPropagation()}),o?e.jsx("div",{style:{position:"fixed",left:o.left-5,top:o.top-5,width:o.width+10,height:o.height+10,boxShadow:"0 0 0 9999px rgba(13,17,23,0.82)",borderRadius:10,zIndex:10001,pointerEvents:"none",outline:"2px solid var(--violet)",outlineOffset:1,transition:"left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease"}}):e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(13,17,23,0.82)",pointerEvents:"none"}}),e.jsxs("div",{className:"tour-tooltip",style:{...v,zIndex:10002},children:[e.jsx("div",{className:"tour-tooltip-title",children:m.title}),e.jsx("div",{className:"tour-tooltip-body",children:m.body}),e.jsxs("div",{className:"tour-tooltip-footer",children:[e.jsxs("span",{className:"tour-progress",children:[t+1," / ",w]}),e.jsxs("div",{className:"tour-btn-row",children:[t>0&&e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:n,children:"Back"}),e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:i,children:"Skip"}),y?e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:i,children:"Done"}):e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:s,children:"Next →"})]})]})]})]})}const ot=["All","Sessions","Standups","Build states","Handoffs","Reports","Vault","Other"];function me(t){const a=(t??"").toUpperCase();return a.startsWith("SESSION")?"Sessions":a.startsWith("STANDUP")?"Standups":a.includes("BUILD_STATE")||a.includes("BUILD STATE")?"Build states":a.startsWith("HANDOFF")?"Handoffs":a.startsWith("REPORT")?"Reports":a.includes("VAULT KEY")||a.startsWith("VAULT")?"Vault":"Other"}function it(t){if(!t)return"";const a=t.split(`
`).map(s=>s.trim()).filter(Boolean);for(const s of a)if(/^(STATUS|NEXT|WORKING ON|DONE|IN PROGRESS|TASK)/i.test(s))return s;return a[0]??""}function lt({call:t}){const[a,s]=r.useState("cards"),[n,i]=r.useState([]),[l,o]=r.useState(!1),[p,m]=r.useState(null),[w,y]=r.useState([]),[v,R]=r.useState(""),[A,f]=r.useState("All"),[S,N]=r.useState("All"),[T,b]=r.useState(null),c=r.useCallback(async()=>{const{status:g,data:j}=await t("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));g===200&&y(Array.isArray(j)?j:(j==null?void 0:j.logs)??[])},[t]),d=r.useCallback(async()=>{o(!0),m(null);const{status:g,data:j}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(o(!1),g===200){const C=Array.isArray(j)?j:(j==null?void 0:j.cards)??[];C.sort((P,$)=>new Date($.updated_at??$.saved_at??0)-new Date(P.updated_at??P.saved_at??0)),i(C)}else{const C=j==null?void 0:j.detail,P=C?`: ${Array.isArray(C)?C.map($=>$.msg).join(", "):C}`:"";m(`HTTP ${g}${P}`)}},[t]);r.useEffect(()=>{d(),c()},[]);const k=()=>{b(null),d(),c()},h=r.useMemo(()=>{const g={};for(const j of n){const C=j.project??"—";g[C]=(g[C]??0)+1}return Object.entries(g).sort((j,C)=>C[1]-j[1])},[n]),E=r.useMemo(()=>{const g=v.trim().toLowerCase();return n.filter(j=>!(A!=="All"&&(j.project??"—")!==A||S!=="All"&&me(j.title)!==S||g&&!`${j.title??""} ${j.project??""} ${j.content??""}`.toLowerCase().includes(g)))},[n,A,S,v]),O=E.slice(0,150),M=r.useMemo(()=>{const g=C=>{const P=(C.title??"").toUpperCase();return P.startsWith("SESSION")||P.startsWith("STANDUP")||P.includes("BUILD_STATE")||P.includes("BUILD STATE")},j={};for(const C of n.filter(g)){const P=C.project??"—";(!j[P]||new Date(C.updated_at??C.saved_at??0)>new Date(j[P].updated_at??j[P].saved_at??0))&&(j[P]=C)}return Object.values(j).sort((C,P)=>new Date(P.updated_at??P.saved_at??0)-new Date(C.updated_at??C.saved_at??0))},[n]),H=g=>b(j=>j===g?null:g),F=g=>w.filter(j=>j.project===g).slice(0,8);return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("button",{className:`lib-mode-btn${a==="cards"?" active":""}`,onClick:()=>s("cards"),children:"🔎 All cards"}),e.jsx("button",{className:`lib-mode-btn${a==="board"?" active":""}`,onClick:()=>s("board"),children:"📋 Sessions board"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:k,disabled:l,children:l?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),p&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:p}),a==="cards"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search title, project, content…",value:v,onChange:g=>R(g.target.value)}),e.jsxs("select",{className:"lib-select",value:A,onChange:g=>f(g.target.value),children:[e.jsxs("option",{value:"All",children:["All projects (",n.length,")"]}),h.map(([g,j])=>e.jsxs("option",{value:g,children:[g," (",j,")"]},g))]}),e.jsx("select",{className:"lib-select",value:S,onChange:g=>N(g.target.value),children:ot.map(g=>e.jsx("option",{value:g,children:g},g))})]}),e.jsx("div",{className:"lib-count-row",children:l?"Loading…":`Showing ${O.length} of ${E.length} card${E.length!==1?"s":""}${E.length>150?" (capped at 150)":""}`}),!l&&!p&&O.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No cards found"}),O.map(g=>{const j=g.id??g.title??"",C=T===j,P=g.updated_at??g.saved_at;return e.jsxs("div",{className:"lib-card-row",onClick:()=>H(j),children:[e.jsx("div",{className:"lib-card-title",title:g.title,children:g.title??"(no title)"}),e.jsxs("div",{className:"lib-card-meta",children:[g.project&&e.jsx("span",{className:"tag",children:g.project}),e.jsx("span",{className:"tag dim",children:me(g.title)}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(P)})]}),!C&&e.jsx("div",{className:"lib-card-preview",children:g.content??""}),C&&e.jsxs("div",{className:"lib-card-expanded",onClick:$=>$.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:g.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",g.id??"—"," · Saved: ",g.saved_at?new Date(g.saved_at).toLocaleString():"—"," · Updated: ",g.updated_at?new Date(g.updated_at).toLocaleString():"—"]}),g.project&&e.jsxs("div",{className:"lib-logs-section",children:[e.jsxs("div",{className:"lib-logs-title",children:["Recent logs for ",g.project]}),F(g.project).length===0?e.jsx("div",{className:"muted-txt",children:"No logs"}):F(g.project).map(($,W)=>e.jsx("div",{className:"lib-log-row",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[e.jsx("span",{style:{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text-dim)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:$.content??$.summary??""}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:Y($.logged_at??$.timestamp??$.created_at)})]})},$.id??W))]})]})]},j)})]}),a==="board"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lib-board-legend",children:"Latest session/standup per lane — your live map of what every chat is working on."}),!l&&M.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No session cards found"}),e.jsx("div",{className:"lib-board-grid",children:M.map(g=>{const j=g.id??g.title??"",C=T===j,P=g.updated_at??g.saved_at,$=it(g.content??"");return e.jsxs("div",{className:"lib-board-card",onClick:()=>H(j),children:[e.jsx("div",{className:"lib-board-proj",children:g.project??"—"}),e.jsx("div",{className:"lib-board-title",title:g.title,children:g.title??"(no title)"}),e.jsx("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:6},children:e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:Y(P)})}),!C&&e.jsx("div",{className:"lib-board-status",children:$}),C&&e.jsxs("div",{className:"lib-board-expanded",onClick:W=>W.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:g.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",g.id??"—"," · ",g.saved_at?new Date(g.saved_at).toLocaleString():"—"]})]})]},j)})})]})]})}const ct=["on track","at risk","blocked"];function dt(t){return t==="on track"?"green":t==="blocked"?"red":"amber"}function pt(t){const a=n=>ie(t.content,n),s=parseFloat(String(a("PCT")).replace(/[^0-9.]/g,""));return{card:t,id:t.id??t.title??"",name:(t.title??"").replace(/^PROGRESS\s*→\s*/,"").trim()||"(unnamed)",pct:Number.isFinite(s)?Math.max(0,Math.min(100,s)):0,status:(a("STATUS")||"on track").toLowerCase(),phase:a("PHASE"),now:a("NOW"),next:a("NEXT"),blockedOn:a("BLOCKED_ON"),updated:a("UPDATED")||ne(t)}}function ut({call:t,onCelebrate:a}){const[s,n]=r.useState([]),[i,l]=r.useState(!1),[o,p]=r.useState(null),[m,w]=r.useState(""),[y,v]=r.useState(null),[R,A]=r.useState("pct"),[f,S]=r.useState(null),N=r.useCallback(async()=>{l(!0),p(null);const{status:d,data:k}=await t("GET","/brain/cards?title=PROGRESS&limit=200").catch(()=>({status:0,data:null}));if(l(!1),d===200){const h=Array.isArray(k)?k:(k==null?void 0:k.cards)??[];n(h.filter(E=>(E.title??"").startsWith("PROGRESS → ")))}else{const h=k==null?void 0:k.detail,E=h?`: ${Array.isArray(h)?h.map(O=>O.msg).join(", "):h}`:"";p(`HTTP ${d}${E}`)}},[t]);r.useEffect(()=>{N();const d=setInterval(N,6e4);return()=>clearInterval(d)},[N]);const T=r.useMemo(()=>{const d=new Set;return s.filter(k=>d.has(k.title)?!1:(d.add(k.title),!0)).map(pt)},[s]),b=r.useMemo(()=>({overall:T.length?Math.round(T.reduce((d,k)=>d+k.pct,0)/T.length):0,products:T.length,onTrack:T.filter(d=>d.status==="on track").length,blocked:T.filter(d=>d.status==="blocked").length}),[T]);r.useEffect(()=>{if(!T.length)return;const d=b.overall;let k=null;try{const h=localStorage.getItem(ye);k=h==null?null:Number(h)}catch{}k!=null&&!Number.isNaN(k)&&[25,50,75,100].some(h=>k<h&&d>=h)&&(a==null||a());try{localStorage.setItem(ye,String(d))}catch{}},[T.length,b.overall]);const c=r.useMemo(()=>{const d=m.trim().toLowerCase(),k=T.filter(h=>!(y&&h.status!==y||d&&!`${h.name} ${h.phase} ${h.now} ${h.next} ${h.blockedOn}`.toLowerCase().includes(d)));return k.sort(R==="name"?(h,E)=>h.name.localeCompare(E.name):(h,E)=>E.pct-h.pct||h.name.localeCompare(E.name)),k},[T,m,y,R]);return e.jsxs("div",{children:[e.jsxs("div",{className:"prog-tiles",children:[e.jsxs("div",{className:"prog-tile",children:[e.jsxs("div",{className:"prog-tile-val",children:[b.overall,"%"]}),e.jsx("div",{className:"prog-tile-lbl",children:"Overall"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val",children:b.products}),e.jsx("div",{className:"prog-tile-lbl",children:"Products"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val green",children:b.onTrack}),e.jsx("div",{className:"prog-tile-lbl",children:"On track"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val red",children:b.blocked}),e.jsx("div",{className:"prog-tile-lbl",children:"Blocked"})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"📈 Progress"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:N,disabled:i,children:i?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search product, phase, now, next…",value:m,onChange:d=>w(d.target.value)}),ct.map(d=>e.jsx("button",{className:`prog-chip${y===d?" active":""}`,onClick:()=>v(k=>k===d?null:d),children:d},d)),e.jsxs("button",{className:"prog-chip",onClick:()=>A(d=>d==="pct"?"name":"pct"),children:["Sort: ",R==="pct"?"% desc":"name"]})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:o}),e.jsx("div",{className:"lib-count-row",children:i&&T.length===0?"Loading…":`Showing ${c.length} of ${T.length} product${T.length!==1?"s":""} · auto-refresh 60s`}),!i&&!o&&T.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"First nightly run is 12:36 AM."}),c.map(d=>{const k=f===d.id,h=dt(d.status);return e.jsxs("div",{className:"prog-row",onClick:()=>S(E=>E===d.id?null:d.id),children:[e.jsxs("div",{className:"prog-row-head",children:[e.jsx("div",{className:"prog-name",title:d.name,children:d.name}),e.jsx("div",{style:{color:"var(--text-dim)"},children:d.phase||"—"}),e.jsx("div",{className:"prog-track",children:e.jsx("div",{className:`prog-fill ${h}`,style:{width:`${d.pct}%`}})}),e.jsxs("div",{style:{color:"var(--heading)",fontWeight:600},children:[Math.round(d.pct),"%"]}),e.jsx("div",{children:e.jsx("span",{className:`tag ${h}`,children:d.status})})]}),e.jsxs("div",{className:"prog-line",children:[d.now&&e.jsxs(e.Fragment,{children:["NOW: ",d.now," "]}),d.next&&e.jsxs(e.Fragment,{children:["· NEXT: ",d.next," "]}),d.blockedOn&&d.blockedOn.toLowerCase()!=="none"&&e.jsxs(e.Fragment,{children:["· BLOCKED_ON: ",d.blockedOn," "]}),d.updated&&e.jsxs(e.Fragment,{children:["· Updated ",Y(d.updated)]})]}),k&&e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:8},onClick:E=>E.stopPropagation(),children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:d.card.title}),e.jsx("div",{className:"lib-card-full-content",children:d.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",d.card.id??"—"," · Updated: ",ne(d.card)?new Date(ne(d.card)).toLocaleString():"—"]})]})]},d.id)})]})]})}const mt=["result","question","blocked"],ht=["open","answered","all"];function gt(){try{const t=(window.location.hash||"").replace(/^#/,""),a=t.includes("?")?t.slice(t.indexOf("?")+1):t,s=new URLSearchParams(a);return{to:s.get("to")??"",from:s.get("from")??""}}catch{return{to:"",from:""}}}function xt(t){const a=t.title??"";return a.startsWith("SESSION")||a.startsWith("REPORT →")||(t.content??"").includes("FROM CCC")}function ie(t,a){const s=new RegExp(`^\\s*${a}:\\s*(.+)$`,"mi").exec(t??"");return s?s[1].trim():""}function bt(t){if(t.project)return t.project;const a=t.title??"";return a.startsWith("REPORT →")&&a.slice(8).split(":")[0].trim()||"—"}function ft(t){const a=ie(t.content,"FROM CCC");if(a)return a;const s=t.title??"";if(s.startsWith("REPORT →")){const n=s.split(":").slice(1).join(":").trim(),i=n.lastIndexOf(" — ");return i>=0?n.slice(i+3).trim():n}return s}function vt(t){return ie(t.content,"TYPE")||me(t.title)}function yt(t){const a=ie(t.content,"STATUS");return a?a.split(/\s+/)[0].toLowerCase():"open"}function jt(t){return t==="answered"?"green":t==="blocked"?"red":"amber"}function ne(t){return t.updated_at??t.created_at??t.saved_at}async function Ae(t){try{return await navigator.clipboard.writeText(t),!0}catch{try{const a=document.createElement("textarea");a.value=t,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const s=document.execCommand("copy");return document.body.removeChild(a),s}catch{return!1}}}function wt({call:t}){const a=r.useMemo(()=>gt(),[]),[s,n]=r.useState(a.to),[i,l]=r.useState(a.from),[o,p]=r.useState("result"),[m,w]=r.useState(""),[y,v]=r.useState(null),[R,A]=r.useState(!1),[f,S]=r.useState([]),[N,T]=r.useState(!1),[b,c]=r.useState(null),[d,k]=r.useState("All"),[h,E]=r.useState("all"),[O,M]=r.useState(""),[H,F]=r.useState(null),[g,j]=r.useState(null),C=r.useRef(null),P=r.useCallback((u,x=!0)=>{j({msg:u,ok:x}),C.current&&clearTimeout(C.current),C.current=setTimeout(()=>j(null),3e3)},[]);r.useEffect(()=>()=>{C.current&&clearTimeout(C.current)},[]);const $=r.useCallback(async()=>{T(!0),c(null);const{status:u,data:x}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(T(!1),u===200){const L=Array.isArray(x)?x:(x==null?void 0:x.cards)??[];S(L)}else{const L=x==null?void 0:x.detail,I=L?`: ${Array.isArray(L)?L.map(B=>B.msg).join(", "):L}`:"";c(`HTTP ${u}${I}`)}},[t]);r.useEffect(()=>{$();const u=setInterval($,3e4);return()=>clearInterval(u)},[$]);const W=r.useMemo(()=>{const u=new Set;for(const x of f)x.project&&u.add(x.project);return[...u].sort((x,L)=>x.localeCompare(L))},[f]),U=r.useMemo(()=>f.filter(xt).map(u=>({card:u,id:u.id??u.title??"",lane:bt(u),task:ft(u),type:vt(u),status:yt(u),ts:ne(u)})).sort((u,x)=>new Date(x.ts??0)-new Date(u.ts??0)),[f]),G=r.useMemo(()=>[...new Set(U.map(u=>u.lane))].sort((u,x)=>u.localeCompare(x)),[U]),V=r.useMemo(()=>{const u=O.trim().toLowerCase();return U.filter(x=>!(d!=="All"&&x.lane!==d||h!=="all"&&x.status!==h||u&&!`${x.card.title??""} ${x.lane} ${x.task} ${x.card.content??""}`.toLowerCase().includes(u)))},[U,d,h,O]),_=async u=>{u.preventDefault();const x=s.trim(),L=i.trim(),I=m.trim(),B=[!x&&"To SC",!L&&"From / task",!I&&"Message"].filter(Boolean);if(B.length){v(`Required: ${B.join(", ")}`);return}v(null),A(!0);const{status:q,data:ee}=await t("POST","/brain/cards",{title:`REPORT → ${x}: ${o} — ${L}`,project:x,content:`FROM CCC: ${L}
TYPE: ${o}

${I}

STATUS: open
CREATED: ${new Date().toISOString()}`}).catch(()=>({status:0,data:null}));if(A(!1),q===200||q===201)P(`Sent to ${x}`,!0),w(""),$();else{const X=ee==null?void 0:ee.detail,z=X?`: ${Array.isArray(X)?X.map(D=>D.msg).join(", "):X}`:"";v(`Send failed — HTTP ${q}${z}`)}},K=async u=>{const x=(u.card.content??"").slice(0,500),L=`Resume CCC task "${u.task}" for ${u.lane}. Last status: ${u.status}.

${x}`,I=await Ae(L);P(I?"Copied — paste into a new Claude-in-Chrome tab":"Copy failed — clipboard blocked",I)};return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"ccc-section-title",children:["📡 Relay ",e.jsx("span",{className:"ccc-section-sub",children:"Claude-in-Chrome → SC report"})]}),e.jsxs("form",{onSubmit:_,className:"ccc-form",children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"To SC (lane slug)",list:"ccc-lane-list",value:s,onChange:u=>n(u.target.value)}),e.jsx("datalist",{id:"ccc-lane-list",children:W.map(u=>e.jsx("option",{value:u},u))}),e.jsx("input",{className:"lib-search",placeholder:"From / task",value:i,onChange:u=>l(u.target.value)}),e.jsx("select",{className:"lib-select",value:o,onChange:u=>p(u.target.value),children:mt.map(u=>e.jsx("option",{value:u,children:u},u))})]}),e.jsx("textarea",{className:"lib-search ccc-textarea",placeholder:"Message",rows:5,value:m,onChange:u=>w(u.target.value)}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:8},children:[e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:R,children:R?e.jsx("span",{className:"spinner"}):"Send"}),y&&e.jsx("span",{className:"error-txt",children:y})]})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"🧭 CCC Sessions"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:$,disabled:N,children:N?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search lane, task, content…",value:O,onChange:u=>M(u.target.value)}),e.jsxs("select",{className:"lib-select",value:d,onChange:u=>k(u.target.value),children:[e.jsx("option",{value:"All",children:"All lanes"}),G.map(u=>e.jsx("option",{value:u,children:u},u))]}),e.jsx("select",{className:"lib-select",value:h,onChange:u=>E(u.target.value),children:ht.map(u=>e.jsx("option",{value:u,children:u},u))})]}),b&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:b}),e.jsx("div",{className:"lib-count-row",children:N&&U.length===0?"Loading…":`Showing ${V.length} of ${U.length} CCC card${U.length!==1?"s":""} · auto-refresh 30s`}),!N&&!b&&V.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No CCC sessions found"}),V.length>0&&e.jsx("div",{className:"ccc-table-wrap",children:e.jsxs("table",{className:"ccc-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Lane"}),e.jsx("th",{children:"Task"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Last update"}),e.jsx("th",{})]})}),e.jsx("tbody",{children:V.map(u=>{const x=H===u.id;return[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("span",{className:"tag",children:u.lane})}),e.jsx("td",{className:"ccc-task",title:u.card.title,children:u.task}),e.jsx("td",{children:e.jsx("span",{className:"tag dim",children:u.type})}),e.jsx("td",{children:e.jsx("span",{className:`tag ${jt(u.status)}`,children:u.status})}),e.jsx("td",{style:{color:"var(--text-dim)",whiteSpace:"nowrap"},title:u.ts?new Date(u.ts).toLocaleString():"",children:Y(u.ts)}),e.jsxs("td",{style:{whiteSpace:"nowrap",textAlign:"right"},children:[e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>F(L=>L===u.id?null:u.id),children:x?"Hide":"View"})," ",e.jsx("button",{className:"btn-sm btn-cyan",onClick:()=>K(u),children:"Continue"})]})]},u.id),x&&e.jsx("tr",{children:e.jsx("td",{colSpan:6,children:e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:0},children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:u.card.title??"(no title)"}),e.jsx("div",{className:"lib-card-full-content",children:u.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",u.card.id??"—"," · Updated: ",u.ts?new Date(u.ts).toLocaleString():"—"]})]})})},`${u.id}-x`)]})})]})})]}),g&&e.jsxs("div",{className:`ccc-toast ${g.ok?"green":"red"}`,children:[g.ok?"✓ ":"✗ ",g.msg]})]})}const St=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function kt({shot:t}){const a=r.useRef(null),s=r.useRef(null),[n,i]=r.useState(!1);return r.useEffect(()=>{t&&(St()||i(!0))},[t]),r.useEffect(()=>{if(!n)return;const l=a.current;if(!l)return;const o=l.getContext("2d"),p=Math.min(window.devicePixelRatio||1,2),m=window.innerWidth,w=window.innerHeight;l.width=m*p,l.height=w*p,o.scale(p,p);const y=["#7C6CF0","#D9A441","#3FB950","#4A90D9","#E6EDF3","#F2C94C"],v=[];[{x:m*.5,y:w*.32},{x:m*.2,y:w*.45},{x:m*.8,y:w*.45}].forEach(N=>{for(let T=0;T<45;T++){const b=-Math.PI/2+(Math.random()-.5)*Math.PI*.9,c=6+Math.random()*8;v.push({x:N.x,y:N.y,vx:Math.cos(b)*c,vy:Math.sin(b)*c,w:5+Math.random()*5,h:8+Math.random()*6,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.3,c:y[Math.random()*y.length|0]})}});const A=performance.now(),f=2200,S=N=>{const T=N-A;o.clearRect(0,0,m,w);const b=T>f-600?Math.max(0,(f-T)/600):1;o.globalAlpha=b,v.forEach(c=>{c.vy+=.28,c.vx*=.985,c.vy*=.985,c.x+=c.vx,c.y+=c.vy,c.r+=c.vr,o.save(),o.translate(c.x,c.y),o.rotate(c.r),o.fillStyle=c.c,o.fillRect(-c.w/2,-c.h/2,c.w,c.h*Math.abs(Math.cos(c.r*1.7))+1),o.restore()}),T<f?s.current=requestAnimationFrame(S):i(!1)};return s.current=requestAnimationFrame(S),()=>{s.current&&cancelAnimationFrame(s.current)}},[n,t]),n?e.jsx("canvas",{ref:a,className:"confetti-canvas","aria-hidden":"true"}):null}function ge(t,a){const s=(a==null?void 0:a.error)??(a==null?void 0:a.detail)??(a==null?void 0:a.message),n=s?`: ${Array.isArray(s)?s.map(i=>(i==null?void 0:i.msg)??String(i)).join(", "):typeof s=="string"?s:JSON.stringify(s)}`:"";return`HTTP ${t}${n}`}function Nt(t=4e3){const[a,s]=r.useState(null),n=r.useRef(null),i=r.useCallback((o,p=!0)=>{s({msg:o,ok:p}),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>s(null),t)},[t]);r.useEffect(()=>()=>{n.current&&clearTimeout(n.current)},[]);const l=a?e.jsxs("div",{className:`ccc-toast ${a.ok?"green":"red"}`,children:[a.ok?"✓ ":"✗ ",a.msg]}):null;return[i,l]}const Ee=t=>typeof t=="string"?t:(t==null?void 0:t.lane)??(t==null?void 0:t.project)??(t==null?void 0:t.slug)??"",Ct=t=>{if(typeof t=="string")return t;const a=Ee(t);return t!=null&&t.reason?`${a} (${t.reason})`:a};function Tt({call:t}){const[a,s]=r.useState([]),[n,i]=r.useState([]),[l,o]=r.useState(""),[p,m]=r.useState(null),[w,y]=r.useState(!1),[v,R]=r.useState(()=>{try{return JSON.parse(sessionStorage.getItem(je)||"[]")}catch{return[]}}),[A,f]=Nt(5e3);r.useEffect(()=>{let b=!0;return(async()=>{const{status:c,data:d}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(!b||c!==200)return;const k=Array.isArray(d)?d:(d==null?void 0:d.cards)??[],h=new Set(k.map(E=>(E.project??"").trim()).filter(Boolean));s([...h].sort((E,O)=>E.localeCompare(O)))})(),()=>{b=!1}},[t]);const S=b=>{m(null),i(c=>c.includes(b)?c.filter(d=>d!==b):[...c,b])},N=()=>{const b=l.trim();b&&(m(null),i(c=>c.includes(b)?c:[...c,b]),a.includes(b)||s(c=>[...c,b].sort((d,k)=>d.localeCompare(k))),o(""))},T=async()=>{if(n.length===0){m("Pick at least one lane to nudge.");return}m(null),y(!0);const{status:b,data:c}=await t("POST","/brain/nudge",{lanes:n}).catch(()=>({status:0,data:null}));if(y(!1),b>=200&&b<300&&!(c!=null&&c.error)){const d=(c==null?void 0:c.nudged)??(c==null?void 0:c.lanes)??(c==null?void 0:c.sent)??null,k=(c==null?void 0:c.skipped)??[],h=Array.isArray(d)?d.map(Ee).filter(Boolean):n,E=Array.isArray(k)?k.map(Ct).filter(Boolean):[],O=`Nudged: ${h.length?h.join(", "):"none"}${E.length?` · Skipped: ${E.join(", ")}`:""}`;A(O,h.length>0);const M=new Date().toISOString();R(H=>{const F=[...h.map(g=>({lane:g,ts:M})),...H].slice(0,30);try{sessionStorage.setItem(je,JSON.stringify(F))}catch{}return F}),i([])}else A(`Nudge failed — ${ge(b,c)}`,!1)};return e.jsxs("div",{className:"nudge-box",children:[e.jsxs("div",{className:"ccc-section-title",style:{marginBottom:2},children:["📣 Nudge SC ",e.jsx("span",{className:"ccc-section-sub",children:"immediate reply-only mailbox check"})]}),e.jsxs("div",{className:"nudge-chips",children:[a.length===0&&e.jsx("span",{className:"muted-txt",children:"Loading lanes…"}),a.map(b=>e.jsx("button",{type:"button",className:`nudge-chip${n.includes(b)?" on":""}`,onClick:()=>S(b),"aria-pressed":n.includes(b),children:b},b))]}),e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("input",{className:"compose-input",style:{flex:"1 1 180px"},list:"nudge-lane-list",placeholder:"Other lane slug…",value:l,onChange:b=>o(b.target.value),onKeyDown:b=>{b.key==="Enter"&&(b.preventDefault(),N())}}),e.jsx("datalist",{id:"nudge-lane-list",children:a.map(b=>e.jsx("option",{value:b},b))}),e.jsx("button",{type:"button",className:"btn-sm btn-secondary",onClick:N,children:"+ Add"}),e.jsx("button",{type:"button",className:"btn-sm btn-primary",onClick:T,disabled:w,children:w?e.jsx("span",{className:"spinner"}):`Nudge — check & reply now${n.length?` (${n.length})`:""}`})]}),p&&e.jsx("div",{className:"error-txt",style:{marginTop:6},children:p}),v.length>0&&e.jsx("div",{className:"nudge-log",children:v.map((b,c)=>e.jsxs("div",{children:["nudged ",b.lane," — ",new Date(b.ts).toLocaleTimeString()]},`${b.lane}-${b.ts}-${c}`))}),f]})}function At(t,a){var w;if(typeof t=="string")return{key:`s${a}`,label:t,kind:"",project:"",id:""};const s=/^memory\s+[0-9a-f-]{8,}/i.test(t.title??""),n=t.kind??t.type??t.source??(t.memory||t.memory_id||s?"memory":t.title?"card":""),i=t.title??t.memory??t.text??t.content??t.snippet??JSON.stringify(t),l=t.project??((w=t.metadata)==null?void 0:w.project)??"",o=String(t.id??t.card_id??t.memory_id??""),p=o&&!String(i).includes(o)?o:"",m=typeof t.score=="number"?t.score:null;return{key:`${p||i}-${a}`,label:i,kind:n,project:l,id:p,score:m}}function ce(t,a){const s=[],n=/(\*\*[^*]+\*\*|`[^`]+`)/g;let i=0,l,o=0;for(;(l=n.exec(t))!==null;){l.index>i&&s.push(t.slice(i,l.index));const p=l[0];p.startsWith("**")?s.push(e.jsx("strong",{style:{color:"var(--heading)"},children:p.slice(2,-2)},`${a}-b${o++}`)):s.push(e.jsx("code",{style:{fontFamily:"var(--font-mono)",fontSize:12},children:p.slice(1,-1)},`${a}-c${o++}`)),i=l.index+p.length}return i<t.length&&s.push(t.slice(i)),s}function Et({text:t}){const a=String(t??"").split(`
`);return e.jsx(e.Fragment,{children:a.map((s,n)=>{const i=s.match(/^(#{1,4})\s+(.*)$/);if(i)return e.jsx("div",{style:{fontWeight:700,color:"var(--heading)",fontSize:i[1].length<=1?15:14,margin:n?"10px 0 4px":"0 0 4px"},children:ce(i[2],n)},n);const l=s.match(/^\s*[-*•]\s+(.*)$/);return l?e.jsxs("div",{style:{paddingLeft:14,textIndent:-10},children:["• ",ce(l[1],n)]},n):s.trim()?e.jsx("div",{children:ce(s,n)},n):e.jsx("div",{style:{height:8}},n)})})}function zt({call:t,onCelebrate:a}){const[s,n]=r.useState(""),[i,l]=r.useState(!1),[o,p]=r.useState(null),[m,w]=r.useState(null),[y,v]=r.useState(""),R=async()=>{const f=s.trim();if(!f){p("Type a question first.");return}if(i)return;p(null),l(!0),w(null),v(f);const{status:S,data:N}=await t("POST","/brain/ask",{question:f}).catch(()=>({status:0,data:null}));if(l(!1),S>=200&&S<300&&N&&!N.error){const T=N.answer??N.response??N.text??"",b=N.sources??N.citations??N.references??[];w({answer:T||"(no answer returned)",sources:Array.isArray(b)?b.map(At):[]}),T&&(a==null||a())}else N!=null&&N.error?p(typeof N.error=="string"?N.error:JSON.stringify(N.error)):p(ge(S,N))},A=f=>{f.key==="Enter"&&!f.shiftKey&&(f.preventDefault(),R())};return e.jsx("div",{className:"lib-wrap",children:e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"ccc-section-title",children:["🧠 Ask Brain ",e.jsx("span",{className:"ccc-section-sub",children:"answers from your cards + memories"})]}),e.jsx("textarea",{className:"lib-search ccc-textarea",rows:3,placeholder:"Ask anything about the Empire… (Enter to send, Shift+Enter for a new line)",value:s,onChange:f=>{n(f.target.value),o&&p(null)},onKeyDown:A}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:8},children:[e.jsx("button",{className:"btn-sm btn-primary",onClick:R,disabled:i,children:i?e.jsx("span",{className:"spinner"}):"Ask"}),i&&e.jsx("span",{className:"muted-txt",children:"Thinking through your Brain…"}),o&&e.jsx("span",{className:"error-txt",children:o})]}),m&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-count-row",style:{marginTop:14},children:["Q: ",y]}),e.jsx("div",{className:"ask-answer",style:{whiteSpace:"normal"},children:e.jsx(Et,{text:m.answer})}),e.jsxs("div",{className:"ccc-section-title",style:{marginTop:14},children:["Sources ",e.jsxs("span",{className:"ccc-section-sub",children:[m.sources.length," cited"]})]}),m.sources.length===0&&e.jsx("div",{className:"muted-txt",children:"No sources returned."}),m.sources.map(f=>e.jsxs("div",{className:"ask-src",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,flexWrap:"wrap"},children:[f.kind&&e.jsx("span",{className:`tag ${f.kind==="memory"?"dim":"amber"}`,children:f.kind}),f.project&&e.jsx("span",{className:"tag",children:f.project}),f.id&&e.jsxs("span",{style:{color:"var(--text-dim)",fontFamily:"var(--font-mono)",fontSize:11},children:["#",f.id]}),f.score!=null&&e.jsx("span",{style:{color:"var(--text-dim)",fontSize:11,marginLeft:"auto"},children:f.score.toFixed(2)})]}),e.jsx("div",{style:{color:"var(--heading)",marginTop:3,maxHeight:60,overflow:"hidden"},children:f.label})]},f.key))]})]})})}const de=50;function Rt(t,a){var p,m,w;const s=t.memory??t.text??t.content??t.data??"",n=t.tags??((p=t.metadata)==null?void 0:p.tags)??[],i=Array.isArray(n)?n:typeof n=="string"?n.split(",").map(y=>y.trim()).filter(Boolean):[],l=t.project??((m=t.metadata)==null?void 0:m.project)??"",o=t.created_at??t.updated_at??t.timestamp??((w=t.metadata)==null?void 0:w.created_at)??null;return{id:t.id??`m${a}`,text:typeof s=="string"?s:JSON.stringify(s),tags:i,project:l,ts:o}}function Lt({call:t}){const[a,s]=r.useState(""),[n,i]=r.useState(""),[l,o]=r.useState(""),[p,m]=r.useState(""),[w,y]=r.useState([]),[v,R]=r.useState(!1),[A,f]=r.useState(null),[S,N]=r.useState(de),[T,b]=r.useState([]);r.useEffect(()=>{const h=setTimeout(()=>o(a.trim()),400);return()=>clearTimeout(h)},[a]),r.useEffect(()=>{const h=setTimeout(()=>m(n.trim()),400);return()=>clearTimeout(h)},[n]);const c=r.useCallback(async()=>{R(!0),f(null);const h=`/brain/memories?q=${encodeURIComponent(l)}&project=${encodeURIComponent(p)}&limit=200`,{status:E,data:O}=await t("GET",h).catch(()=>({status:0,data:null}));if(R(!1),E===200&&!(O!=null&&O.error)){const H=(Array.isArray(O)?O:(O==null?void 0:O.memories)??(O==null?void 0:O.results)??(O==null?void 0:O.items)??[]).map(Rt).sort((F,g)=>new Date(g.ts??0)-new Date(F.ts??0));y(H),N(de),b(F=>[...new Set([...F,...H.map(g=>g.project).filter(Boolean)])].sort((g,j)=>g.localeCompare(j)))}else f(O!=null&&O.error?String(O.error):ge(E,O))},[t,l,p]);r.useEffect(()=>{c()},[c]);const d=r.useMemo(()=>{const h=a.trim().toLowerCase(),E=n.trim().toLowerCase();return w.filter(O=>!(E&&!(O.project??"").toLowerCase().includes(E)||h&&!`${O.text} ${O.tags.join(" ")} ${O.project}`.toLowerCase().includes(h)))},[w,a,n]),k=d.slice(0,S);return e.jsx("div",{className:"lib-wrap",children:e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"🗂️ Memories"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:c,disabled:v,children:v?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search memories…",value:a,onChange:h=>s(h.target.value)}),e.jsx("input",{className:"lib-search",style:{maxWidth:220},list:"mem-proj-list",placeholder:"Project (all)",value:n,onChange:h=>i(h.target.value)}),e.jsx("datalist",{id:"mem-proj-list",children:T.map(h=>e.jsx("option",{value:h},h))})]}),A&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:A}),e.jsx("div",{className:"lib-count-row",children:v&&w.length===0?"Loading…":`Showing ${k.length} of ${d.length} memor${d.length===1?"y":"ies"} · newest first`}),!v&&!A&&d.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:a.trim()?`No memories match "${a.trim()}"`:"No memories match"}),k.map(h=>e.jsxs("div",{className:"mem-row",children:[e.jsx("div",{className:"mem-text",children:h.text}),e.jsxs("div",{className:"mem-meta",children:[h.project&&e.jsx("span",{className:"tag",children:h.project}),h.tags.map(E=>e.jsx("span",{className:"tag dim",children:E},E)),e.jsx("span",{style:{marginLeft:"auto"},children:h.ts?new Date(h.ts).toLocaleString():"—"})]})]},h.id)),d.length>S&&e.jsx("div",{style:{textAlign:"center",marginTop:10},children:e.jsxs("button",{className:"btn-sm btn-secondary",onClick:()=>N(h=>h+de),children:["Load more (",d.length-S," left)"]})})]})})}function Ot({targetSection:t,onClearTarget:a,onStartTour:s}){const n=r.useRef({});return r.useEffect(()=>{if(!t)return;const i=n.current[t];i&&i.scrollIntoView({behavior:"smooth",block:"start"}),a==null||a()},[t]),e.jsxs("div",{style:{padding:"20px 20px 32px",maxWidth:680},children:[e.jsxs("div",{className:"help-tour-cta",children:[e.jsxs("div",{className:"help-tour-cta-text",children:[e.jsx("div",{className:"help-tour-cta-title",children:"👑 Interactive Tour"}),"A quick 1-minute walkthrough of every panel and control in the Cockpit."]}),e.jsx("button",{className:"btn-sm btn-primary",onClick:s,children:"Start the Tour"})]}),e.jsx("div",{style:{marginBottom:16,fontSize:11,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"var(--text-dim)"},children:"Quick Reference"}),Ue.map(i=>e.jsxs("div",{className:"help-section",ref:l=>{n.current[i.id]=l},children:[e.jsx("div",{className:"help-section-h",children:i.title}),e.jsx("div",{className:"help-section-body",children:i.body})]},i.id)),e.jsxs("div",{className:"help-tips",children:[e.jsx("div",{className:"help-tips-title",children:"Tips"}),e.jsxs("div",{className:"help-tips-body",children:["Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.",`
`,"Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.",`
`,"Click the ? icon in any panel header to jump straight to that panel's help section."]})]})]})}function Pt(){const t=r.useRef(!1),a=Ye(),[s,n]=r.useState(()=>sessionStorage.getItem(re)??""),[i,l]=r.useState(!1),[o,p]=r.useState(null),[m,w]=r.useState(()=>/[?&#]to=/.test(window.location.hash||"")?"CCC":"Dashboard"),[y,v]=r.useState([]),[R,A]=r.useState(!1),[f,S]=r.useState(null),[N,T]=r.useState([]),[b,c]=r.useState(!1),[d,k]=r.useState(null),[h,E]=r.useState(!1),[O,M]=r.useState(0),[H,F]=r.useState(null),[g,j]=r.useState(0),C=r.useCallback(()=>j(z=>z+1),[]);r.useEffect(()=>{if(t.current)return;t.current=!0;const z=document.createElement("style");z.textContent=Ge,document.head.appendChild(z)},[]),r.useEffect(()=>{if(!s)return;let z=!1;try{z=!!localStorage.getItem(fe)}catch{}if(!z){const D=setTimeout(()=>{M(0),E(!0)},1e3);return()=>clearTimeout(D)}},[s]);const P=r.useCallback(()=>{M(0),E(!0)},[]),$=r.useCallback(()=>{E(!1);try{localStorage.setItem(fe,"1")}catch{}},[]),W=r.useCallback(()=>{M(z=>z>=we.length-1?($(),z):z+1)},[$]),U=r.useCallback(()=>M(z=>Math.max(0,z-1)),[]),G=r.useCallback(z=>{F(z),w("Help")},[]),V=Ke(s),_=r.useCallback(async(z,D,J)=>{const Z=await V(z,D,J);return Z.status===401&&(sessionStorage.removeItem(re),n(""),l(!0)),Z},[V]);r.useEffect(()=>{if(!s){p(null);return}fetch(`${Ce}/health`).then(z=>z.json()).then(z=>p((z==null?void 0:z.status)==="ok")).catch(()=>p(!1))},[s]);const K=r.useCallback(async()=>{if(!s)return;A(!0),S(null);const{status:z,data:D}=await _("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(A(!1),z===200){const J=Array.isArray(D)?D:(D==null?void 0:D.items)??(D==null?void 0:D.cards)??[];v(J)}else S(`HTTP ${z}`)},[_,s]),u=r.useCallback(async()=>{if(!s)return;c(!0),k(null);const{status:z,data:D}=await _("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));c(!1),z===200?T(Array.isArray(D)?D:(D==null?void 0:D.logs)??[]):k(`HTTP ${z}`)},[_,s]);r.useEffect(()=>{s&&(K(),u())},[s,K,u]),r.useEffect(()=>{if(!s)return;const z=setInterval(K,3e4);return()=>clearInterval(z)},[s,K]),r.useEffect(()=>{if(!s)return;const z=setInterval(u,3e4);return()=>clearInterval(z)},[s,u]);const x=z=>{sessionStorage.setItem(re,z),n(z),l(!1)},L=()=>{sessionStorage.removeItem(re),n(""),l(!1)},I=o===!0?"var(--green)":o===!1?"var(--red)":"var(--amber)",B=o===!0?"Online":o===!1?"Offline":"Checking",q=y.filter(z=>!ue(z)).length,ee=q>0?`Approvals (${q})`:"Approvals",X=r.useMemo(()=>{const z=new Date;z.setHours(0,0,0,0);const D=Q=>{const le=(Q.agent??"").toLowerCase(),te=(Q.content??"").toLowerCase();return le==="mail_auto_responder"||te.includes("mail_auto_responder")||te.startsWith("mail_reply_")},J=N.find(D),Z=J?J.logged_at??J.timestamp??J.created_at:null,ze=N.filter(Q=>{const le=Q.content??"",te=Q.logged_at??Q.timestamp??Q.created_at;return le.startsWith("mail_reply_")&&te&&new Date(te)>=z}).length,xe=Z?(Date.now()-new Date(Z).getTime())/6e4:1/0;return{status:xe<10?"green":xe<20?"amber":"red",lastRunTs:Z,todayCount:ze}},[N]);return e.jsxs("div",{className:"kjle-root",children:[!s&&e.jsx(Ve,{onLogin:x,wrongKey:i}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("button",{className:"crown-btn",onClick:C,title:"Celebrate","aria-label":"Celebrate",children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(se,{color:I,pulse:o===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:I},children:["GW ",B]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:a}),s&&e.jsx("button",{onClick:P,className:"btn-sm btn-secondary",style:{fontSize:11},title:"Replay the guided tour",children:"? Tour"}),s&&e.jsx("button",{onClick:L,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),s&&e.jsx("div",{className:"tabbar","data-tour":"tabbar",children:Me.map(z=>e.jsx("button",{"data-tour":z==="Dashboard"?"tab-dashboard":void 0,className:`tab-btn${m===z?" active":""}`,onClick:()=>w(z),children:z==="Approvals"?ee:z},z))}),s&&e.jsx("div",{className:"tab-content",children:e.jsxs("div",{className:"tab-anim",children:[m==="Dashboard"&&e.jsx(Je,{gwOk:o,waitingItems:y,waitingLoading:R,onRefreshWaiting:K,waitingErr:f,logs:N,logsLoading:b,call:_,onHelp:()=>G("Dashboard"),autoReplier:X}),m==="Approvals"&&e.jsx(Qe,{items:y,loading:R,onRefresh:K,err:f,call:_,onHelp:()=>G("Approvals")}),m==="Mail"&&e.jsx(Xe,{call:_,onHelp:()=>G("Mail")}),m==="Activity"&&e.jsx(et,{logs:N,loading:b,onRefresh:u,err:d,onHelp:()=>G("Activity")}),m==="Vault"&&e.jsx(tt,{call:_,onHelp:()=>G("Vault")}),m==="Products"&&e.jsx(at,{onHelp:()=>G("Products")}),m==="Commands"&&e.jsx(rt,{call:_,onHelp:()=>G("Commands")}),m==="Library"&&e.jsx(lt,{call:_}),m==="CCC"&&e.jsx(wt,{call:_}),m==="Progress"&&e.jsx(ut,{call:_,onCelebrate:C}),m==="Ask Brain"&&e.jsx(zt,{call:_,onCelebrate:C}),m==="Memories"&&e.jsx(Lt,{call:_}),m==="Help"&&e.jsx(Ot,{targetSection:H,onClearTarget:()=>F(null),onStartTour:P})]},m)}),e.jsx(kt,{shot:g}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(se,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]}),h&&s&&e.jsx(nt,{step:O,steps:we,onNext:W,onBack:U,onSkip:$,onTabChange:w})]})}pe.createRoot(document.getElementById("root")).render(e.jsx(Le.StrictMode,{children:e.jsx(Pt,{})}));
