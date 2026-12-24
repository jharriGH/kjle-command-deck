import{r as s,a as Ie,R as _e}from"./react-wGySg1uH.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))n(l);new MutationObserver(l=>{for(const p of l)if(p.type==="childList")for(const o of p.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function r(l){const p={};return l.integrity&&(p.integrity=l.integrity),l.referrerPolicy&&(p.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?p.credentials="include":l.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function n(l){if(l.ep)return;l.ep=!0;const p=r(l);fetch(l.href,p)}})();var Ae={exports:{}},ie={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Be=s,De=Symbol.for("react.element"),Fe=Symbol.for("react.fragment"),Me=Object.prototype.hasOwnProperty,He=Be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,We={key:!0,ref:!0,__self:!0,__source:!0};function ze(t,a,r){var n,l={},p=null,o=null;r!==void 0&&(p=""+r),a.key!==void 0&&(p=""+a.key),a.ref!==void 0&&(o=a.ref);for(n in a)Me.call(a,n)&&!We.hasOwnProperty(n)&&(l[n]=a[n]);if(t&&t.defaultProps)for(n in a=t.defaultProps,a)l[n]===void 0&&(l[n]=a[n]);return{$$typeof:De,type:t,key:p,ref:o,props:l,_owner:He.current}}ie.Fragment=Fe;ie.jsx=ze;ie.jsxs=ze;Ae.exports=ie;var e=Ae.exports,he={},ye=Ie;he.createRoot=ye.createRoot,he.hydrateRoot=ye.hydrateRoot;const Ee="https://kj-ai-gateway.onrender.com",re="gw_key",je="kje_cockpit_tour_v1",ae={"kje-mcp":["brain","kjbrain","kjb","jim-brain","jim_brain"],reel_estate_kit:["reelestatekit","rekz","rek"],iamstillhere:["iasy","iash","iamstillyours"],westcoaststylez:["wcstylez","stylez","wcsz"],avacallz:["ava","avacallz2","acz"],kjrouterz:["routerz"],rankenginez:["seo","rez"]},Ue=Object.fromEntries(Object.entries(ae).flatMap(([t,a])=>a.map(r=>[r.toLowerCase(),t])));function le(t){const a=(t??"").trim();return a&&(Ue[a.toLowerCase()]??a)}function Re(t,a,r){const n=(r??"").trim().toLowerCase();return!n||(t??"").toLowerCase().includes(n)||(a??"").toLowerCase().includes(n)?!0:(ae[t]??[]).some(l=>l.toLowerCase().includes(n))}const we={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},Ge=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],Ye=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],Ke=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands","Library","Card Lookup","CCC","Progress","Ask Brain","Memories","Help"],Se="kje_prog_last_overall",ke="kje_nudge_log",qe=["standup","session","build_state","build state","report","digest"],Ve=t=>{const a=(t??"").toLowerCase();return qe.some(r=>a.includes(r))},Le=t=>{const a=((t==null?void 0:t.action_type)??"").toString().toLowerCase();return a==="auto"||a==="fyi"||a==="needs_jim"?a:"needs_jim"},xe=t=>t!=null&&t.action_type?Le(t)==="fyi":Ve(t==null?void 0:t.title),Ne=[{title:"Welcome to Brain Cockpit",body:"This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",tab:null,selector:null},{title:"Status Strip",body:"At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",tab:"Dashboard",selector:"[data-tour='status-strip']"},{title:"Tabs Bar",body:"Everything is organized into tabs. Click any tab to switch views.",tab:null,selector:"[data-tour='tabbar']"},{title:"Dashboard Tab",body:"Your home view: the status strip, your top approvals, and recent activity.",tab:"Dashboard",selector:"[data-tour='tab-dashboard']"},{title:"Approvals Tab",body:"Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",tab:"Approvals",selector:"[data-tour='approvals-wrap']"},{title:"Approval Card Actions",body:"Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",tab:"Approvals",selector:"[data-tour='apv-section-need']"},{title:"Mail Tab",body:"HANDOFF and REPORT cards between your SC agents.",tab:"Mail",selector:"[data-tour='mail-panel']"},{title:"Activity Tab",body:"A live feed of what your SC agents just did.",tab:"Activity",selector:"[data-tour='activity-panel']"},{title:"Vault Tab",body:"Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",tab:"Vault",selector:"[data-tour='vault-panel']"},{title:"Products Tab",body:"A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",tab:"Products",selector:"[data-tour='products-panel']"},{title:"Commands Tab",body:"One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",tab:"Commands",selector:"[data-tour='commands-panel']"}],Je=[{id:"Dashboard",title:"Dashboard",body:`Your home view.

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
• 👑 Easter egg: click the crown in the top bar any time you feel like celebrating.`}],Qe=`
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
`;function Xe(){const[t,a]=s.useState("");return s.useEffect(()=>{const r=()=>{const l=new Date;a(`${String(l.getUTCHours()).padStart(2,"0")}:${String(l.getUTCMinutes()).padStart(2,"0")}:${String(l.getUTCSeconds()).padStart(2,"0")}Z`)};r();const n=setInterval(r,1e3);return()=>clearInterval(n)},[]),t}function ne({color:t,pulse:a=!1,size:r=6}){return e.jsx("span",{className:`sdot${a?" pulse":""}`,style:{width:r,height:r,background:t}})}function ce({label:t,badge:a,badgeClass:r="",className:n="",style:l={},children:p,refreshing:o,onHelp:m}){return e.jsxs("div",{className:`panel ${n}`,style:l,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:t}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[o&&e.jsx("span",{className:"spinner"}),a&&e.jsx("span",{className:`panel-badge ${r}`,children:a}),m&&e.jsx(se,{onClick:m})]})]}),e.jsx("div",{className:"panel-body",children:p})]})}function Ce(t){const a=/^\s*STATUS:\s*(\S+)/mi.exec(t??"");return a?a[1].toLowerCase():null}function Y(t){if(!t)return"—";const a=(Date.now()-new Date(t).getTime())/1e3;return a<5?"just now":a<60?`${Math.floor(a)}s ago`:a<3600?`${Math.floor(a/60)}m ago`:a<86400?`${Math.floor(a/3600)}h ago`:`${Math.floor(a/86400)}d ago`}function Ze(t){return s.useCallback(async(r,n,l=null)=>{const p={method:r,headers:{"x-api-key":t,"Content-Type":"application/json"}};l&&(p.body=JSON.stringify(l));const o=await fetch(`${Ee}${n}`,p);return{status:o.status,data:o.status!==204?await o.json().catch(()=>null):null}},[t])}function et({onLogin:t,wrongKey:a}){const[r,n]=s.useState(""),l=p=>{p.preventDefault(),r.trim()&&t(r.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:l,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),a&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:r,onChange:p=>n(p.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function tt({gwOk:t,waitingCount:a,errorCount:r,autoReplier:n}){const l=[{name:"Gateway",up:t===!0,down:t===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],p=j=>j.up===!0?"var(--green)":j.down===!0?"var(--red)":"var(--amber)",o=(n==null?void 0:n.status)??"red",m=o==="green"?"var(--green)":o==="amber"?"var(--amber)":"var(--red)",h=o==="green"?"green":o==="amber"?"amber":"red",S=n!=null&&n.lastRunTs?Y(n.lastRunTs):"none",w=(n==null?void 0:n.todayCount)??0;return e.jsxs("div",{className:"status-strip","data-tour":"status-strip",children:[l.map((j,R)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(ne,{color:p(j),size:6,pulse:j.up===!0}),e.jsx("span",{className:"svc-name",children:j.name}),R<l.length-1&&e.jsx("span",{className:"strip-sep"})]},j.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${a>0?"amber":"neutral"}`,children:a})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${r>0?"red":"neutral"}`,children:r})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx(ne,{color:m,size:6}),e.jsx("span",{className:"strip-label",children:"Auto-responder"}),e.jsx("span",{className:`strip-val ${h}`,style:{marginLeft:2},children:S}),w>0&&e.jsxs("span",{className:"strip-val neutral",style:{marginLeft:4},children:[w," today"]})]})]})}function at({gwOk:t,waitingItems:a,waitingLoading:r,onRefreshWaiting:n,waitingErr:l,logs:p,logsLoading:o,call:m,onHelp:h,autoReplier:S}){const[w,j]=s.useState({}),[R,L]=s.useState({}),v=p.filter(d=>d.level==="error").length,T=a.slice(0,3),C=p.slice(0,5),A=async(d,c)=>{j(f=>({...f,[d]:!0}));const{status:k}=await m("POST","/brain/respond",{title:d,action:c}).catch(()=>({status:0}));j(f=>({...f,[d]:!1})),L(f=>({...f,[d]:{ok:k===200,msg:k===200?`${c} sent`:`HTTP ${k}`}})),k===200&&n()},y=d=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[d]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(tt,{gwOk:t,waitingCount:a.length,errorCount:v,autoReplier:S}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",r&&e.jsx("span",{className:"spinner"}),h&&e.jsx(se,{onClick:h})]}),l&&e.jsx("div",{className:"error-txt",children:l}),T.length===0&&!r&&!l&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),T.map(d=>{const c=d.title??d.id??"",k=d.type==="approve",f=w[c],z=R[c];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:c,children:c}),k?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:f,onClick:()=>A(c,"approve"),children:f?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:f,onClick:()=>A(c,"deny"),children:f?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:f,onClick:()=>A(c,"approve"),children:f?"…":"→"})]}),z&&e.jsxs("div",{style:{fontSize:11,color:z.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[z.ok?"✓ ":"✗ ",z.msg]})]},c)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",o&&e.jsx("span",{className:"spinner"})]}),C.length===0&&!o&&e.jsx("div",{className:"muted-txt",children:"No activity"}),C.map((d,c)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[d.level&&e.jsx("span",{style:{fontSize:10,color:y(d.level),fontWeight:600},children:d.level.toUpperCase()}),d.project&&e.jsx("span",{className:"tag",children:d.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(d.timestamp??d.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:d.content??d.summary??""})]},d.id??c))]})]})]})}function Te({item:t,call:a,onRefresh:r,isFyiCard:n=!1}){const[l,p]=s.useState(!1),[o,m]=s.useState(""),[h,S]=s.useState(!1),[w,j]=s.useState(!1),[R,L]=s.useState(null),[v,T]=s.useState(null),[C,A]=s.useState(null),y=s.useRef(null);s.useEffect(()=>()=>{y.current&&clearTimeout(y.current)},[]);const d=(i,u=!0)=>{A({msg:i,ok:u}),y.current&&clearTimeout(y.current),y.current=setTimeout(()=>A(null),4e3)},c=t.id??t.title??"",k=t.title??c,f=Le(t),z=(t.step??"").toString().trim(),$=async i=>{S(!0),L(null);const u={title:k,action:i};o.trim()&&(u.text=o.trim());const{status:N}=await a("POST","/brain/respond",u).catch(()=>({status:0}));S(!1),N===200?(L({ok:!0,msg:`${i} sent`}),m(""),r()):L({ok:!1,msg:"Failed — retry"})},F=async()=>{S(!0),L(null);const{status:i,data:u}=await a("POST","/brain/approve-run",{title:k}).catch(()=>({status:0,data:null}));if(i===404){S(!1),d("approve-run not available, used normal approve",!0),await $("approve");return}if(S(!1),i===200){const N=String((u==null?void 0:u.result)??(u==null?void 0:u.outcome)??(u==null?void 0:u.status)??"recorded-only");d(`Approve & run: ${N}`,!/block/i.test(N)),/block/i.test(N)||r()}else L({ok:!1,msg:`Approve & run failed (HTTP ${i})`})},H=async()=>{const i=await be(z);d(i?"Step copied":"Copy failed",i)},D=async()=>{if(!o.trim()||w)return;j(!0),T(null);const{status:i}=await a("POST","/brain/respond",{title:k,action:"answer",text:o.trim()}).catch(()=>({status:0}));j(!1),i===200?(m(""),T("sent"),setTimeout(()=>T(null),2e3)):T("error")},b=h||w;return e.jsxs("div",{className:`apv-card${n?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:k,children:k}),t.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>p(i=>!i),children:l?"▲":"▼"})]}),t.summary&&e.jsx("div",{className:`apv-summary${l?" expanded":""}`,children:t.summary}),e.jsxs("div",{className:"apv-meta",children:[t.project&&e.jsx("span",{className:"tag amber",children:t.project}),e.jsx("span",{className:"apv-age",children:Y(t.created_at)}),e.jsx("span",{className:"tag dim",children:t.type??"pending"}),e.jsx("span",{className:`apv-badge ${f}`,children:f==="auto"?"✓ auto — nothing more from you":f==="fyi"?"FYI":"✋ needs your step"})]}),f==="needs_jim"&&e.jsx("div",{className:"apv-step",children:z?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"apv-step-box",children:z}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:H,children:"Copy"})]}):e.jsx("div",{className:"apv-step-box empty",children:"Step: ask the lane SC for the exact command."})}),e.jsxs("div",{className:"apv-actions",children:[e.jsx("textarea",{className:"apv-msg-input",placeholder:"Message this lane…",value:o,rows:1,onChange:i=>m(i.target.value)}),e.jsxs("div",{className:"apv-btn-row",children:[v==="sent"?e.jsx("span",{style:{fontSize:11,color:"var(--green)",padding:"5px 4px",whiteSpace:"nowrap"},children:"Sent ✓"}):e.jsx("button",{className:"btn-sm btn-primary",disabled:b||!o.trim(),onClick:D,children:w?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:b,onClick:()=>$("approve"),children:h?"…":"✓ Approve"}),f==="auto"&&e.jsx("button",{className:"btn-sm btn-cyan",disabled:b,onClick:F,children:h?"…":"▶ Approve & run"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:b,onClick:()=>$("deny"),children:h?"…":"✗ Deny"})]})]}),v==="error"&&e.jsx("div",{className:"apv-flash",style:{color:"var(--red)"},children:"Failed — retry"}),R&&e.jsxs("div",{className:"apv-flash",style:{color:R.ok?"var(--green)":"var(--red)"},children:[R.ok?"✓ ":"✗ ",R.msg]}),C&&e.jsx("div",{className:`ccc-toast ${C.ok?"green":"red"}`,children:C.msg})]})}function st({items:t,loading:a,onRefresh:r,err:n,call:l,onHelp:p}){const[o,m]=s.useState(!1),h=t.filter(w=>!xe(w)),S=t.filter(w=>xe(w));return e.jsxs("div",{className:"apv-wrap","data-tour":"approvals-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[t.length," item",t.length!==1?"s":""," waiting"]}),p&&e.jsx(se,{onClick:p})]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:r,disabled:a,children:a?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),n&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:n}),e.jsxs("div",{"data-tour":"apv-section-need",children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:h.length})]}),h.length===0&&!a&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),h.map((w,j)=>e.jsx(Te,{item:w,call:l,onRefresh:r},w.id??w.title??j))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:S.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>m(w=>!w),children:o?"▲ hide":"▼ show"})]}),o&&e.jsxs(e.Fragment,{children:[S.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),S.map((w,j)=>e.jsx(Te,{item:w,call:l,onRefresh:r,isFyiCard:!0},w.id??w.title??j))]})]})]})}function rt({call:t,onHelp:a}){const[r,n]=s.useState([]),[l,p]=s.useState(!1),[o,m]=s.useState(null),[h,S]=s.useState(""),w=s.useCallback(async()=>{p(!0),m(null);const j=le(h),R=`/brain/cards?limit=30${j?`&project=${encodeURIComponent(j)}`:""}`,{status:L,data:v}=await t("GET",R).catch(()=>({status:0,data:null}));p(!1),L===200?n(Array.isArray(v)?v:(v==null?void 0:v.cards)??[]):m(`HTTP ${L}`)},[t,h]);return s.useEffect(()=>{w()},[w]),s.useEffect(()=>{const j=setInterval(w,3e4);return()=>clearInterval(j)},[w]),e.jsx("div",{className:"full-tab-panel","data-tour":"mail-panel",children:e.jsxs(ce,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:l,onHelp:a,children:[e.jsx($t,{call:t}),e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:h,onChange:j=>S(j.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:w,children:"↻"})]}),o&&e.jsx("div",{className:"error-txt",children:o}),r.map((j,R)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[j.project&&e.jsx("span",{className:"tag",children:j.project}),j.status&&e.jsx("span",{className:`tag ${j.status==="open"?"amber":"green"}`,children:j.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(j.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:j.title}),j.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:j.content})]},j.id??R)),!l&&!o&&r.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"}),e.jsx(nt,{call:t})]})})}function nt({call:t}){const[a,r]=s.useState([]),[n,l]=s.useState(!1),[p,o]=s.useState(null),[m,h]=s.useState(null),S=s.useCallback(async()=>{l(!0),o(null);const{status:v,data:T}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(l(!1),v!==200){o(`HTTP ${v}`);return}const A=(Array.isArray(T)?T:(T==null?void 0:T.cards)??[]).filter(y=>(y.title??"").toUpperCase().startsWith("HANDOFF")&&(y.content??"").includes("REPLY from SC-"));A.sort((y,d)=>new Date(d.updated_at??d.saved_at??0)-new Date(y.updated_at??y.saved_at??0)),r(A)},[t]);s.useEffect(()=>{S()},[S]),s.useEffect(()=>{const v=setInterval(S,3e4);return()=>clearInterval(v)},[S]);const w=a.slice(0,30),j=v=>{const T=(v.content??"").match(/REPLY from SC-([^\s\n:,]+)/i);return T?`SC-${T[1]}`:v.project??"SC"},R=v=>{const T=v.match(/(?:->|→)\s*(.+)/);return T?T[1].trim():v.replace(/^HANDOFF\s*/i,"").trim()},L=v=>{const T=v.indexOf("REPLY from SC-");return T===-1?v:v.slice(T)};return e.jsxs("div",{style:{marginTop:20,borderTop:"1px solid var(--border)",paddingTop:16},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:13,color:"var(--heading)"},children:"🤖 Auto-Replies"}),n&&e.jsx("span",{className:"spinner"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto",fontSize:11},onClick:S,children:"↻"})]}),e.jsx("div",{style:{fontSize:11,color:"var(--text-dim)",marginBottom:10,lineHeight:1.5},children:"SCs answer their own mail every 5 min — reply-only, never acts."}),p&&e.jsx("div",{className:"error-txt",children:p}),!n&&!p&&w.length===0&&e.jsx("div",{className:"muted-txt",children:"No auto-replies yet"}),w.map((v,T)=>{const C=v.id??v.title??T,A=m===C,y=j(v),d=R(v.title??""),c=v.updated_at??v.saved_at;return e.jsxs("div",{style:{padding:"8px 0",borderBottom:"1px solid var(--border)",cursor:"pointer"},onClick:()=>h(k=>k===C?null:C),children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",minWidth:0},children:[e.jsx("span",{className:"tag",children:y}),e.jsx("span",{style:{fontSize:13,fontWeight:500,color:"var(--text)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:d,children:d}),e.jsx("span",{className:"tag green",children:"✓ replied"}),e.jsxs("span",{style:{fontSize:11,color:"var(--text-dim)",flexShrink:0,whiteSpace:"nowrap"},children:["replied ",Y(c)]})]}),A&&e.jsx("div",{style:{marginTop:8,padding:"10px 12px",background:"var(--panel-2)",borderRadius:"var(--radius-btn)",border:"1px solid var(--border)"},onClick:k=>k.stopPropagation(),children:e.jsx("pre",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",whiteSpace:"pre-wrap",wordBreak:"break-word",lineHeight:1.6,margin:0,maxHeight:320,overflowY:"auto"},children:L(v.content??"")})})]},C)}),a.length>30&&e.jsxs("div",{style:{fontSize:11,color:"var(--text-dim)",paddingTop:8},children:["showing 30 of ",a.length]})]})}function ot({logs:t,loading:a,onRefresh:r,err:n,onHelp:l}){const p=o=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[o]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel","data-tour":"activity-panel",children:e.jsxs(ce,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:a,onHelp:l,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:r,children:"↻ Refresh"})}),n&&e.jsx("div",{className:"error-txt",children:n}),t.map((o,m)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[o.level&&e.jsx("span",{style:{fontSize:10,color:p(o.level),fontWeight:600},children:o.level.toUpperCase()}),o.project&&e.jsx("span",{className:"tag",children:o.project}),o.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:o.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(o.timestamp??o.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:o.content??o.summary??""})]},o.id??m)),!a&&!n&&t.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function it({call:t,onHelp:a}){const[r,n]=s.useState([]),[l,p]=s.useState(!1),[o,m]=s.useState(null),[h,S]=s.useState({}),[w,j]=s.useState(""),[R,L]=s.useState(""),[v,T]=s.useState({}),[C,A]=s.useState(!1),[y,d]=s.useState(null),[c,k]=s.useState(""),[f,z]=s.useState({}),[$,F]=s.useState({}),[H,D]=s.useState({}),[b,i]=s.useState(!1),[u,N]=s.useState({project:"",service:"",key:"",value:""}),[P,U]=s.useState(null);s.useEffect(()=>{p(!0),m(null),t("GET","/brain/vault").then(({status:g,data:E})=>{p(!1),g===200&&E?(n(E.projects??[]),S(E.summary??{})):m(`HTTP ${g}`)}).catch(()=>{p(!1),m("Network error")})},[t]),s.useEffect(()=>{w&&(A(!0),d(null),T({}),k(""),z({}),t("GET",`/brain/vault/${encodeURIComponent(w)}`).then(({status:g,data:E})=>{A(!1),g===200&&E?T(E.secrets??{}):d(`HTTP ${g}`)}).catch(()=>{A(!1),d("Network error")}))},[t,w]);const W=async g=>{F(_=>({..._,[g]:!0})),D(_=>({..._,[g]:null}));const{status:E,data:I}=await t("GET",`/brain/vault/${encodeURIComponent(w)}/${encodeURIComponent(g)}/reveal`).catch(()=>({status:0,data:null}));F(_=>({..._,[g]:!1})),E===200&&(I==null?void 0:I.value)!==void 0?z(_=>({..._,[g]:{value:I.value,visible:!0}})):D(_=>({..._,[g]:`HTTP ${E}`}))},G=g=>z(E=>({...E,[g]:{...E[g],visible:!1}})),q=g=>{var E;return(E=navigator.clipboard)==null?void 0:E.writeText(g).catch(()=>{})},M=async g=>{g.preventDefault(),U("loading");const{status:E}=await t("POST","/brain/vault",u).catch(()=>({status:0}));E===200||E===201?(U({ok:!0,msg:`${u.key} saved`}),N({project:"",service:"",key:"",value:""}),setTimeout(()=>{U(null),i(!1)},2500)):U({ok:!1,msg:`HTTP ${E}`})},K=r.filter(g=>Re(g,g,R)).sort((g,E)=>g.localeCompare(E)),x=Object.keys(v).filter(g=>!c||g.toLowerCase().includes(c.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},"data-tour":"vault-panel",children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",display:"flex",alignItems:"center",gap:8},children:["Vault — Project Browser",a&&e.jsx(se,{onClick:a})]}),l&&e.jsx("span",{className:"spinner"})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:o}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:R,onChange:g=>L(g.target.value)}),!l&&!o&&r.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:K.map(g=>{var _;const E=((_=h[g])==null?void 0:_.key_count)??"?",I=w===g;return e.jsxs("button",{onClick:()=>j(g),style:{background:I?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${I?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:I?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:I?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:g}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:E})]},g)})})]}),w&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[w,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[x.length," key",x.length!==1?"s":""]})]}),C&&e.jsx("span",{className:"spinner"})]}),y&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:y}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:c,onChange:g=>k(g.target.value)}),!C&&!y&&x.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),x.map(g=>{const E=v[g]??{},I=f[g],_=$[g],V=H[g];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:g}),E.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:E.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:E.masked_value??"••••••"}),!(I!=null&&I.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>W(g),disabled:_,children:_?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(I==null?void 0:I.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:I.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>q(I.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>G(g),children:"Hide"})]}),V&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:V})]},g)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:b?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{i(g=>!g),U(null)},children:b?"Cancel":"+ Add"})]}),b&&e.jsxs("form",{onSubmit:M,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(g=>e.jsx("input",{className:"compose-input",placeholder:g,value:u[g],onChange:E=>N(I=>({...I,[g]:E.target.value}))},g)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:u.value,onChange:g=>N(E=>({...E,value:g.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:P==="loading",children:P==="loading"?"Saving…":"Save to Vault"}),P&&P!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:P.ok?"var(--green)":"var(--red)"},children:[P.ok?"✓ ":"✗ ",P.msg]})]})]})]})}function lt({onHelp:t}){const[a,r]=s.useState(""),n=a.trim().toLowerCase(),l=(o,m,h=!1)=>{const S=n?m.filter(([w,j])=>w.toLowerCase().includes(n)||j.toLowerCase().includes(n)):m;return S.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:o}),e.jsx("div",{className:"prod-tiles",children:S.map(([w,j])=>e.jsx("a",{href:j,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${h?" svc":""}`,title:j,children:w},w))})]},o)},p=Ge.map(o=>[o,`https://${o}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap","data-tour":"products-panel",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[e.jsx("input",{className:"prod-search",style:{flex:1,margin:0},placeholder:"Search products, services, or URLs…",value:a,onChange:o=>r(o.target.value)}),t&&e.jsx(se,{onClick:t})]}),Object.entries(we).map(([o,m])=>l(o,m,!1)),l("Render Services (APIs & Backends)",p,!0),n&&Object.values(we).every(o=>o.filter(([m,h])=>m.toLowerCase().includes(n)||h.toLowerCase().includes(n)).length===0)&&p.filter(([o,m])=>o.toLowerCase().includes(n)||m.toLowerCase().includes(n)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',a,'"']})]})}function ct({call:t,onHelp:a}){const[r,n]=s.useState({}),[l,p]=s.useState({}),o=async m=>{const{slug:h,subject:S,body:w,label:j}=m;if(!window.confirm(`Send this command to ${h}?

"${S}"`))return;p(T=>({...T,[j]:!0})),n(T=>({...T,[j]:null}));const R=`HANDOFF -> ${h}: ${S}`,{status:L}=await t("POST","/brain/cards",{title:R,project:h,content:w}).catch(()=>({status:0}));p(T=>({...T,[j]:!1}));const v=L===200||L===201;n(T=>({...T,[j]:{ok:v,msg:v?`Sent to ${h}`:`HTTP ${L}`}})),v&&setTimeout(()=>n(T=>({...T,[j]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel","data-tour":"commands-panel",children:e.jsx(ce,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},onHelp:a,children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Ye.map(m=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:l[m.label],onClick:()=>o(m),children:l[m.label]?"…":m.label}),r[m.label]&&e.jsxs("div",{style:{fontSize:11,color:r[m.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[r[m.label].ok?"✓ ":"✗ ",r[m.label].msg]})]},m.label))})})})}function se({onClick:t}){return e.jsx("button",{className:"help-hint-btn",onClick:t,title:"Help for this tab","aria-label":"Help for this tab",children:"?"})}function dt(t){const n=typeof window<"u"?window.innerWidth:1024,l=typeof window<"u"?window.innerHeight:768,p=Math.min(300,n-32);if(!t)return{position:"fixed",left:Math.max(16,(n-p)/2),top:"50%",transform:"translateY(-50%)",width:p};let o=t.bottom+14,m=t.left+t.width/2-p/2;m=Math.max(16,Math.min(m,n-p-16));const h=170;if(o+h>l-16){const S=t.top-h-14;o=S>=16?S:Math.max(16,l/2-h/2)}return{position:"fixed",top:o,left:m,width:p}}function pt({step:t,steps:a,onNext:r,onBack:n,onSkip:l,onTabChange:p}){const[o,m]=s.useState(null),h=a[t],S=a.length,w=t===S-1;s.useEffect(()=>{h.tab&&p(h.tab);const R=setTimeout(()=>{if(!h.selector){m(null);return}const L=document.querySelector(h.selector);if(L){try{L.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{}m(L.getBoundingClientRect())}else m(null)},200);return()=>clearTimeout(R)},[t]),s.useEffect(()=>{const R=()=>{if(!h.selector)return;const L=document.querySelector(h.selector);L&&m(L.getBoundingClientRect())};return window.addEventListener("resize",R),()=>window.removeEventListener("resize",R)},[t]);const j=dt(o);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e4},onClick:R=>R.stopPropagation()}),o?e.jsx("div",{style:{position:"fixed",left:o.left-5,top:o.top-5,width:o.width+10,height:o.height+10,boxShadow:"0 0 0 9999px rgba(13,17,23,0.82)",borderRadius:10,zIndex:10001,pointerEvents:"none",outline:"2px solid var(--violet)",outlineOffset:1,transition:"left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease"}}):e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(13,17,23,0.82)",pointerEvents:"none"}}),e.jsxs("div",{className:"tour-tooltip",style:{...j,zIndex:10002},children:[e.jsx("div",{className:"tour-tooltip-title",children:h.title}),e.jsx("div",{className:"tour-tooltip-body",children:h.body}),e.jsxs("div",{className:"tour-tooltip-footer",children:[e.jsxs("span",{className:"tour-progress",children:[t+1," / ",S]}),e.jsxs("div",{className:"tour-btn-row",children:[t>0&&e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:n,children:"Back"}),e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:l,children:"Skip"}),w?e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:l,children:"Done"}):e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:r,children:"Next →"})]})]})]})]})}const ut=["All","Sessions","Standups","Build states","Handoffs","Reports","Vault","Other"];function ge(t){const a=(t??"").toUpperCase();return a.startsWith("SESSION")?"Sessions":a.startsWith("STANDUP")?"Standups":a.includes("BUILD_STATE")||a.includes("BUILD STATE")?"Build states":a.startsWith("HANDOFF")?"Handoffs":a.startsWith("REPORT")?"Reports":a.includes("VAULT KEY")||a.startsWith("VAULT")?"Vault":"Other"}function mt(t){if(!t)return"";const a=t.split(`
`).map(r=>r.trim()).filter(Boolean);for(const r of a)if(/^(STATUS|NEXT|WORKING ON|DONE|IN PROGRESS|TASK)/i.test(r))return r;return a[0]??""}function ht({call:t,onHelp:a}){const[r,n]=s.useState([]),[l,p]=s.useState([]),[o,m]=s.useState(!1),[h,S]=s.useState(null),[w,j]=s.useState(""),[R,L]=s.useState(""),[v,T]=s.useState("All"),[C,A]=s.useState(null),[y,d]=$e(2500),c=s.useCallback(async()=>{m(!0),S(null);const{status:i,data:u}=await t("GET","/brain/cards?limit=50").catch(()=>({status:0,data:null}));m(!1),i===200?n(Array.isArray(u)?u:(u==null?void 0:u.cards)??[]):S(`HTTP ${i}`)},[t]);s.useEffect(()=>{c()},[c]),s.useEffect(()=>{const i=setTimeout(()=>L(w.trim()),300);return()=>clearTimeout(i)},[w]),s.useEffect(()=>{let i=!0;if(!R){p([]);return}return(async()=>{const{status:u,data:N}=await t("GET",`/brain/cards?title=${encodeURIComponent(R)}`).catch(()=>({status:0,data:null}));!i||u!==200||p(Array.isArray(N)?N:(N==null?void 0:N.cards)??[])})(),()=>{i=!1}},[t,R]);const k=s.useMemo(()=>{const i=new Map;for(const u of[...r,...l]){const N=u.id??u.title;N!=null&&!i.has(N)&&i.set(N,u)}return[...i.values()].sort((u,N)=>new Date(N.updated_at??N.created_at??N.saved_at??0)-new Date(u.updated_at??u.created_at??u.saved_at??0))},[r,l]),f=s.useMemo(()=>{const i=new Set;for(const u of k)u.project&&i.add(u.project);return[...i].sort((u,N)=>u.localeCompare(N))},[k]),z=v==="All"?"All":le(v),$=s.useMemo(()=>{const i=R.toLowerCase();return k.filter(u=>{if(z!=="All"&&(u.project??"")!==z)return!1;if(i){const N=`${u.title??""} ${u.project??""} ${u.content??""}`.toLowerCase(),P=u.project&&Re(u.project,u.project,i);if(!N.includes(i)&&!P)return!1}return!0})},[k,z,R]),F=async i=>{var U;A({card:i,full:null,loading:!0,err:null});const u=i.id;let N=u!=null?await t("GET",`/brain/cards/${encodeURIComponent(u)}`).catch(()=>({status:0,data:null})):{status:0,data:null};(N.status!==200||!N.data)&&(N=await t("GET",`/brain/cards?title=${encodeURIComponent(i.title??"")}`).catch(()=>({status:0,data:null})));let P=null;if(N.status===200&&N.data){const W=Array.isArray(N.data)?N.data:((U=N.data)==null?void 0:U.cards)??[N.data];P=W.find(G=>i.id!=null&&G.id===i.id||G.title===i.title)??W[0]??null}A(W=>W&&W.card===i?{card:i,full:P,loading:!1,err:P?null:"Could not load full card"}:W)},H=()=>A(null),D=async i=>{const u=await be(i??"");y(u?"Card body copied":"Copy failed — clipboard blocked",u)},b=i=>i==="answered"||i==="complete"?"green":i==="blocked"?"red":"amber";return e.jsxs("div",{className:"full-tab-panel","data-tour":"cardlookup-panel",children:[e.jsxs(ce,{label:"Card Lookup",badge:`${$.length}/${k.length}`,badgeClass:"violet",style:{flex:1,minHeight:0},refreshing:o,onHelp:a,children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search title, project, content…",value:w,onChange:i=>j(i.target.value)}),e.jsxs("select",{className:"lib-select",value:v,onChange:i=>T(i.target.value),children:[e.jsx("option",{value:"All",children:"All projects"}),f.map(i=>e.jsx("option",{value:i,children:i},i))]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:c,disabled:o,children:o?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),h&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:h}),e.jsx("div",{className:"lib-count-row",children:o&&k.length===0?"Loading…":`Showing ${$.length} of ${k.length} card${k.length!==1?"s":""}`}),!o&&!h&&$.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No cards found"}),!C&&$.map((i,u)=>{const N=Ce(i.content),P=i.updated_at??i.created_at??i.saved_at;return e.jsxs("div",{className:"lib-card-row",onClick:()=>F(i),children:[e.jsx("div",{className:"lib-card-title",children:i.title}),e.jsxs("div",{className:"lib-card-meta",children:[i.project&&e.jsx("span",{className:"tag",children:i.project}),N&&e.jsx("span",{className:`tag ${b(N)}`,children:N}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(P)})]}),i.content&&e.jsx("div",{className:"lib-card-preview",children:i.content})]},i.id??i.title??u)}),C&&(()=>{const i=C.full??C.card,u=Ce(i.content);return e.jsxs("div",{className:"lib-card-expanded",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[e.jsx("span",{style:{fontWeight:700,fontSize:14,color:"var(--heading)",flex:1,minWidth:0},children:i.title}),C.loading&&e.jsx("span",{className:"spinner"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:H,children:"← Back"})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginBottom:10,flexWrap:"wrap",alignItems:"center"},children:[i.project&&e.jsx("span",{className:"tag",children:i.project}),u&&e.jsx("span",{className:`tag ${b(u)}`,children:u}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:Y(i.updated_at??i.created_at??i.saved_at)})]}),C.err&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:C.err}),e.jsx("pre",{className:"lib-card-full-content",children:i.content??""}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10},children:[e.jsx("button",{className:"btn-sm btn-primary",onClick:()=>D(i.content),children:"Copy card body"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:H,children:"Close"})]})]})})()]}),d]})}function xt({call:t}){const[a,r]=s.useState("cards"),[n,l]=s.useState([]),[p,o]=s.useState(!1),[m,h]=s.useState(null),[S,w]=s.useState([]),[j,R]=s.useState(""),[L,v]=s.useState("All"),[T,C]=s.useState("All"),[A,y]=s.useState(null),d=s.useCallback(async()=>{const{status:b,data:i}=await t("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));b===200&&w(Array.isArray(i)?i:(i==null?void 0:i.logs)??[])},[t]),c=s.useCallback(async()=>{o(!0),h(null);const{status:b,data:i}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(o(!1),b===200){const u=Array.isArray(i)?i:(i==null?void 0:i.cards)??[];u.sort((N,P)=>new Date(P.updated_at??P.saved_at??0)-new Date(N.updated_at??N.saved_at??0)),l(u)}else{const u=i==null?void 0:i.detail,N=u?`: ${Array.isArray(u)?u.map(P=>P.msg).join(", "):u}`:"";h(`HTTP ${b}${N}`)}},[t]);s.useEffect(()=>{c(),d()},[]);const k=()=>{y(null),c(),d()},f=s.useMemo(()=>{const b={};for(const i of n){const u=i.project??"—";b[u]=(b[u]??0)+1}return Object.entries(b).sort((i,u)=>i[0].localeCompare(u[0]))},[n]),z=s.useMemo(()=>{const b=j.trim().toLowerCase();return n.filter(i=>!(L!=="All"&&(i.project??"—")!==L||T!=="All"&&ge(i.title)!==T||b&&!`${i.title??""} ${i.project??""} ${i.content??""}`.toLowerCase().includes(b)))},[n,L,T,j]),$=z.slice(0,150),F=s.useMemo(()=>{const b=u=>{const N=(u.title??"").toUpperCase();return N.startsWith("SESSION")||N.startsWith("STANDUP")||N.includes("BUILD_STATE")||N.includes("BUILD STATE")},i={};for(const u of n.filter(b)){const N=u.project??"—";(!i[N]||new Date(u.updated_at??u.saved_at??0)>new Date(i[N].updated_at??i[N].saved_at??0))&&(i[N]=u)}return Object.values(i).sort((u,N)=>new Date(N.updated_at??N.saved_at??0)-new Date(u.updated_at??u.saved_at??0))},[n]),H=b=>y(i=>i===b?null:b),D=b=>S.filter(i=>i.project===b).slice(0,8);return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("button",{className:`lib-mode-btn${a==="cards"?" active":""}`,onClick:()=>r("cards"),children:"🔎 All cards"}),e.jsx("button",{className:`lib-mode-btn${a==="board"?" active":""}`,onClick:()=>r("board"),children:"📋 Sessions board"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:k,disabled:p,children:p?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),m&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:m}),a==="cards"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search title, project, content…",value:j,onChange:b=>R(b.target.value)}),e.jsxs("select",{className:"lib-select",value:L,onChange:b=>v(b.target.value),children:[e.jsxs("option",{value:"All",children:["All projects (",n.length,")"]}),f.map(([b,i])=>e.jsxs("option",{value:b,children:[b," (",i,")"]},b))]}),e.jsx("select",{className:"lib-select",value:T,onChange:b=>C(b.target.value),children:ut.map(b=>e.jsx("option",{value:b,children:b},b))})]}),e.jsx("div",{className:"lib-count-row",children:p?"Loading…":`Showing ${$.length} of ${z.length} card${z.length!==1?"s":""}${z.length>150?" (capped at 150)":""}`}),!p&&!m&&$.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No cards found"}),$.map(b=>{const i=b.id??b.title??"",u=A===i,N=b.updated_at??b.saved_at;return e.jsxs("div",{className:"lib-card-row",onClick:()=>H(i),children:[e.jsx("div",{className:"lib-card-title",title:b.title,children:b.title??"(no title)"}),e.jsxs("div",{className:"lib-card-meta",children:[b.project&&e.jsx("span",{className:"tag",children:b.project}),e.jsx("span",{className:"tag dim",children:ge(b.title)}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(N)})]}),!u&&e.jsx("div",{className:"lib-card-preview",children:b.content??""}),u&&e.jsxs("div",{className:"lib-card-expanded",onClick:P=>P.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:b.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",b.id??"—"," · Saved: ",b.saved_at?new Date(b.saved_at).toLocaleString():"—"," · Updated: ",b.updated_at?new Date(b.updated_at).toLocaleString():"—"]}),b.project&&e.jsxs("div",{className:"lib-logs-section",children:[e.jsxs("div",{className:"lib-logs-title",children:["Recent logs for ",b.project]}),D(b.project).length===0?e.jsx("div",{className:"muted-txt",children:"No logs"}):D(b.project).map((P,U)=>e.jsx("div",{className:"lib-log-row",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[e.jsx("span",{style:{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text-dim)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:P.content??P.summary??""}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:Y(P.logged_at??P.timestamp??P.created_at)})]})},P.id??U))]})]})]},i)})]}),a==="board"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lib-board-legend",children:"Latest session/standup per lane — your live map of what every chat is working on."}),!p&&F.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No session cards found"}),e.jsx("div",{className:"lib-board-grid",children:F.map(b=>{const i=b.id??b.title??"",u=A===i,N=b.updated_at??b.saved_at,P=mt(b.content??"");return e.jsxs("div",{className:"lib-board-card",onClick:()=>H(i),children:[e.jsx("div",{className:"lib-board-proj",children:b.project??"—"}),e.jsx("div",{className:"lib-board-title",title:b.title,children:b.title??"(no title)"}),e.jsx("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:6},children:e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:Y(N)})}),!u&&e.jsx("div",{className:"lib-board-status",children:P}),u&&e.jsxs("div",{className:"lib-board-expanded",onClick:U=>U.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:b.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",b.id??"—"," · ",b.saved_at?new Date(b.saved_at).toLocaleString():"—"]})]})]},i)})})]})]})}const gt=["on track","at risk","blocked"];function bt(t){return t==="on track"?"green":t==="blocked"?"red":"amber"}function ft(t){const a=n=>de(t.content,n),r=parseFloat(String(a("PCT")).replace(/[^0-9.]/g,""));return{card:t,id:t.id??t.title??"",name:(t.title??"").replace(/^PROGRESS\s*→\s*/,"").trim()||"(unnamed)",pct:Number.isFinite(r)?Math.max(0,Math.min(100,r)):0,status:(a("STATUS")||"on track").toLowerCase(),phase:a("PHASE"),now:a("NOW"),next:a("NEXT"),blockedOn:a("BLOCKED_ON"),updated:a("UPDATED")||oe(t)}}function vt({call:t,onCelebrate:a}){const[r,n]=s.useState([]),[l,p]=s.useState(!1),[o,m]=s.useState(null),[h,S]=s.useState(""),[w,j]=s.useState(null),[R,L]=s.useState("pct"),[v,T]=s.useState(null),C=s.useCallback(async()=>{p(!0),m(null);const{status:c,data:k}=await t("GET","/brain/cards?title=PROGRESS&limit=200").catch(()=>({status:0,data:null}));if(p(!1),c===200){const f=Array.isArray(k)?k:(k==null?void 0:k.cards)??[];n(f.filter(z=>(z.title??"").startsWith("PROGRESS → ")))}else{const f=k==null?void 0:k.detail,z=f?`: ${Array.isArray(f)?f.map($=>$.msg).join(", "):f}`:"";m(`HTTP ${c}${z}`)}},[t]);s.useEffect(()=>{C();const c=setInterval(C,6e4);return()=>clearInterval(c)},[C]);const A=s.useMemo(()=>{const c=new Set;return r.filter(k=>c.has(k.title)?!1:(c.add(k.title),!0)).map(ft)},[r]),y=s.useMemo(()=>({overall:A.length?Math.round(A.reduce((c,k)=>c+k.pct,0)/A.length):0,products:A.length,onTrack:A.filter(c=>c.status==="on track").length,blocked:A.filter(c=>c.status==="blocked").length}),[A]);s.useEffect(()=>{if(!A.length)return;const c=y.overall;let k=null;try{const f=localStorage.getItem(Se);k=f==null?null:Number(f)}catch{}k!=null&&!Number.isNaN(k)&&[25,50,75,100].some(f=>k<f&&c>=f)&&(a==null||a());try{localStorage.setItem(Se,String(c))}catch{}},[A.length,y.overall]);const d=s.useMemo(()=>{const c=h.trim().toLowerCase(),k=A.filter(f=>!(w&&f.status!==w||c&&!`${f.name} ${f.phase} ${f.now} ${f.next} ${f.blockedOn}`.toLowerCase().includes(c)));return k.sort(R==="name"?(f,z)=>f.name.localeCompare(z.name):(f,z)=>z.pct-f.pct||f.name.localeCompare(z.name)),k},[A,h,w,R]);return e.jsxs("div",{children:[e.jsxs("div",{className:"prog-tiles",children:[e.jsxs("div",{className:"prog-tile",children:[e.jsxs("div",{className:"prog-tile-val",children:[y.overall,"%"]}),e.jsx("div",{className:"prog-tile-lbl",children:"Overall"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val",children:y.products}),e.jsx("div",{className:"prog-tile-lbl",children:"Products"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val green",children:y.onTrack}),e.jsx("div",{className:"prog-tile-lbl",children:"On track"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val red",children:y.blocked}),e.jsx("div",{className:"prog-tile-lbl",children:"Blocked"})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"📈 Progress"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:C,disabled:l,children:l?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search product, phase, now, next…",value:h,onChange:c=>S(c.target.value)}),gt.map(c=>e.jsx("button",{className:`prog-chip${w===c?" active":""}`,onClick:()=>j(k=>k===c?null:c),children:c},c)),e.jsxs("button",{className:"prog-chip",onClick:()=>L(c=>c==="pct"?"name":"pct"),children:["Sort: ",R==="pct"?"% desc":"name"]})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:o}),e.jsx("div",{className:"lib-count-row",children:l&&A.length===0?"Loading…":`Showing ${d.length} of ${A.length} product${A.length!==1?"s":""} · auto-refresh 60s`}),!l&&!o&&A.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"First nightly run is 12:36 AM."}),d.map(c=>{const k=v===c.id,f=bt(c.status);return e.jsxs("div",{className:"prog-row",onClick:()=>T(z=>z===c.id?null:c.id),children:[e.jsxs("div",{className:"prog-row-head",children:[e.jsx("div",{className:"prog-name",title:c.name,children:c.name}),e.jsx("div",{style:{color:"var(--text-dim)"},children:c.phase||"—"}),e.jsx("div",{className:"prog-track",children:e.jsx("div",{className:`prog-fill ${f}`,style:{width:`${c.pct}%`}})}),e.jsxs("div",{style:{color:"var(--heading)",fontWeight:600},children:[Math.round(c.pct),"%"]}),e.jsx("div",{children:e.jsx("span",{className:`tag ${f}`,children:c.status})})]}),e.jsxs("div",{className:"prog-line",children:[c.now&&e.jsxs(e.Fragment,{children:["NOW: ",c.now," "]}),c.next&&e.jsxs(e.Fragment,{children:["· NEXT: ",c.next," "]}),c.blockedOn&&c.blockedOn.toLowerCase()!=="none"&&e.jsxs(e.Fragment,{children:["· BLOCKED_ON: ",c.blockedOn," "]}),c.updated&&e.jsxs(e.Fragment,{children:["· Updated ",Y(c.updated)]})]}),k&&e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:8},onClick:z=>z.stopPropagation(),children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:c.card.title}),e.jsx("div",{className:"lib-card-full-content",children:c.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",c.card.id??"—"," · Updated: ",oe(c.card)?new Date(oe(c.card)).toLocaleString():"—"]})]})]},c.id)})]})]})}const yt=["result","question","blocked"],jt=["open","answered","all"];function wt(){try{const t=(window.location.hash||"").replace(/^#/,""),a=t.includes("?")?t.slice(t.indexOf("?")+1):t,r=new URLSearchParams(a);return{to:r.get("to")??"",from:r.get("from")??""}}catch{return{to:"",from:""}}}function St(t){const a=t.title??"";return a.startsWith("SESSION")||a.startsWith("REPORT →")||(t.content??"").includes("FROM CCC")}function de(t,a){const r=new RegExp(`^\\s*${a}:\\s*(.+)$`,"mi").exec(t??"");return r?r[1].trim():""}function kt(t){if(t.project)return t.project;const a=t.title??"";return a.startsWith("REPORT →")&&a.slice(8).split(":")[0].trim()||"—"}function Nt(t){const a=de(t.content,"FROM CCC");if(a)return a;const r=t.title??"";if(r.startsWith("REPORT →")){const n=r.split(":").slice(1).join(":").trim(),l=n.lastIndexOf(" — ");return l>=0?n.slice(l+3).trim():n}return r}function Ct(t){return de(t.content,"TYPE")||ge(t.title)}function Tt(t){const a=de(t.content,"STATUS");return a?a.split(/\s+/)[0].toLowerCase():"open"}function At(t){return t==="answered"?"green":t==="blocked"?"red":"amber"}function oe(t){return t.updated_at??t.created_at??t.saved_at}async function be(t){try{return await navigator.clipboard.writeText(t),!0}catch{try{const a=document.createElement("textarea");a.value=t,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const r=document.execCommand("copy");return document.body.removeChild(a),r}catch{return!1}}}function zt({call:t}){const a=s.useMemo(()=>wt(),[]),[r,n]=s.useState(a.to),[l,p]=s.useState(a.from),[o,m]=s.useState("result"),[h,S]=s.useState(""),[w,j]=s.useState(null),[R,L]=s.useState(!1),[v,T]=s.useState([]),[C,A]=s.useState(!1),[y,d]=s.useState(null),[c,k]=s.useState("All"),[f,z]=s.useState("all"),[$,F]=s.useState(""),[H,D]=s.useState(null),[b,i]=s.useState(null),u=s.useRef(null),N=s.useCallback((x,g=!0)=>{i({msg:x,ok:g}),u.current&&clearTimeout(u.current),u.current=setTimeout(()=>i(null),3e3)},[]);s.useEffect(()=>()=>{u.current&&clearTimeout(u.current)},[]);const P=s.useCallback(async()=>{A(!0),d(null);const{status:x,data:g}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(A(!1),x===200){const E=Array.isArray(g)?g:(g==null?void 0:g.cards)??[];T(E)}else{const E=g==null?void 0:g.detail,I=E?`: ${Array.isArray(E)?E.map(_=>_.msg).join(", "):E}`:"";d(`HTTP ${x}${I}`)}},[t]);s.useEffect(()=>{P();const x=setInterval(P,3e4);return()=>clearInterval(x)},[P]);const U=s.useMemo(()=>{const x=new Set;for(const g of v)g.project&&x.add(g.project);return[...x].sort((g,E)=>g.localeCompare(E))},[v]),W=s.useMemo(()=>v.filter(St).map(x=>({card:x,id:x.id??x.title??"",lane:kt(x),task:Nt(x),type:Ct(x),status:Tt(x),ts:oe(x)})).sort((x,g)=>new Date(g.ts??0)-new Date(x.ts??0)),[v]),G=s.useMemo(()=>[...new Set(W.map(x=>x.lane))].sort((x,g)=>x.localeCompare(g)),[W]),q=s.useMemo(()=>{const x=$.trim().toLowerCase();return W.filter(g=>{if(c!=="All"&&g.lane!==c||f!=="all"&&g.status!==f)return!1;if(x){const E=`${g.card.title??""} ${g.lane} ${g.task} ${g.card.content??""}`.toLowerCase(),I=(ae[g.lane]??[]).some(_=>_.toLowerCase().includes(x));if(!E.includes(x)&&!I)return!1}return!0})},[W,c,f,$]),M=async x=>{x.preventDefault();const g=le(r),E=l.trim(),I=h.trim(),_=[!g&&"To SC",!E&&"From / task",!I&&"Message"].filter(Boolean);if(_.length){j(`Required: ${_.join(", ")}`);return}j(null),L(!0);const{status:V,data:ee}=await t("POST","/brain/cards",{title:`REPORT → ${g}: ${o} — ${E}`,project:g,content:`FROM CCC: ${E}
TYPE: ${o}

${I}

STATUS: open
CREATED: ${new Date().toISOString()}`}).catch(()=>({status:0,data:null}));if(L(!1),V===200||V===201)N(`Sent to ${g}`,!0),S(""),P();else{const X=ee==null?void 0:ee.detail,O=X?`: ${Array.isArray(X)?X.map(B=>B.msg).join(", "):X}`:"";j(`Send failed — HTTP ${V}${O}`)}},K=async x=>{const g=(x.card.content??"").slice(0,500),E=`Resume CCC task "${x.task}" for ${x.lane}. Last status: ${x.status}.

${g}`,I=await be(E);N(I?"Copied — paste into a new Claude-in-Chrome tab":"Copy failed — clipboard blocked",I)};return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"ccc-section-title",children:["📡 Relay ",e.jsx("span",{className:"ccc-section-sub",children:"Claude-in-Chrome → SC report"})]}),e.jsxs("form",{onSubmit:M,className:"ccc-form",children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"To SC (lane slug)",list:"ccc-lane-list",value:r,onChange:x=>n(x.target.value)}),e.jsxs("datalist",{id:"ccc-lane-list",children:[U.map(x=>e.jsx("option",{value:x},x)),Object.entries(ae).flatMap(([x,g])=>g.map(E=>e.jsx("option",{value:E},`${x}-${E}`)))]}),e.jsx("input",{className:"lib-search",placeholder:"From / task",value:l,onChange:x=>p(x.target.value)}),e.jsx("select",{className:"lib-select",value:o,onChange:x=>m(x.target.value),children:yt.map(x=>e.jsx("option",{value:x,children:x},x))})]}),e.jsx("textarea",{className:"lib-search ccc-textarea",placeholder:"Message",rows:5,value:h,onChange:x=>S(x.target.value)}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:8},children:[e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:R,children:R?e.jsx("span",{className:"spinner"}):"Send"}),w&&e.jsx("span",{className:"error-txt",children:w})]})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"🧭 CCC Sessions"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:P,disabled:C,children:C?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search lane, task, content…",value:$,onChange:x=>F(x.target.value)}),e.jsxs("select",{className:"lib-select",value:c,onChange:x=>k(x.target.value),children:[e.jsx("option",{value:"All",children:"All lanes"}),G.map(x=>e.jsx("option",{value:x,children:x},x))]}),e.jsx("select",{className:"lib-select",value:f,onChange:x=>z(x.target.value),children:jt.map(x=>e.jsx("option",{value:x,children:x},x))})]}),y&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:y}),e.jsx("div",{className:"lib-count-row",children:C&&W.length===0?"Loading…":`Showing ${q.length} of ${W.length} CCC card${W.length!==1?"s":""} · auto-refresh 30s`}),!C&&!y&&q.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No CCC sessions found"}),q.length>0&&e.jsx("div",{className:"ccc-table-wrap",children:e.jsxs("table",{className:"ccc-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Lane"}),e.jsx("th",{children:"Task"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Last update"}),e.jsx("th",{})]})}),e.jsx("tbody",{children:q.map(x=>{const g=H===x.id;return[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("span",{className:"tag",children:x.lane})}),e.jsx("td",{className:"ccc-task",title:x.card.title,children:x.task}),e.jsx("td",{children:e.jsx("span",{className:"tag dim",children:x.type})}),e.jsx("td",{children:e.jsx("span",{className:`tag ${At(x.status)}`,children:x.status})}),e.jsx("td",{style:{color:"var(--text-dim)",whiteSpace:"nowrap"},title:x.ts?new Date(x.ts).toLocaleString():"",children:Y(x.ts)}),e.jsxs("td",{style:{whiteSpace:"nowrap",textAlign:"right"},children:[e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>D(E=>E===x.id?null:x.id),children:g?"Hide":"View"})," ",e.jsx("button",{className:"btn-sm btn-cyan",onClick:()=>K(x),children:"Continue"})]})]},x.id),g&&e.jsx("tr",{children:e.jsx("td",{colSpan:6,children:e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:0},children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:x.card.title??"(no title)"}),e.jsx("div",{className:"lib-card-full-content",children:x.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",x.card.id??"—"," · Updated: ",x.ts?new Date(x.ts).toLocaleString():"—"]})]})})},`${x.id}-x`)]})})]})})]}),b&&e.jsxs("div",{className:`ccc-toast ${b.ok?"green":"red"}`,children:[b.ok?"✓ ":"✗ ",b.msg]})]})}const Et=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Rt({shot:t}){const a=s.useRef(null),r=s.useRef(null),[n,l]=s.useState(!1);return s.useEffect(()=>{t&&(Et()||l(!0))},[t]),s.useEffect(()=>{if(!n)return;const p=a.current;if(!p)return;const o=p.getContext("2d"),m=Math.min(window.devicePixelRatio||1,2),h=window.innerWidth,S=window.innerHeight;p.width=h*m,p.height=S*m,o.scale(m,m);const w=["#7C6CF0","#D9A441","#3FB950","#4A90D9","#E6EDF3","#F2C94C"],j=[];[{x:h*.5,y:S*.32},{x:h*.2,y:S*.45},{x:h*.8,y:S*.45}].forEach(C=>{for(let A=0;A<45;A++){const y=-Math.PI/2+(Math.random()-.5)*Math.PI*.9,d=6+Math.random()*8;j.push({x:C.x,y:C.y,vx:Math.cos(y)*d,vy:Math.sin(y)*d,w:5+Math.random()*5,h:8+Math.random()*6,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.3,c:w[Math.random()*w.length|0]})}});const L=performance.now(),v=2200,T=C=>{const A=C-L;o.clearRect(0,0,h,S);const y=A>v-600?Math.max(0,(v-A)/600):1;o.globalAlpha=y,j.forEach(d=>{d.vy+=.28,d.vx*=.985,d.vy*=.985,d.x+=d.vx,d.y+=d.vy,d.r+=d.vr,o.save(),o.translate(d.x,d.y),o.rotate(d.r),o.fillStyle=d.c,o.fillRect(-d.w/2,-d.h/2,d.w,d.h*Math.abs(Math.cos(d.r*1.7))+1),o.restore()}),A<v?r.current=requestAnimationFrame(T):l(!1)};return r.current=requestAnimationFrame(T),()=>{r.current&&cancelAnimationFrame(r.current)}},[n,t]),n?e.jsx("canvas",{ref:a,className:"confetti-canvas","aria-hidden":"true"}):null}function fe(t,a){const r=(a==null?void 0:a.error)??(a==null?void 0:a.detail)??(a==null?void 0:a.message),n=r?`: ${Array.isArray(r)?r.map(l=>(l==null?void 0:l.msg)??String(l)).join(", "):typeof r=="string"?r:JSON.stringify(r)}`:"";return`HTTP ${t}${n}`}function $e(t=4e3){const[a,r]=s.useState(null),n=s.useRef(null),l=s.useCallback((o,m=!0)=>{r({msg:o,ok:m}),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>r(null),t)},[t]);s.useEffect(()=>()=>{n.current&&clearTimeout(n.current)},[]);const p=a?e.jsxs("div",{className:`ccc-toast ${a.ok?"green":"red"}`,children:[a.ok?"✓ ":"✗ ",a.msg]}):null;return[l,p]}const Oe=t=>typeof t=="string"?t:(t==null?void 0:t.lane)??(t==null?void 0:t.project)??(t==null?void 0:t.slug)??"",Lt=t=>{if(typeof t=="string")return t;const a=Oe(t);return t!=null&&t.reason?`${a} (${t.reason})`:a};function $t({call:t}){const[a,r]=s.useState([]),[n,l]=s.useState([]),[p,o]=s.useState(""),[m,h]=s.useState(null),[S,w]=s.useState(!1),[j,R]=s.useState(()=>{try{return JSON.parse(sessionStorage.getItem(ke)||"[]")}catch{return[]}}),[L,v]=$e(5e3);s.useEffect(()=>{let y=!0;return(async()=>{const{status:d,data:c}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(!y||d!==200)return;const k=Array.isArray(c)?c:(c==null?void 0:c.cards)??[],f=new Set(k.map(z=>(z.project??"").trim()).filter(Boolean));r([...f].sort((z,$)=>z.localeCompare($)))})(),()=>{y=!1}},[t]);const T=y=>{h(null),l(d=>d.includes(y)?d.filter(c=>c!==y):[...d,y])},C=()=>{const y=le(p.trim());y&&(h(null),l(d=>d.includes(y)?d:[...d,y]),a.includes(y)||r(d=>[...d,y].sort((c,k)=>c.localeCompare(k))),o(""))},A=async()=>{if(n.length===0){h("Pick at least one lane to nudge.");return}h(null),w(!0);const{status:y,data:d}=await t("POST","/brain/nudge",{lanes:n}).catch(()=>({status:0,data:null}));if(w(!1),y>=200&&y<300&&!(d!=null&&d.error)){const c=(d==null?void 0:d.nudged)??(d==null?void 0:d.lanes)??(d==null?void 0:d.sent)??null,k=(d==null?void 0:d.skipped)??[],f=Array.isArray(c)?c.map(Oe).filter(Boolean):n,z=Array.isArray(k)?k.map(Lt).filter(Boolean):[],$=`Nudged: ${f.length?f.join(", "):"none"}${z.length?` · Skipped: ${z.join(", ")}`:""}`;L($,f.length>0);const F=new Date().toISOString();R(H=>{const D=[...f.map(b=>({lane:b,ts:F})),...H].slice(0,30);try{sessionStorage.setItem(ke,JSON.stringify(D))}catch{}return D}),l([])}else L(`Nudge failed — ${fe(y,d)}`,!1)};return e.jsxs("div",{className:"nudge-box",children:[e.jsxs("div",{className:"ccc-section-title",style:{marginBottom:2},children:["📣 Nudge SC ",e.jsx("span",{className:"ccc-section-sub",children:"immediate reply-only mailbox check"})]}),e.jsxs("div",{className:"nudge-chips",children:[a.length===0&&e.jsx("span",{className:"muted-txt",children:"Loading lanes…"}),a.map(y=>e.jsx("button",{type:"button",className:`nudge-chip${n.includes(y)?" on":""}`,onClick:()=>T(y),"aria-pressed":n.includes(y),children:y},y))]}),e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("input",{className:"compose-input",style:{flex:"1 1 180px"},list:"nudge-lane-list",placeholder:"Other lane slug…",value:p,onChange:y=>o(y.target.value),onKeyDown:y=>{y.key==="Enter"&&(y.preventDefault(),C())}}),e.jsxs("datalist",{id:"nudge-lane-list",children:[a.map(y=>e.jsx("option",{value:y},y)),Object.entries(ae).flatMap(([y,d])=>d.map(c=>e.jsx("option",{value:c},`${y}-${c}`)))]}),e.jsx("button",{type:"button",className:"btn-sm btn-secondary",onClick:C,children:"+ Add"}),e.jsx("button",{type:"button",className:"btn-sm btn-primary",onClick:A,disabled:S,children:S?e.jsx("span",{className:"spinner"}):`Nudge — check & reply now${n.length?` (${n.length})`:""}`})]}),m&&e.jsx("div",{className:"error-txt",style:{marginTop:6},children:m}),j.length>0&&e.jsx("div",{className:"nudge-log",children:j.map((y,d)=>e.jsxs("div",{children:["nudged ",y.lane," — ",new Date(y.ts).toLocaleTimeString()]},`${y.lane}-${y.ts}-${d}`))}),v]})}function Ot(t,a){var S;if(typeof t=="string")return{key:`s${a}`,label:t,kind:"",project:"",id:""};const r=/^memory\s+[0-9a-f-]{8,}/i.test(t.title??""),n=t.kind??t.type??t.source??(t.memory||t.memory_id||r?"memory":t.title?"card":""),l=t.title??t.memory??t.text??t.content??t.snippet??JSON.stringify(t),p=t.project??((S=t.metadata)==null?void 0:S.project)??"",o=String(t.id??t.card_id??t.memory_id??""),m=o&&!String(l).includes(o)?o:"",h=typeof t.score=="number"?t.score:null;return{key:`${m||l}-${a}`,label:l,kind:n,project:p,id:m,score:h}}function ue(t,a){const r=[],n=/(\*\*[^*]+\*\*|`[^`]+`)/g;let l=0,p,o=0;for(;(p=n.exec(t))!==null;){p.index>l&&r.push(t.slice(l,p.index));const m=p[0];m.startsWith("**")?r.push(e.jsx("strong",{style:{color:"var(--heading)"},children:m.slice(2,-2)},`${a}-b${o++}`)):r.push(e.jsx("code",{style:{fontFamily:"var(--font-mono)",fontSize:12},children:m.slice(1,-1)},`${a}-c${o++}`)),l=p.index+m.length}return l<t.length&&r.push(t.slice(l)),r}function Pt({text:t}){const a=String(t??"").split(`
`);return e.jsx(e.Fragment,{children:a.map((r,n)=>{const l=r.match(/^(#{1,4})\s+(.*)$/);if(l)return e.jsx("div",{style:{fontWeight:700,color:"var(--heading)",fontSize:l[1].length<=1?15:14,margin:n?"10px 0 4px":"0 0 4px"},children:ue(l[2],n)},n);const p=r.match(/^\s*[-*•]\s+(.*)$/);return p?e.jsxs("div",{style:{paddingLeft:14,textIndent:-10},children:["• ",ue(p[1],n)]},n):r.trim()?e.jsx("div",{children:ue(r,n)},n):e.jsx("div",{style:{height:8}},n)})})}function It({call:t,onCelebrate:a}){const[r,n]=s.useState(""),[l,p]=s.useState(!1),[o,m]=s.useState(null),[h,S]=s.useState(null),[w,j]=s.useState(""),R=async()=>{const v=r.trim();if(!v){m("Type a question first.");return}if(l)return;m(null),p(!0),S(null),j(v);const{status:T,data:C}=await t("POST","/brain/ask",{question:v}).catch(()=>({status:0,data:null}));if(p(!1),T>=200&&T<300&&C&&!C.error){const A=C.answer??C.response??C.text??"",y=C.sources??C.citations??C.references??[];S({answer:A||"(no answer returned)",sources:Array.isArray(y)?y.map(Ot):[]}),A&&(a==null||a())}else C!=null&&C.error?m(typeof C.error=="string"?C.error:JSON.stringify(C.error)):m(fe(T,C))},L=v=>{v.key==="Enter"&&!v.shiftKey&&(v.preventDefault(),R())};return e.jsx("div",{className:"lib-wrap",children:e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"ccc-section-title",children:["🧠 Ask Brain ",e.jsx("span",{className:"ccc-section-sub",children:"answers from your cards + memories"})]}),e.jsx("textarea",{className:"lib-search ccc-textarea",rows:3,placeholder:"Ask anything about the Empire… (Enter to send, Shift+Enter for a new line)",value:r,onChange:v=>{n(v.target.value),o&&m(null)},onKeyDown:L}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:8},children:[e.jsx("button",{className:"btn-sm btn-primary",onClick:R,disabled:l,children:l?e.jsx("span",{className:"spinner"}):"Ask"}),l&&e.jsx("span",{className:"muted-txt",children:"Thinking through your Brain…"}),o&&e.jsx("span",{className:"error-txt",children:o})]}),h&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-count-row",style:{marginTop:14},children:["Q: ",w]}),e.jsx("div",{className:"ask-answer",style:{whiteSpace:"normal"},children:e.jsx(Pt,{text:h.answer})}),e.jsxs("div",{className:"ccc-section-title",style:{marginTop:14},children:["Sources ",e.jsxs("span",{className:"ccc-section-sub",children:[h.sources.length," cited"]})]}),h.sources.length===0&&e.jsx("div",{className:"muted-txt",children:"No sources returned."}),h.sources.map(v=>e.jsxs("div",{className:"ask-src",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,flexWrap:"wrap"},children:[v.kind&&e.jsx("span",{className:`tag ${v.kind==="memory"?"dim":"amber"}`,children:v.kind}),v.project&&e.jsx("span",{className:"tag",children:v.project}),v.id&&e.jsxs("span",{style:{color:"var(--text-dim)",fontFamily:"var(--font-mono)",fontSize:11},children:["#",v.id]}),v.score!=null&&e.jsx("span",{style:{color:"var(--text-dim)",fontSize:11,marginLeft:"auto"},children:v.score.toFixed(2)})]}),e.jsx("div",{style:{color:"var(--heading)",marginTop:3,maxHeight:60,overflow:"hidden"},children:v.label})]},v.key))]})]})})}const me=50;function _t(t,a){var m,h,S;const r=t.memory??t.text??t.content??t.data??"",n=t.tags??((m=t.metadata)==null?void 0:m.tags)??[],l=Array.isArray(n)?n:typeof n=="string"?n.split(",").map(w=>w.trim()).filter(Boolean):[],p=t.project??((h=t.metadata)==null?void 0:h.project)??"",o=t.created_at??t.updated_at??t.timestamp??((S=t.metadata)==null?void 0:S.created_at)??null;return{id:t.id??`m${a}`,text:typeof r=="string"?r:JSON.stringify(r),tags:l,project:p,ts:o}}function Bt({call:t}){const[a,r]=s.useState(""),[n,l]=s.useState(""),[p,o]=s.useState(""),[m,h]=s.useState(""),[S,w]=s.useState([]),[j,R]=s.useState(!1),[L,v]=s.useState(null),[T,C]=s.useState(me),[A,y]=s.useState([]);s.useEffect(()=>{const f=setTimeout(()=>o(a.trim()),400);return()=>clearTimeout(f)},[a]),s.useEffect(()=>{const f=setTimeout(()=>h(n.trim()),400);return()=>clearTimeout(f)},[n]);const d=s.useCallback(async()=>{R(!0),v(null);const f=`/brain/memories?q=${encodeURIComponent(p)}&project=${encodeURIComponent(m)}&limit=200`,{status:z,data:$}=await t("GET",f).catch(()=>({status:0,data:null}));if(R(!1),z===200&&!($!=null&&$.error)){const H=(Array.isArray($)?$:($==null?void 0:$.memories)??($==null?void 0:$.results)??($==null?void 0:$.items)??[]).map(_t).sort((D,b)=>new Date(b.ts??0)-new Date(D.ts??0));w(H),C(me),y(D=>[...new Set([...D,...H.map(b=>b.project).filter(Boolean)])].sort((b,i)=>b.localeCompare(i)))}else v($!=null&&$.error?String($.error):fe(z,$))},[t,p,m]);s.useEffect(()=>{d()},[d]);const c=s.useMemo(()=>{const f=a.trim().toLowerCase(),z=n.trim().toLowerCase();return S.filter($=>!(z&&!($.project??"").toLowerCase().includes(z)||f&&!`${$.text} ${$.tags.join(" ")} ${$.project}`.toLowerCase().includes(f)))},[S,a,n]),k=c.slice(0,T);return e.jsx("div",{className:"lib-wrap",children:e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"🗂️ Memories"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:d,disabled:j,children:j?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search memories…",value:a,onChange:f=>r(f.target.value)}),e.jsx("input",{className:"lib-search",style:{maxWidth:220},list:"mem-proj-list",placeholder:"Project (all)",value:n,onChange:f=>l(f.target.value)}),e.jsx("datalist",{id:"mem-proj-list",children:A.map(f=>e.jsx("option",{value:f},f))})]}),L&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:L}),e.jsx("div",{className:"lib-count-row",children:j&&S.length===0?"Loading…":`Showing ${k.length} of ${c.length} memor${c.length===1?"y":"ies"} · newest first`}),!j&&!L&&c.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:a.trim()?`No memories match "${a.trim()}"`:"No memories match"}),k.map(f=>e.jsxs("div",{className:"mem-row",children:[e.jsx("div",{className:"mem-text",children:f.text}),e.jsxs("div",{className:"mem-meta",children:[f.project&&e.jsx("span",{className:"tag",children:f.project}),f.tags.map(z=>e.jsx("span",{className:"tag dim",children:z},z)),e.jsx("span",{style:{marginLeft:"auto"},children:f.ts?new Date(f.ts).toLocaleString():"—"})]})]},f.id)),c.length>T&&e.jsx("div",{style:{textAlign:"center",marginTop:10},children:e.jsxs("button",{className:"btn-sm btn-secondary",onClick:()=>C(f=>f+me),children:["Load more (",c.length-T," left)"]})})]})})}function Dt({targetSection:t,onClearTarget:a,onStartTour:r}){const n=s.useRef({});return s.useEffect(()=>{if(!t)return;const l=n.current[t];l&&l.scrollIntoView({behavior:"smooth",block:"start"}),a==null||a()},[t]),e.jsxs("div",{style:{padding:"20px 20px 32px",maxWidth:680},children:[e.jsxs("div",{className:"help-tour-cta",children:[e.jsxs("div",{className:"help-tour-cta-text",children:[e.jsx("div",{className:"help-tour-cta-title",children:"👑 Interactive Tour"}),"A quick 1-minute walkthrough of every panel and control in the Cockpit."]}),e.jsx("button",{className:"btn-sm btn-primary",onClick:r,children:"Start the Tour"})]}),e.jsx("div",{style:{marginBottom:16,fontSize:11,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"var(--text-dim)"},children:"Quick Reference"}),Je.map(l=>e.jsxs("div",{className:"help-section",ref:p=>{n.current[l.id]=p},children:[e.jsx("div",{className:"help-section-h",children:l.title}),e.jsx("div",{className:"help-section-body",children:l.body})]},l.id)),e.jsxs("div",{className:"help-tips",children:[e.jsx("div",{className:"help-tips-title",children:"Tips"}),e.jsxs("div",{className:"help-tips-body",children:["Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.",`
`,"Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.",`
`,"Click the ? icon in any panel header to jump straight to that panel's help section."]})]})]})}function Ft(){const t=s.useRef(!1),a=Xe(),[r,n]=s.useState(()=>sessionStorage.getItem(re)??""),[l,p]=s.useState(!1),[o,m]=s.useState(null),[h,S]=s.useState(()=>/[?&#]to=/.test(window.location.hash||"")?"CCC":"Dashboard"),[w,j]=s.useState([]),[R,L]=s.useState(!1),[v,T]=s.useState(null),[C,A]=s.useState([]),[y,d]=s.useState(!1),[c,k]=s.useState(null),[f,z]=s.useState(!1),[$,F]=s.useState(0),[H,D]=s.useState(null),[b,i]=s.useState(0),u=s.useCallback(()=>i(O=>O+1),[]);s.useEffect(()=>{if(t.current)return;t.current=!0;const O=document.createElement("style");O.textContent=Qe,document.head.appendChild(O)},[]),s.useEffect(()=>{if(!r)return;let O=!1;try{O=!!localStorage.getItem(je)}catch{}if(!O){const B=setTimeout(()=>{F(0),z(!0)},1e3);return()=>clearTimeout(B)}},[r]);const N=s.useCallback(()=>{F(0),z(!0)},[]),P=s.useCallback(()=>{z(!1);try{localStorage.setItem(je,"1")}catch{}},[]),U=s.useCallback(()=>{F(O=>O>=Ne.length-1?(P(),O):O+1)},[P]),W=s.useCallback(()=>F(O=>Math.max(0,O-1)),[]),G=s.useCallback(O=>{D(O),S("Help")},[]),q=Ze(r),M=s.useCallback(async(O,B,J)=>{const Z=await q(O,B,J);return Z.status===401&&(sessionStorage.removeItem(re),n(""),p(!0)),Z},[q]);s.useEffect(()=>{if(!r){m(null);return}fetch(`${Ee}/health`).then(O=>O.json()).then(O=>m((O==null?void 0:O.status)==="ok")).catch(()=>m(!1))},[r]);const K=s.useCallback(async()=>{if(!r)return;L(!0),T(null);const{status:O,data:B}=await M("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(L(!1),O===200){const J=Array.isArray(B)?B:(B==null?void 0:B.items)??(B==null?void 0:B.cards)??[];j(J)}else T(`HTTP ${O}`)},[M,r]),x=s.useCallback(async()=>{if(!r)return;d(!0),k(null);const{status:O,data:B}=await M("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));d(!1),O===200?A(Array.isArray(B)?B:(B==null?void 0:B.logs)??[]):k(`HTTP ${O}`)},[M,r]);s.useEffect(()=>{r&&(K(),x())},[r,K,x]),s.useEffect(()=>{if(!r)return;const O=setInterval(K,3e4);return()=>clearInterval(O)},[r,K]),s.useEffect(()=>{if(!r)return;const O=setInterval(x,3e4);return()=>clearInterval(O)},[r,x]);const g=O=>{sessionStorage.setItem(re,O),n(O),p(!1)},E=()=>{sessionStorage.removeItem(re),n(""),p(!1)},I=o===!0?"var(--green)":o===!1?"var(--red)":"var(--amber)",_=o===!0?"Online":o===!1?"Offline":"Checking",V=w.filter(O=>!xe(O)).length,ee=V>0?`Approvals (${V})`:"Approvals",X=s.useMemo(()=>{const O=new Date;O.setHours(0,0,0,0);const B=Q=>{const pe=(Q.agent??"").toLowerCase(),te=(Q.content??"").toLowerCase();return pe==="mail_auto_responder"||te.includes("mail_auto_responder")||te.startsWith("mail_reply_")},J=C.find(B),Z=J?J.logged_at??J.timestamp??J.created_at:null,Pe=C.filter(Q=>{const pe=Q.content??"",te=Q.logged_at??Q.timestamp??Q.created_at;return pe.startsWith("mail_reply_")&&te&&new Date(te)>=O}).length,ve=Z?(Date.now()-new Date(Z).getTime())/6e4:1/0;return{status:ve<10?"green":ve<20?"amber":"red",lastRunTs:Z,todayCount:Pe}},[C]);return e.jsxs("div",{className:"kjle-root",children:[!r&&e.jsx(et,{onLogin:g,wrongKey:l}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("button",{className:"crown-btn",onClick:u,title:"Celebrate","aria-label":"Celebrate",children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(ne,{color:I,pulse:o===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:I},children:["GW ",_]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:a}),r&&e.jsx("button",{onClick:N,className:"btn-sm btn-secondary",style:{fontSize:11},title:"Replay the guided tour",children:"? Tour"}),r&&e.jsx("button",{onClick:E,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),r&&e.jsx("div",{className:"tabbar","data-tour":"tabbar",children:Ke.map(O=>e.jsx("button",{"data-tour":O==="Dashboard"?"tab-dashboard":void 0,className:`tab-btn${h===O?" active":""}`,onClick:()=>S(O),children:O==="Approvals"?ee:O},O))}),r&&e.jsx("div",{className:"tab-content",children:e.jsxs("div",{className:"tab-anim",children:[h==="Dashboard"&&e.jsx(at,{gwOk:o,waitingItems:w,waitingLoading:R,onRefreshWaiting:K,waitingErr:v,logs:C,logsLoading:y,call:M,onHelp:()=>G("Dashboard"),autoReplier:X}),h==="Approvals"&&e.jsx(st,{items:w,loading:R,onRefresh:K,err:v,call:M,onHelp:()=>G("Approvals")}),h==="Mail"&&e.jsx(rt,{call:M,onHelp:()=>G("Mail")}),h==="Activity"&&e.jsx(ot,{logs:C,loading:y,onRefresh:x,err:c,onHelp:()=>G("Activity")}),h==="Vault"&&e.jsx(it,{call:M,onHelp:()=>G("Vault")}),h==="Products"&&e.jsx(lt,{onHelp:()=>G("Products")}),h==="Commands"&&e.jsx(ct,{call:M,onHelp:()=>G("Commands")}),h==="Library"&&e.jsx(xt,{call:M}),h==="Card Lookup"&&e.jsx(ht,{call:M}),h==="CCC"&&e.jsx(zt,{call:M}),h==="Progress"&&e.jsx(vt,{call:M,onCelebrate:u}),h==="Ask Brain"&&e.jsx(It,{call:M,onCelebrate:u}),h==="Memories"&&e.jsx(Bt,{call:M}),h==="Help"&&e.jsx(Dt,{targetSection:H,onClearTarget:()=>D(null),onStartTour:N})]},h)}),e.jsx(Rt,{shot:b}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(ne,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]}),f&&r&&e.jsx(pt,{step:$,steps:Ne,onNext:U,onBack:W,onSkip:P,onTabChange:S})]})}he.createRoot(document.getElementById("root")).render(e.jsx(_e.StrictMode,{children:e.jsx(Ft,{})}));
