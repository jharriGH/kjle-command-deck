import{r as a,a as Oe,R as $e}from"./react-wGySg1uH.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const d of i)if(d.type==="childList")for(const o of d.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function s(i){const d={};return i.integrity&&(d.integrity=i.integrity),i.referrerPolicy&&(d.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?d.credentials="include":i.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function n(i){if(i.ep)return;i.ep=!0;const d=s(i);fetch(i.href,d)}})();var Ce={exports:{}},ie={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pe=a,Ie=Symbol.for("react.element"),_e=Symbol.for("react.fragment"),Be=Object.prototype.hasOwnProperty,De=Pe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Fe={key:!0,ref:!0,__self:!0,__source:!0};function Te(t,r,s){var n,i={},d=null,o=null;s!==void 0&&(d=""+s),r.key!==void 0&&(d=""+r.key),r.ref!==void 0&&(o=r.ref);for(n in r)Be.call(r,n)&&!Fe.hasOwnProperty(n)&&(i[n]=r[n]);if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return{$$typeof:Ie,type:t,key:d,ref:o,props:i,_owner:De.current}}ie.Fragment=_e;ie.jsx=Te;ie.jsxs=Te;Ce.exports=ie;var e=Ce.exports,ue={},ve=Oe;ue.createRoot=ve.createRoot,ue.hydrateRoot=ve.hydrateRoot;const Ae="https://kj-ai-gateway.onrender.com",se="gw_key",ye="kje_cockpit_tour_v1",re={"kje-mcp":["brain","kjbrain","kjb","jim-brain","jim_brain"],reel_estate_kit:["reelestatekit","rekz","rek"],iamstillhere:["iasy","iash","iamstillyours"],westcoaststylez:["wcstylez","stylez","wcsz"],avacallz:["ava","avacallz2","acz"],kjrouterz:["routerz"],rankenginez:["seo","rez"]},Me=Object.fromEntries(Object.entries(re).flatMap(([t,r])=>r.map(s=>[s.toLowerCase(),t])));function ge(t){const r=(t??"").trim();return r&&(Me[r.toLowerCase()]??r)}function He(t,r,s){const n=(s??"").trim().toLowerCase();return!n||(t??"").toLowerCase().includes(n)||(r??"").toLowerCase().includes(n)?!0:(re[t]??[]).some(i=>i.toLowerCase().includes(n))}const je={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},We=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],Ue=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],Ge=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands","Library","CCC","Progress","Ask Brain","Memories","Help"],we="kje_prog_last_overall",Se="kje_nudge_log",Ye=["standup","session","build_state","build state","report","digest"],Ke=t=>{const r=(t??"").toLowerCase();return Ye.some(s=>r.includes(s))},ze=t=>{const r=((t==null?void 0:t.action_type)??"").toString().toLowerCase();return r==="auto"||r==="fyi"||r==="needs_jim"?r:"needs_jim"},me=t=>t!=null&&t.action_type?ze(t)==="fyi":Ke(t==null?void 0:t.title),ke=[{title:"Welcome to Brain Cockpit",body:"This is your Brain Cockpit — command center for the whole Empire. Quick 1-minute tour.",tab:null,selector:null},{title:"Status Strip",body:"At a glance: which services are up, today's cost, and how many items are waiting, building, or failed.",tab:"Dashboard",selector:"[data-tour='status-strip']"},{title:"Tabs Bar",body:"Everything is organized into tabs. Click any tab to switch views.",tab:null,selector:"[data-tour='tabbar']"},{title:"Dashboard Tab",body:"Your home view: the status strip, your top approvals, and recent activity.",tab:"Dashboard",selector:"[data-tour='tab-dashboard']"},{title:"Approvals Tab",body:"Items waiting on you, split into ⛔ Needs your decision and 👀 FYI / acknowledge.",tab:"Approvals",selector:"[data-tour='approvals-wrap']"},{title:"Approval Card Actions",body:"Approve (green) to green-light, Deny (red) to hold. Or type a note in the box and Send it to that lane — the card stays so you can keep the thread going.",tab:"Approvals",selector:"[data-tour='apv-section-need']"},{title:"Mail Tab",body:"HANDOFF and REPORT cards between your SC agents.",tab:"Mail",selector:"[data-tour='mail-panel']"},{title:"Activity Tab",body:"A live feed of what your SC agents just did.",tab:"Activity",selector:"[data-tour='activity-panel']"},{title:"Vault Tab",body:"Pick any of your 52 projects, then Reveal any secret key. Add new variables with the Add-to-Vault form.",tab:"Vault",selector:"[data-tour='vault-panel']"},{title:"Products Tab",body:"A searchable directory of every Empire site, portal, admin, and service — opens in a new tab.",tab:"Products",selector:"[data-tour='products-panel']"},{title:"Commands Tab",body:"One-click commands that send a pre-filled task to the right SC (each asks you to confirm first). You can replay this tour anytime with the ? button up top.",tab:"Commands",selector:"[data-tour='commands-panel']"}],Ve=[{id:"Dashboard",title:"Dashboard",body:`Your home view.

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
• 👑 Easter egg: click the crown in the top bar any time you feel like celebrating.`}],qe=`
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
`;function Je(){const[t,r]=a.useState("");return a.useEffect(()=>{const s=()=>{const i=new Date;r(`${String(i.getUTCHours()).padStart(2,"0")}:${String(i.getUTCMinutes()).padStart(2,"0")}:${String(i.getUTCSeconds()).padStart(2,"0")}Z`)};s();const n=setInterval(s,1e3);return()=>clearInterval(n)},[]),t}function ne({color:t,pulse:r=!1,size:s=6}){return e.jsx("span",{className:`sdot${r?" pulse":""}`,style:{width:s,height:s,background:t}})}function xe({label:t,badge:r,badgeClass:s="",className:n="",style:i={},children:d,refreshing:o,onHelp:u}){return e.jsxs("div",{className:`panel ${n}`,style:i,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:t}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[o&&e.jsx("span",{className:"spinner"}),r&&e.jsx("span",{className:`panel-badge ${s}`,children:r}),u&&e.jsx(ae,{onClick:u})]})]}),e.jsx("div",{className:"panel-body",children:d})]})}function Y(t){if(!t)return"—";const r=(Date.now()-new Date(t).getTime())/1e3;return r<5?"just now":r<60?`${Math.floor(r)}s ago`:r<3600?`${Math.floor(r/60)}m ago`:r<86400?`${Math.floor(r/3600)}h ago`:`${Math.floor(r/86400)}d ago`}function Qe(t){return a.useCallback(async(s,n,i=null)=>{const d={method:s,headers:{"x-api-key":t,"Content-Type":"application/json"}};i&&(d.body=JSON.stringify(i));const o=await fetch(`${Ae}${n}`,d);return{status:o.status,data:o.status!==204?await o.json().catch(()=>null):null}},[t])}function Xe({onLogin:t,wrongKey:r}){const[s,n]=a.useState(""),i=d=>{d.preventDefault(),s.trim()&&t(s.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:i,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),r&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:s,onChange:d=>n(d.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function Ze({gwOk:t,waitingCount:r,errorCount:s,autoReplier:n}){const i=[{name:"Gateway",up:t===!0,down:t===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],d=v=>v.up===!0?"var(--green)":v.down===!0?"var(--red)":"var(--amber)",o=(n==null?void 0:n.status)??"red",u=o==="green"?"var(--green)":o==="amber"?"var(--amber)":"var(--red)",h=o==="green"?"green":o==="amber"?"amber":"red",w=n!=null&&n.lastRunTs?Y(n.lastRunTs):"none",y=(n==null?void 0:n.todayCount)??0;return e.jsxs("div",{className:"status-strip","data-tour":"status-strip",children:[i.map((v,L)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(ne,{color:d(v),size:6,pulse:v.up===!0}),e.jsx("span",{className:"svc-name",children:v.name}),L<i.length-1&&e.jsx("span",{className:"strip-sep"})]},v.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${r>0?"amber":"neutral"}`,children:r})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${s>0?"red":"neutral"}`,children:s})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx(ne,{color:u,size:6}),e.jsx("span",{className:"strip-label",children:"Auto-responder"}),e.jsx("span",{className:`strip-val ${h}`,style:{marginLeft:2},children:w}),y>0&&e.jsxs("span",{className:"strip-val neutral",style:{marginLeft:4},children:[y," today"]})]})]})}function et({gwOk:t,waitingItems:r,waitingLoading:s,onRefreshWaiting:n,waitingErr:i,logs:d,logsLoading:o,call:u,onHelp:h,autoReplier:w}){const[y,v]=a.useState({}),[L,R]=a.useState({}),f=d.filter(c=>c.level==="error").length,S=r.slice(0,3),N=d.slice(0,5),A=async(c,l)=>{v(g=>({...g,[c]:!0}));const{status:k}=await u("POST","/brain/respond",{title:c,action:l}).catch(()=>({status:0}));v(g=>({...g,[c]:!1})),R(g=>({...g,[c]:{ok:k===200,msg:k===200?`${l} sent`:`HTTP ${k}`}})),k===200&&n()},b=c=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[c]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(Ze,{gwOk:t,waitingCount:r.length,errorCount:f,autoReplier:w}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",s&&e.jsx("span",{className:"spinner"}),h&&e.jsx(ae,{onClick:h})]}),i&&e.jsx("div",{className:"error-txt",children:i}),S.length===0&&!s&&!i&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),S.map(c=>{const l=c.title??c.id??"",k=c.type==="approve",g=y[l],z=L[l];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:l,children:l}),k?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:g,onClick:()=>A(l,"approve"),children:g?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:g,onClick:()=>A(l,"deny"),children:g?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:g,onClick:()=>A(l,"approve"),children:g?"…":"→"})]}),z&&e.jsxs("div",{style:{fontSize:11,color:z.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[z.ok?"✓ ":"✗ ",z.msg]})]},l)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",o&&e.jsx("span",{className:"spinner"})]}),N.length===0&&!o&&e.jsx("div",{className:"muted-txt",children:"No activity"}),N.map((c,l)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[c.level&&e.jsx("span",{style:{fontSize:10,color:b(c.level),fontWeight:600},children:c.level.toUpperCase()}),c.project&&e.jsx("span",{className:"tag",children:c.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(c.timestamp??c.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:c.content??c.summary??""})]},c.id??l))]})]})]})}function Ne({item:t,call:r,onRefresh:s,isFyiCard:n=!1}){const[i,d]=a.useState(!1),[o,u]=a.useState(""),[h,w]=a.useState(!1),[y,v]=a.useState(!1),[L,R]=a.useState(null),[f,S]=a.useState(null),[N,A]=a.useState(null),b=a.useRef(null);a.useEffect(()=>()=>{b.current&&clearTimeout(b.current)},[]);const c=(j,C=!0)=>{A({msg:j,ok:C}),b.current&&clearTimeout(b.current),b.current=setTimeout(()=>A(null),4e3)},l=t.id??t.title??"",k=t.title??l,g=ze(t),z=(t.step??"").toString().trim(),O=async j=>{w(!0),R(null);const C={title:k,action:j};o.trim()&&(C.text=o.trim());const{status:$}=await r("POST","/brain/respond",C).catch(()=>({status:0}));w(!1),$===200?(R({ok:!0,msg:`${j} sent`}),u(""),s()):R({ok:!1,msg:"Failed — retry"})},M=async()=>{w(!0),R(null);const{status:j,data:C}=await r("POST","/brain/approve-run",{title:k}).catch(()=>({status:0,data:null}));if(j===404){w(!1),c("approve-run not available, used normal approve",!0),await O("approve");return}if(w(!1),j===200){const $=String((C==null?void 0:C.result)??(C==null?void 0:C.outcome)??(C==null?void 0:C.status)??"recorded-only");c(`Approve & run: ${$}`,!/block/i.test($)),/block/i.test($)||s()}else R({ok:!1,msg:`Approve & run failed (HTTP ${j})`})},H=async()=>{const j=await Ee(z);c(j?"Step copied":"Copy failed",j)},D=async()=>{if(!o.trim()||y)return;v(!0),S(null);const{status:j}=await r("POST","/brain/respond",{title:k,action:"answer",text:o.trim()}).catch(()=>({status:0}));v(!1),j===200?(u(""),S("sent"),setTimeout(()=>S(null),2e3)):S("error")},x=h||y;return e.jsxs("div",{className:`apv-card${n?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:k,children:k}),t.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>d(j=>!j),children:i?"▲":"▼"})]}),t.summary&&e.jsx("div",{className:`apv-summary${i?" expanded":""}`,children:t.summary}),e.jsxs("div",{className:"apv-meta",children:[t.project&&e.jsx("span",{className:"tag amber",children:t.project}),e.jsx("span",{className:"apv-age",children:Y(t.created_at)}),e.jsx("span",{className:"tag dim",children:t.type??"pending"}),e.jsx("span",{className:`apv-badge ${g}`,children:g==="auto"?"✓ auto — nothing more from you":g==="fyi"?"FYI":"✋ needs your step"})]}),g==="needs_jim"&&e.jsx("div",{className:"apv-step",children:z?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"apv-step-box",children:z}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:H,children:"Copy"})]}):e.jsx("div",{className:"apv-step-box empty",children:"Step: ask the lane SC for the exact command."})}),e.jsxs("div",{className:"apv-actions",children:[e.jsx("textarea",{className:"apv-msg-input",placeholder:"Message this lane…",value:o,rows:1,onChange:j=>u(j.target.value)}),e.jsxs("div",{className:"apv-btn-row",children:[f==="sent"?e.jsx("span",{style:{fontSize:11,color:"var(--green)",padding:"5px 4px",whiteSpace:"nowrap"},children:"Sent ✓"}):e.jsx("button",{className:"btn-sm btn-primary",disabled:x||!o.trim(),onClick:D,children:y?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:x,onClick:()=>O("approve"),children:h?"…":"✓ Approve"}),g==="auto"&&e.jsx("button",{className:"btn-sm btn-cyan",disabled:x,onClick:M,children:h?"…":"▶ Approve & run"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:x,onClick:()=>O("deny"),children:h?"…":"✗ Deny"})]})]}),f==="error"&&e.jsx("div",{className:"apv-flash",style:{color:"var(--red)"},children:"Failed — retry"}),L&&e.jsxs("div",{className:"apv-flash",style:{color:L.ok?"var(--green)":"var(--red)"},children:[L.ok?"✓ ":"✗ ",L.msg]}),N&&e.jsx("div",{className:`ccc-toast ${N.ok?"green":"red"}`,children:N.msg})]})}function tt({items:t,loading:r,onRefresh:s,err:n,call:i,onHelp:d}){const[o,u]=a.useState(!1),h=t.filter(y=>!me(y)),w=t.filter(y=>me(y));return e.jsxs("div",{className:"apv-wrap","data-tour":"approvals-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[t.length," item",t.length!==1?"s":""," waiting"]}),d&&e.jsx(ae,{onClick:d})]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,disabled:r,children:r?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),n&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:n}),e.jsxs("div",{"data-tour":"apv-section-need",children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:h.length})]}),h.length===0&&!r&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),h.map((y,v)=>e.jsx(Ne,{item:y,call:i,onRefresh:s},y.id??y.title??v))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:w.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>u(y=>!y),children:o?"▲ hide":"▼ show"})]}),o&&e.jsxs(e.Fragment,{children:[w.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),w.map((y,v)=>e.jsx(Ne,{item:y,call:i,onRefresh:s,isFyiCard:!0},y.id??y.title??v))]})]})]})}function rt({call:t,onHelp:r}){const[s,n]=a.useState([]),[i,d]=a.useState(!1),[o,u]=a.useState(null),[h,w]=a.useState(""),y=a.useCallback(async()=>{d(!0),u(null);const v=ge(h),L=`/brain/cards?limit=30${v?`&project=${encodeURIComponent(v)}`:""}`,{status:R,data:f}=await t("GET",L).catch(()=>({status:0,data:null}));d(!1),R===200?n(Array.isArray(f)?f:(f==null?void 0:f.cards)??[]):u(`HTTP ${R}`)},[t,h]);return a.useEffect(()=>{y()},[y]),a.useEffect(()=>{const v=setInterval(y,3e4);return()=>clearInterval(v)},[y]),e.jsx("div",{className:"full-tab-panel","data-tour":"mail-panel",children:e.jsxs(xe,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:i,onHelp:r,children:[e.jsx(Rt,{call:t}),e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:h,onChange:v=>w(v.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:y,children:"↻"})]}),o&&e.jsx("div",{className:"error-txt",children:o}),s.map((v,L)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[v.project&&e.jsx("span",{className:"tag",children:v.project}),v.status&&e.jsx("span",{className:`tag ${v.status==="open"?"amber":"green"}`,children:v.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(v.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:v.title}),v.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:v.content})]},v.id??L)),!i&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"}),e.jsx(at,{call:t})]})})}function at({call:t}){const[r,s]=a.useState([]),[n,i]=a.useState(!1),[d,o]=a.useState(null),[u,h]=a.useState(null),w=a.useCallback(async()=>{i(!0),o(null);const{status:f,data:S}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(i(!1),f!==200){o(`HTTP ${f}`);return}const A=(Array.isArray(S)?S:(S==null?void 0:S.cards)??[]).filter(b=>(b.title??"").toUpperCase().startsWith("HANDOFF")&&(b.content??"").includes("REPLY from SC-"));A.sort((b,c)=>new Date(c.updated_at??c.saved_at??0)-new Date(b.updated_at??b.saved_at??0)),s(A)},[t]);a.useEffect(()=>{w()},[w]),a.useEffect(()=>{const f=setInterval(w,3e4);return()=>clearInterval(f)},[w]);const y=r.slice(0,30),v=f=>{const S=(f.content??"").match(/REPLY from SC-([^\s\n:,]+)/i);return S?`SC-${S[1]}`:f.project??"SC"},L=f=>{const S=f.match(/(?:->|→)\s*(.+)/);return S?S[1].trim():f.replace(/^HANDOFF\s*/i,"").trim()},R=f=>{const S=f.indexOf("REPLY from SC-");return S===-1?f:f.slice(S)};return e.jsxs("div",{style:{marginTop:20,borderTop:"1px solid var(--border)",paddingTop:16},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:[e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:13,color:"var(--heading)"},children:"🤖 Auto-Replies"}),n&&e.jsx("span",{className:"spinner"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto",fontSize:11},onClick:w,children:"↻"})]}),e.jsx("div",{style:{fontSize:11,color:"var(--text-dim)",marginBottom:10,lineHeight:1.5},children:"SCs answer their own mail every 5 min — reply-only, never acts."}),d&&e.jsx("div",{className:"error-txt",children:d}),!n&&!d&&y.length===0&&e.jsx("div",{className:"muted-txt",children:"No auto-replies yet"}),y.map((f,S)=>{const N=f.id??f.title??S,A=u===N,b=v(f),c=L(f.title??""),l=f.updated_at??f.saved_at;return e.jsxs("div",{style:{padding:"8px 0",borderBottom:"1px solid var(--border)",cursor:"pointer"},onClick:()=>h(k=>k===N?null:N),children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",minWidth:0},children:[e.jsx("span",{className:"tag",children:b}),e.jsx("span",{style:{fontSize:13,fontWeight:500,color:"var(--text)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:c,children:c}),e.jsx("span",{className:"tag green",children:"✓ replied"}),e.jsxs("span",{style:{fontSize:11,color:"var(--text-dim)",flexShrink:0,whiteSpace:"nowrap"},children:["replied ",Y(l)]})]}),A&&e.jsx("div",{style:{marginTop:8,padding:"10px 12px",background:"var(--panel-2)",borderRadius:"var(--radius-btn)",border:"1px solid var(--border)"},onClick:k=>k.stopPropagation(),children:e.jsx("pre",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",whiteSpace:"pre-wrap",wordBreak:"break-word",lineHeight:1.6,margin:0,maxHeight:320,overflowY:"auto"},children:R(f.content??"")})})]},N)}),r.length>30&&e.jsxs("div",{style:{fontSize:11,color:"var(--text-dim)",paddingTop:8},children:["showing 30 of ",r.length]})]})}function st({logs:t,loading:r,onRefresh:s,err:n,onHelp:i}){const d=o=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[o]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel","data-tour":"activity-panel",children:e.jsxs(xe,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:r,onHelp:i,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:s,children:"↻ Refresh"})}),n&&e.jsx("div",{className:"error-txt",children:n}),t.map((o,u)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[o.level&&e.jsx("span",{style:{fontSize:10,color:d(o.level),fontWeight:600},children:o.level.toUpperCase()}),o.project&&e.jsx("span",{className:"tag",children:o.project}),o.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:o.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y(o.timestamp??o.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:o.content??o.summary??""})]},o.id??u)),!r&&!n&&t.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function nt({call:t,onHelp:r}){const[s,n]=a.useState([]),[i,d]=a.useState(!1),[o,u]=a.useState(null),[h,w]=a.useState({}),[y,v]=a.useState(""),[L,R]=a.useState(""),[f,S]=a.useState({}),[N,A]=a.useState(!1),[b,c]=a.useState(null),[l,k]=a.useState(""),[g,z]=a.useState({}),[O,M]=a.useState({}),[H,D]=a.useState({}),[x,j]=a.useState(!1),[C,$]=a.useState({project:"",service:"",key:"",value:""}),[P,W]=a.useState(null);a.useEffect(()=>{d(!0),u(null),t("GET","/brain/vault").then(({status:m,data:T})=>{d(!1),m===200&&T?(n(T.projects??[]),w(T.summary??{})):u(`HTTP ${m}`)}).catch(()=>{d(!1),u("Network error")})},[t]),a.useEffect(()=>{y&&(A(!0),c(null),S({}),k(""),z({}),t("GET",`/brain/vault/${encodeURIComponent(y)}`).then(({status:m,data:T})=>{A(!1),m===200&&T?S(T.secrets??{}):c(`HTTP ${m}`)}).catch(()=>{A(!1),c("Network error")}))},[t,y]);const U=async m=>{M(_=>({..._,[m]:!0})),D(_=>({..._,[m]:null}));const{status:T,data:I}=await t("GET",`/brain/vault/${encodeURIComponent(y)}/${encodeURIComponent(m)}/reveal`).catch(()=>({status:0,data:null}));M(_=>({..._,[m]:!1})),T===200&&(I==null?void 0:I.value)!==void 0?z(_=>({..._,[m]:{value:I.value,visible:!0}})):D(_=>({..._,[m]:`HTTP ${T}`}))},G=m=>z(T=>({...T,[m]:{...T[m],visible:!1}})),V=m=>{var T;return(T=navigator.clipboard)==null?void 0:T.writeText(m).catch(()=>{})},F=async m=>{m.preventDefault(),W("loading");const{status:T}=await t("POST","/brain/vault",C).catch(()=>({status:0}));T===200||T===201?(W({ok:!0,msg:`${C.key} saved`}),$({project:"",service:"",key:"",value:""}),setTimeout(()=>{W(null),j(!1)},2500)):W({ok:!1,msg:`HTTP ${T}`})},K=s.filter(m=>He(m,m,L)).sort((m,T)=>m.localeCompare(T)),p=Object.keys(f).filter(m=>!l||m.toLowerCase().includes(l.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},"data-tour":"vault-panel",children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",display:"flex",alignItems:"center",gap:8},children:["Vault — Project Browser",r&&e.jsx(ae,{onClick:r})]}),i&&e.jsx("span",{className:"spinner"})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:o}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:L,onChange:m=>R(m.target.value)}),!i&&!o&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:K.map(m=>{var _;const T=((_=h[m])==null?void 0:_.key_count)??"?",I=y===m;return e.jsxs("button",{onClick:()=>v(m),style:{background:I?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${I?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:I?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:I?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:m}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:T})]},m)})})]}),y&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[y,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[p.length," key",p.length!==1?"s":""]})]}),N&&e.jsx("span",{className:"spinner"})]}),b&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:b}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:l,onChange:m=>k(m.target.value)}),!N&&!b&&p.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),p.map(m=>{const T=f[m]??{},I=g[m],_=O[m],q=H[m];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:m}),T.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:T.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:T.masked_value??"••••••"}),!(I!=null&&I.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>U(m),disabled:_,children:_?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(I==null?void 0:I.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:I.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>V(I.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>G(m),children:"Hide"})]}),q&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:q})]},m)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:x?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{j(m=>!m),W(null)},children:x?"Cancel":"+ Add"})]}),x&&e.jsxs("form",{onSubmit:F,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(m=>e.jsx("input",{className:"compose-input",placeholder:m,value:C[m],onChange:T=>$(I=>({...I,[m]:T.target.value}))},m)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:C.value,onChange:m=>$(T=>({...T,value:m.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:P==="loading",children:P==="loading"?"Saving…":"Save to Vault"}),P&&P!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:P.ok?"var(--green)":"var(--red)"},children:[P.ok?"✓ ":"✗ ",P.msg]})]})]})]})}function ot({onHelp:t}){const[r,s]=a.useState(""),n=r.trim().toLowerCase(),i=(o,u,h=!1)=>{const w=n?u.filter(([y,v])=>y.toLowerCase().includes(n)||v.toLowerCase().includes(n)):u;return w.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:o}),e.jsx("div",{className:"prod-tiles",children:w.map(([y,v])=>e.jsx("a",{href:v,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${h?" svc":""}`,title:v,children:y},y))})]},o)},d=We.map(o=>[o,`https://${o}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap","data-tour":"products-panel",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[e.jsx("input",{className:"prod-search",style:{flex:1,margin:0},placeholder:"Search products, services, or URLs…",value:r,onChange:o=>s(o.target.value)}),t&&e.jsx(ae,{onClick:t})]}),Object.entries(je).map(([o,u])=>i(o,u,!1)),i("Render Services (APIs & Backends)",d,!0),n&&Object.values(je).every(o=>o.filter(([u,h])=>u.toLowerCase().includes(n)||h.toLowerCase().includes(n)).length===0)&&d.filter(([o,u])=>o.toLowerCase().includes(n)||u.toLowerCase().includes(n)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',r,'"']})]})}function it({call:t,onHelp:r}){const[s,n]=a.useState({}),[i,d]=a.useState({}),o=async u=>{const{slug:h,subject:w,body:y,label:v}=u;if(!window.confirm(`Send this command to ${h}?

"${w}"`))return;d(S=>({...S,[v]:!0})),n(S=>({...S,[v]:null}));const L=`HANDOFF -> ${h}: ${w}`,{status:R}=await t("POST","/brain/cards",{title:L,project:h,content:y}).catch(()=>({status:0}));d(S=>({...S,[v]:!1}));const f=R===200||R===201;n(S=>({...S,[v]:{ok:f,msg:f?`Sent to ${h}`:`HTTP ${R}`}})),f&&setTimeout(()=>n(S=>({...S,[v]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel","data-tour":"commands-panel",children:e.jsx(xe,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},onHelp:r,children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Ue.map(u=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:i[u.label],onClick:()=>o(u),children:i[u.label]?"…":u.label}),s[u.label]&&e.jsxs("div",{style:{fontSize:11,color:s[u.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[s[u.label].ok?"✓ ":"✗ ",s[u.label].msg]})]},u.label))})})})}function ae({onClick:t}){return e.jsx("button",{className:"help-hint-btn",onClick:t,title:"Help for this tab","aria-label":"Help for this tab",children:"?"})}function lt(t){const n=typeof window<"u"?window.innerWidth:1024,i=typeof window<"u"?window.innerHeight:768,d=Math.min(300,n-32);if(!t)return{position:"fixed",left:Math.max(16,(n-d)/2),top:"50%",transform:"translateY(-50%)",width:d};let o=t.bottom+14,u=t.left+t.width/2-d/2;u=Math.max(16,Math.min(u,n-d-16));const h=170;if(o+h>i-16){const w=t.top-h-14;o=w>=16?w:Math.max(16,i/2-h/2)}return{position:"fixed",top:o,left:u,width:d}}function ct({step:t,steps:r,onNext:s,onBack:n,onSkip:i,onTabChange:d}){const[o,u]=a.useState(null),h=r[t],w=r.length,y=t===w-1;a.useEffect(()=>{h.tab&&d(h.tab);const L=setTimeout(()=>{if(!h.selector){u(null);return}const R=document.querySelector(h.selector);if(R){try{R.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{}u(R.getBoundingClientRect())}else u(null)},200);return()=>clearTimeout(L)},[t]),a.useEffect(()=>{const L=()=>{if(!h.selector)return;const R=document.querySelector(h.selector);R&&u(R.getBoundingClientRect())};return window.addEventListener("resize",L),()=>window.removeEventListener("resize",L)},[t]);const v=lt(o);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{position:"fixed",inset:0,zIndex:1e4},onClick:L=>L.stopPropagation()}),o?e.jsx("div",{style:{position:"fixed",left:o.left-5,top:o.top-5,width:o.width+10,height:o.height+10,boxShadow:"0 0 0 9999px rgba(13,17,23,0.82)",borderRadius:10,zIndex:10001,pointerEvents:"none",outline:"2px solid var(--violet)",outlineOffset:1,transition:"left 0.25s ease, top 0.25s ease, width 0.25s ease, height 0.25s ease"}}):e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(13,17,23,0.82)",pointerEvents:"none"}}),e.jsxs("div",{className:"tour-tooltip",style:{...v,zIndex:10002},children:[e.jsx("div",{className:"tour-tooltip-title",children:h.title}),e.jsx("div",{className:"tour-tooltip-body",children:h.body}),e.jsxs("div",{className:"tour-tooltip-footer",children:[e.jsxs("span",{className:"tour-progress",children:[t+1," / ",w]}),e.jsxs("div",{className:"tour-btn-row",children:[t>0&&e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:n,children:"Back"}),e.jsx("button",{className:"tour-btn tour-btn-secondary",onClick:i,children:"Skip"}),y?e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:i,children:"Done"}):e.jsx("button",{className:"tour-btn tour-btn-primary",onClick:s,children:"Next →"})]})]})]})]})}const dt=["All","Sessions","Standups","Build states","Handoffs","Reports","Vault","Other"];function he(t){const r=(t??"").toUpperCase();return r.startsWith("SESSION")?"Sessions":r.startsWith("STANDUP")?"Standups":r.includes("BUILD_STATE")||r.includes("BUILD STATE")?"Build states":r.startsWith("HANDOFF")?"Handoffs":r.startsWith("REPORT")?"Reports":r.includes("VAULT KEY")||r.startsWith("VAULT")?"Vault":"Other"}function pt(t){if(!t)return"";const r=t.split(`
`).map(s=>s.trim()).filter(Boolean);for(const s of r)if(/^(STATUS|NEXT|WORKING ON|DONE|IN PROGRESS|TASK)/i.test(s))return s;return r[0]??""}function ut({call:t}){const[r,s]=a.useState("cards"),[n,i]=a.useState([]),[d,o]=a.useState(!1),[u,h]=a.useState(null),[w,y]=a.useState([]),[v,L]=a.useState(""),[R,f]=a.useState("All"),[S,N]=a.useState("All"),[A,b]=a.useState(null),c=a.useCallback(async()=>{const{status:x,data:j}=await t("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));x===200&&y(Array.isArray(j)?j:(j==null?void 0:j.logs)??[])},[t]),l=a.useCallback(async()=>{o(!0),h(null);const{status:x,data:j}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(o(!1),x===200){const C=Array.isArray(j)?j:(j==null?void 0:j.cards)??[];C.sort(($,P)=>new Date(P.updated_at??P.saved_at??0)-new Date($.updated_at??$.saved_at??0)),i(C)}else{const C=j==null?void 0:j.detail,$=C?`: ${Array.isArray(C)?C.map(P=>P.msg).join(", "):C}`:"";h(`HTTP ${x}${$}`)}},[t]);a.useEffect(()=>{l(),c()},[]);const k=()=>{b(null),l(),c()},g=a.useMemo(()=>{const x={};for(const j of n){const C=j.project??"—";x[C]=(x[C]??0)+1}return Object.entries(x).sort((j,C)=>j[0].localeCompare(C[0]))},[n]),z=a.useMemo(()=>{const x=v.trim().toLowerCase();return n.filter(j=>!(R!=="All"&&(j.project??"—")!==R||S!=="All"&&he(j.title)!==S||x&&!`${j.title??""} ${j.project??""} ${j.content??""}`.toLowerCase().includes(x)))},[n,R,S,v]),O=z.slice(0,150),M=a.useMemo(()=>{const x=C=>{const $=(C.title??"").toUpperCase();return $.startsWith("SESSION")||$.startsWith("STANDUP")||$.includes("BUILD_STATE")||$.includes("BUILD STATE")},j={};for(const C of n.filter(x)){const $=C.project??"—";(!j[$]||new Date(C.updated_at??C.saved_at??0)>new Date(j[$].updated_at??j[$].saved_at??0))&&(j[$]=C)}return Object.values(j).sort((C,$)=>new Date($.updated_at??$.saved_at??0)-new Date(C.updated_at??C.saved_at??0))},[n]),H=x=>b(j=>j===x?null:x),D=x=>w.filter(j=>j.project===x).slice(0,8);return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("button",{className:`lib-mode-btn${r==="cards"?" active":""}`,onClick:()=>s("cards"),children:"🔎 All cards"}),e.jsx("button",{className:`lib-mode-btn${r==="board"?" active":""}`,onClick:()=>s("board"),children:"📋 Sessions board"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:k,disabled:d,children:d?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),u&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:u}),r==="cards"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search title, project, content…",value:v,onChange:x=>L(x.target.value)}),e.jsxs("select",{className:"lib-select",value:R,onChange:x=>f(x.target.value),children:[e.jsxs("option",{value:"All",children:["All projects (",n.length,")"]}),g.map(([x,j])=>e.jsxs("option",{value:x,children:[x," (",j,")"]},x))]}),e.jsx("select",{className:"lib-select",value:S,onChange:x=>N(x.target.value),children:dt.map(x=>e.jsx("option",{value:x,children:x},x))})]}),e.jsx("div",{className:"lib-count-row",children:d?"Loading…":`Showing ${O.length} of ${z.length} card${z.length!==1?"s":""}${z.length>150?" (capped at 150)":""}`}),!d&&!u&&O.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No cards found"}),O.map(x=>{const j=x.id??x.title??"",C=A===j,$=x.updated_at??x.saved_at;return e.jsxs("div",{className:"lib-card-row",onClick:()=>H(j),children:[e.jsx("div",{className:"lib-card-title",title:x.title,children:x.title??"(no title)"}),e.jsxs("div",{className:"lib-card-meta",children:[x.project&&e.jsx("span",{className:"tag",children:x.project}),e.jsx("span",{className:"tag dim",children:he(x.title)}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:Y($)})]}),!C&&e.jsx("div",{className:"lib-card-preview",children:x.content??""}),C&&e.jsxs("div",{className:"lib-card-expanded",onClick:P=>P.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:x.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",x.id??"—"," · Saved: ",x.saved_at?new Date(x.saved_at).toLocaleString():"—"," · Updated: ",x.updated_at?new Date(x.updated_at).toLocaleString():"—"]}),x.project&&e.jsxs("div",{className:"lib-logs-section",children:[e.jsxs("div",{className:"lib-logs-title",children:["Recent logs for ",x.project]}),D(x.project).length===0?e.jsx("div",{className:"muted-txt",children:"No logs"}):D(x.project).map((P,W)=>e.jsx("div",{className:"lib-log-row",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[e.jsx("span",{style:{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text-dim)",flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:P.content??P.summary??""}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:Y(P.logged_at??P.timestamp??P.created_at)})]})},P.id??W))]})]})]},j)})]}),r==="board"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"lib-board-legend",children:"Latest session/standup per lane — your live map of what every chat is working on."}),!d&&M.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No session cards found"}),e.jsx("div",{className:"lib-board-grid",children:M.map(x=>{const j=x.id??x.title??"",C=A===j,$=x.updated_at??x.saved_at,P=pt(x.content??"");return e.jsxs("div",{className:"lib-board-card",onClick:()=>H(j),children:[e.jsx("div",{className:"lib-board-proj",children:x.project??"—"}),e.jsx("div",{className:"lib-board-title",title:x.title,children:x.title??"(no title)"}),e.jsx("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:6},children:e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:Y($)})}),!C&&e.jsx("div",{className:"lib-board-status",children:P}),C&&e.jsxs("div",{className:"lib-board-expanded",onClick:W=>W.stopPropagation(),children:[e.jsx("div",{className:"lib-card-full-content",children:x.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",x.id??"—"," · ",x.saved_at?new Date(x.saved_at).toLocaleString():"—"]})]})]},j)})})]})]})}const mt=["on track","at risk","blocked"];function ht(t){return t==="on track"?"green":t==="blocked"?"red":"amber"}function gt(t){const r=n=>le(t.content,n),s=parseFloat(String(r("PCT")).replace(/[^0-9.]/g,""));return{card:t,id:t.id??t.title??"",name:(t.title??"").replace(/^PROGRESS\s*→\s*/,"").trim()||"(unnamed)",pct:Number.isFinite(s)?Math.max(0,Math.min(100,s)):0,status:(r("STATUS")||"on track").toLowerCase(),phase:r("PHASE"),now:r("NOW"),next:r("NEXT"),blockedOn:r("BLOCKED_ON"),updated:r("UPDATED")||oe(t)}}function xt({call:t,onCelebrate:r}){const[s,n]=a.useState([]),[i,d]=a.useState(!1),[o,u]=a.useState(null),[h,w]=a.useState(""),[y,v]=a.useState(null),[L,R]=a.useState("pct"),[f,S]=a.useState(null),N=a.useCallback(async()=>{d(!0),u(null);const{status:l,data:k}=await t("GET","/brain/cards?title=PROGRESS&limit=200").catch(()=>({status:0,data:null}));if(d(!1),l===200){const g=Array.isArray(k)?k:(k==null?void 0:k.cards)??[];n(g.filter(z=>(z.title??"").startsWith("PROGRESS → ")))}else{const g=k==null?void 0:k.detail,z=g?`: ${Array.isArray(g)?g.map(O=>O.msg).join(", "):g}`:"";u(`HTTP ${l}${z}`)}},[t]);a.useEffect(()=>{N();const l=setInterval(N,6e4);return()=>clearInterval(l)},[N]);const A=a.useMemo(()=>{const l=new Set;return s.filter(k=>l.has(k.title)?!1:(l.add(k.title),!0)).map(gt)},[s]),b=a.useMemo(()=>({overall:A.length?Math.round(A.reduce((l,k)=>l+k.pct,0)/A.length):0,products:A.length,onTrack:A.filter(l=>l.status==="on track").length,blocked:A.filter(l=>l.status==="blocked").length}),[A]);a.useEffect(()=>{if(!A.length)return;const l=b.overall;let k=null;try{const g=localStorage.getItem(we);k=g==null?null:Number(g)}catch{}k!=null&&!Number.isNaN(k)&&[25,50,75,100].some(g=>k<g&&l>=g)&&(r==null||r());try{localStorage.setItem(we,String(l))}catch{}},[A.length,b.overall]);const c=a.useMemo(()=>{const l=h.trim().toLowerCase(),k=A.filter(g=>!(y&&g.status!==y||l&&!`${g.name} ${g.phase} ${g.now} ${g.next} ${g.blockedOn}`.toLowerCase().includes(l)));return k.sort(L==="name"?(g,z)=>g.name.localeCompare(z.name):(g,z)=>z.pct-g.pct||g.name.localeCompare(z.name)),k},[A,h,y,L]);return e.jsxs("div",{children:[e.jsxs("div",{className:"prog-tiles",children:[e.jsxs("div",{className:"prog-tile",children:[e.jsxs("div",{className:"prog-tile-val",children:[b.overall,"%"]}),e.jsx("div",{className:"prog-tile-lbl",children:"Overall"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val",children:b.products}),e.jsx("div",{className:"prog-tile-lbl",children:"Products"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val green",children:b.onTrack}),e.jsx("div",{className:"prog-tile-lbl",children:"On track"})]}),e.jsxs("div",{className:"prog-tile",children:[e.jsx("div",{className:"prog-tile-val red",children:b.blocked}),e.jsx("div",{className:"prog-tile-lbl",children:"Blocked"})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"📈 Progress"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:N,disabled:i,children:i?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search product, phase, now, next…",value:h,onChange:l=>w(l.target.value)}),mt.map(l=>e.jsx("button",{className:`prog-chip${y===l?" active":""}`,onClick:()=>v(k=>k===l?null:l),children:l},l)),e.jsxs("button",{className:"prog-chip",onClick:()=>R(l=>l==="pct"?"name":"pct"),children:["Sort: ",L==="pct"?"% desc":"name"]})]}),o&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:o}),e.jsx("div",{className:"lib-count-row",children:i&&A.length===0?"Loading…":`Showing ${c.length} of ${A.length} product${A.length!==1?"s":""} · auto-refresh 60s`}),!i&&!o&&A.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"First nightly run is 12:36 AM."}),c.map(l=>{const k=f===l.id,g=ht(l.status);return e.jsxs("div",{className:"prog-row",onClick:()=>S(z=>z===l.id?null:l.id),children:[e.jsxs("div",{className:"prog-row-head",children:[e.jsx("div",{className:"prog-name",title:l.name,children:l.name}),e.jsx("div",{style:{color:"var(--text-dim)"},children:l.phase||"—"}),e.jsx("div",{className:"prog-track",children:e.jsx("div",{className:`prog-fill ${g}`,style:{width:`${l.pct}%`}})}),e.jsxs("div",{style:{color:"var(--heading)",fontWeight:600},children:[Math.round(l.pct),"%"]}),e.jsx("div",{children:e.jsx("span",{className:`tag ${g}`,children:l.status})})]}),e.jsxs("div",{className:"prog-line",children:[l.now&&e.jsxs(e.Fragment,{children:["NOW: ",l.now," "]}),l.next&&e.jsxs(e.Fragment,{children:["· NEXT: ",l.next," "]}),l.blockedOn&&l.blockedOn.toLowerCase()!=="none"&&e.jsxs(e.Fragment,{children:["· BLOCKED_ON: ",l.blockedOn," "]}),l.updated&&e.jsxs(e.Fragment,{children:["· Updated ",Y(l.updated)]})]}),k&&e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:8},onClick:z=>z.stopPropagation(),children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:l.card.title}),e.jsx("div",{className:"lib-card-full-content",children:l.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",l.card.id??"—"," · Updated: ",oe(l.card)?new Date(oe(l.card)).toLocaleString():"—"]})]})]},l.id)})]})]})}const bt=["result","question","blocked"],ft=["open","answered","all"];function vt(){try{const t=(window.location.hash||"").replace(/^#/,""),r=t.includes("?")?t.slice(t.indexOf("?")+1):t,s=new URLSearchParams(r);return{to:s.get("to")??"",from:s.get("from")??""}}catch{return{to:"",from:""}}}function yt(t){const r=t.title??"";return r.startsWith("SESSION")||r.startsWith("REPORT →")||(t.content??"").includes("FROM CCC")}function le(t,r){const s=new RegExp(`^\\s*${r}:\\s*(.+)$`,"mi").exec(t??"");return s?s[1].trim():""}function jt(t){if(t.project)return t.project;const r=t.title??"";return r.startsWith("REPORT →")&&r.slice(8).split(":")[0].trim()||"—"}function wt(t){const r=le(t.content,"FROM CCC");if(r)return r;const s=t.title??"";if(s.startsWith("REPORT →")){const n=s.split(":").slice(1).join(":").trim(),i=n.lastIndexOf(" — ");return i>=0?n.slice(i+3).trim():n}return s}function St(t){return le(t.content,"TYPE")||he(t.title)}function kt(t){const r=le(t.content,"STATUS");return r?r.split(/\s+/)[0].toLowerCase():"open"}function Nt(t){return t==="answered"?"green":t==="blocked"?"red":"amber"}function oe(t){return t.updated_at??t.created_at??t.saved_at}async function Ee(t){try{return await navigator.clipboard.writeText(t),!0}catch{try{const r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();const s=document.execCommand("copy");return document.body.removeChild(r),s}catch{return!1}}}function Ct({call:t}){const r=a.useMemo(()=>vt(),[]),[s,n]=a.useState(r.to),[i,d]=a.useState(r.from),[o,u]=a.useState("result"),[h,w]=a.useState(""),[y,v]=a.useState(null),[L,R]=a.useState(!1),[f,S]=a.useState([]),[N,A]=a.useState(!1),[b,c]=a.useState(null),[l,k]=a.useState("All"),[g,z]=a.useState("all"),[O,M]=a.useState(""),[H,D]=a.useState(null),[x,j]=a.useState(null),C=a.useRef(null),$=a.useCallback((p,m=!0)=>{j({msg:p,ok:m}),C.current&&clearTimeout(C.current),C.current=setTimeout(()=>j(null),3e3)},[]);a.useEffect(()=>()=>{C.current&&clearTimeout(C.current)},[]);const P=a.useCallback(async()=>{A(!0),c(null);const{status:p,data:m}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(A(!1),p===200){const T=Array.isArray(m)?m:(m==null?void 0:m.cards)??[];S(T)}else{const T=m==null?void 0:m.detail,I=T?`: ${Array.isArray(T)?T.map(_=>_.msg).join(", "):T}`:"";c(`HTTP ${p}${I}`)}},[t]);a.useEffect(()=>{P();const p=setInterval(P,3e4);return()=>clearInterval(p)},[P]);const W=a.useMemo(()=>{const p=new Set;for(const m of f)m.project&&p.add(m.project);return[...p].sort((m,T)=>m.localeCompare(T))},[f]),U=a.useMemo(()=>f.filter(yt).map(p=>({card:p,id:p.id??p.title??"",lane:jt(p),task:wt(p),type:St(p),status:kt(p),ts:oe(p)})).sort((p,m)=>new Date(m.ts??0)-new Date(p.ts??0)),[f]),G=a.useMemo(()=>[...new Set(U.map(p=>p.lane))].sort((p,m)=>p.localeCompare(m)),[U]),V=a.useMemo(()=>{const p=O.trim().toLowerCase();return U.filter(m=>{if(l!=="All"&&m.lane!==l||g!=="all"&&m.status!==g)return!1;if(p){const T=`${m.card.title??""} ${m.lane} ${m.task} ${m.card.content??""}`.toLowerCase(),I=(re[m.lane]??[]).some(_=>_.toLowerCase().includes(p));if(!T.includes(p)&&!I)return!1}return!0})},[U,l,g,O]),F=async p=>{p.preventDefault();const m=ge(s),T=i.trim(),I=h.trim(),_=[!m&&"To SC",!T&&"From / task",!I&&"Message"].filter(Boolean);if(_.length){v(`Required: ${_.join(", ")}`);return}v(null),R(!0);const{status:q,data:ee}=await t("POST","/brain/cards",{title:`REPORT → ${m}: ${o} — ${T}`,project:m,content:`FROM CCC: ${T}
TYPE: ${o}

${I}

STATUS: open
CREATED: ${new Date().toISOString()}`}).catch(()=>({status:0,data:null}));if(R(!1),q===200||q===201)$(`Sent to ${m}`,!0),w(""),P();else{const X=ee==null?void 0:ee.detail,E=X?`: ${Array.isArray(X)?X.map(B=>B.msg).join(", "):X}`:"";v(`Send failed — HTTP ${q}${E}`)}},K=async p=>{const m=(p.card.content??"").slice(0,500),T=`Resume CCC task "${p.task}" for ${p.lane}. Last status: ${p.status}.

${m}`,I=await Ee(T);$(I?"Copied — paste into a new Claude-in-Chrome tab":"Copy failed — clipboard blocked",I)};return e.jsxs("div",{className:"lib-wrap",children:[e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"ccc-section-title",children:["📡 Relay ",e.jsx("span",{className:"ccc-section-sub",children:"Claude-in-Chrome → SC report"})]}),e.jsxs("form",{onSubmit:F,className:"ccc-form",children:[e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"To SC (lane slug)",list:"ccc-lane-list",value:s,onChange:p=>n(p.target.value)}),e.jsxs("datalist",{id:"ccc-lane-list",children:[W.map(p=>e.jsx("option",{value:p},p)),Object.entries(re).flatMap(([p,m])=>m.map(T=>e.jsx("option",{value:T},`${p}-${T}`)))]}),e.jsx("input",{className:"lib-search",placeholder:"From / task",value:i,onChange:p=>d(p.target.value)}),e.jsx("select",{className:"lib-select",value:o,onChange:p=>u(p.target.value),children:bt.map(p=>e.jsx("option",{value:p,children:p},p))})]}),e.jsx("textarea",{className:"lib-search ccc-textarea",placeholder:"Message",rows:5,value:h,onChange:p=>w(p.target.value)}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:8},children:[e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:L,children:L?e.jsx("span",{className:"spinner"}):"Send"}),y&&e.jsx("span",{className:"error-txt",children:y})]})]})]}),e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"🧭 CCC Sessions"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:P,disabled:N,children:N?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search lane, task, content…",value:O,onChange:p=>M(p.target.value)}),e.jsxs("select",{className:"lib-select",value:l,onChange:p=>k(p.target.value),children:[e.jsx("option",{value:"All",children:"All lanes"}),G.map(p=>e.jsx("option",{value:p,children:p},p))]}),e.jsx("select",{className:"lib-select",value:g,onChange:p=>z(p.target.value),children:ft.map(p=>e.jsx("option",{value:p,children:p},p))})]}),b&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:b}),e.jsx("div",{className:"lib-count-row",children:N&&U.length===0?"Loading…":`Showing ${V.length} of ${U.length} CCC card${U.length!==1?"s":""} · auto-refresh 30s`}),!N&&!b&&V.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:"No CCC sessions found"}),V.length>0&&e.jsx("div",{className:"ccc-table-wrap",children:e.jsxs("table",{className:"ccc-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Lane"}),e.jsx("th",{children:"Task"}),e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Status"}),e.jsx("th",{children:"Last update"}),e.jsx("th",{})]})}),e.jsx("tbody",{children:V.map(p=>{const m=H===p.id;return[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("span",{className:"tag",children:p.lane})}),e.jsx("td",{className:"ccc-task",title:p.card.title,children:p.task}),e.jsx("td",{children:e.jsx("span",{className:"tag dim",children:p.type})}),e.jsx("td",{children:e.jsx("span",{className:`tag ${Nt(p.status)}`,children:p.status})}),e.jsx("td",{style:{color:"var(--text-dim)",whiteSpace:"nowrap"},title:p.ts?new Date(p.ts).toLocaleString():"",children:Y(p.ts)}),e.jsxs("td",{style:{whiteSpace:"nowrap",textAlign:"right"},children:[e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>D(T=>T===p.id?null:p.id),children:m?"Hide":"View"})," ",e.jsx("button",{className:"btn-sm btn-cyan",onClick:()=>K(p),children:"Continue"})]})]},p.id),m&&e.jsx("tr",{children:e.jsx("td",{colSpan:6,children:e.jsxs("div",{className:"lib-card-expanded",style:{marginTop:0},children:[e.jsx("div",{className:"lib-card-title",style:{whiteSpace:"normal"},children:p.card.title??"(no title)"}),e.jsx("div",{className:"lib-card-full-content",children:p.card.content??"(no content)"}),e.jsxs("div",{className:"lib-card-ts",children:["ID: ",p.card.id??"—"," · Updated: ",p.ts?new Date(p.ts).toLocaleString():"—"]})]})})},`${p.id}-x`)]})})]})})]}),x&&e.jsxs("div",{className:`ccc-toast ${x.ok?"green":"red"}`,children:[x.ok?"✓ ":"✗ ",x.msg]})]})}const Tt=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function At({shot:t}){const r=a.useRef(null),s=a.useRef(null),[n,i]=a.useState(!1);return a.useEffect(()=>{t&&(Tt()||i(!0))},[t]),a.useEffect(()=>{if(!n)return;const d=r.current;if(!d)return;const o=d.getContext("2d"),u=Math.min(window.devicePixelRatio||1,2),h=window.innerWidth,w=window.innerHeight;d.width=h*u,d.height=w*u,o.scale(u,u);const y=["#7C6CF0","#D9A441","#3FB950","#4A90D9","#E6EDF3","#F2C94C"],v=[];[{x:h*.5,y:w*.32},{x:h*.2,y:w*.45},{x:h*.8,y:w*.45}].forEach(N=>{for(let A=0;A<45;A++){const b=-Math.PI/2+(Math.random()-.5)*Math.PI*.9,c=6+Math.random()*8;v.push({x:N.x,y:N.y,vx:Math.cos(b)*c,vy:Math.sin(b)*c,w:5+Math.random()*5,h:8+Math.random()*6,r:Math.random()*Math.PI,vr:(Math.random()-.5)*.3,c:y[Math.random()*y.length|0]})}});const R=performance.now(),f=2200,S=N=>{const A=N-R;o.clearRect(0,0,h,w);const b=A>f-600?Math.max(0,(f-A)/600):1;o.globalAlpha=b,v.forEach(c=>{c.vy+=.28,c.vx*=.985,c.vy*=.985,c.x+=c.vx,c.y+=c.vy,c.r+=c.vr,o.save(),o.translate(c.x,c.y),o.rotate(c.r),o.fillStyle=c.c,o.fillRect(-c.w/2,-c.h/2,c.w,c.h*Math.abs(Math.cos(c.r*1.7))+1),o.restore()}),A<f?s.current=requestAnimationFrame(S):i(!1)};return s.current=requestAnimationFrame(S),()=>{s.current&&cancelAnimationFrame(s.current)}},[n,t]),n?e.jsx("canvas",{ref:r,className:"confetti-canvas","aria-hidden":"true"}):null}function be(t,r){const s=(r==null?void 0:r.error)??(r==null?void 0:r.detail)??(r==null?void 0:r.message),n=s?`: ${Array.isArray(s)?s.map(i=>(i==null?void 0:i.msg)??String(i)).join(", "):typeof s=="string"?s:JSON.stringify(s)}`:"";return`HTTP ${t}${n}`}function zt(t=4e3){const[r,s]=a.useState(null),n=a.useRef(null),i=a.useCallback((o,u=!0)=>{s({msg:o,ok:u}),n.current&&clearTimeout(n.current),n.current=setTimeout(()=>s(null),t)},[t]);a.useEffect(()=>()=>{n.current&&clearTimeout(n.current)},[]);const d=r?e.jsxs("div",{className:`ccc-toast ${r.ok?"green":"red"}`,children:[r.ok?"✓ ":"✗ ",r.msg]}):null;return[i,d]}const Re=t=>typeof t=="string"?t:(t==null?void 0:t.lane)??(t==null?void 0:t.project)??(t==null?void 0:t.slug)??"",Et=t=>{if(typeof t=="string")return t;const r=Re(t);return t!=null&&t.reason?`${r} (${t.reason})`:r};function Rt({call:t}){const[r,s]=a.useState([]),[n,i]=a.useState([]),[d,o]=a.useState(""),[u,h]=a.useState(null),[w,y]=a.useState(!1),[v,L]=a.useState(()=>{try{return JSON.parse(sessionStorage.getItem(Se)||"[]")}catch{return[]}}),[R,f]=zt(5e3);a.useEffect(()=>{let b=!0;return(async()=>{const{status:c,data:l}=await t("GET","/brain/cards?limit=200").catch(()=>({status:0,data:null}));if(!b||c!==200)return;const k=Array.isArray(l)?l:(l==null?void 0:l.cards)??[],g=new Set(k.map(z=>(z.project??"").trim()).filter(Boolean));s([...g].sort((z,O)=>z.localeCompare(O)))})(),()=>{b=!1}},[t]);const S=b=>{h(null),i(c=>c.includes(b)?c.filter(l=>l!==b):[...c,b])},N=()=>{const b=ge(d.trim());b&&(h(null),i(c=>c.includes(b)?c:[...c,b]),r.includes(b)||s(c=>[...c,b].sort((l,k)=>l.localeCompare(k))),o(""))},A=async()=>{if(n.length===0){h("Pick at least one lane to nudge.");return}h(null),y(!0);const{status:b,data:c}=await t("POST","/brain/nudge",{lanes:n}).catch(()=>({status:0,data:null}));if(y(!1),b>=200&&b<300&&!(c!=null&&c.error)){const l=(c==null?void 0:c.nudged)??(c==null?void 0:c.lanes)??(c==null?void 0:c.sent)??null,k=(c==null?void 0:c.skipped)??[],g=Array.isArray(l)?l.map(Re).filter(Boolean):n,z=Array.isArray(k)?k.map(Et).filter(Boolean):[],O=`Nudged: ${g.length?g.join(", "):"none"}${z.length?` · Skipped: ${z.join(", ")}`:""}`;R(O,g.length>0);const M=new Date().toISOString();L(H=>{const D=[...g.map(x=>({lane:x,ts:M})),...H].slice(0,30);try{sessionStorage.setItem(Se,JSON.stringify(D))}catch{}return D}),i([])}else R(`Nudge failed — ${be(b,c)}`,!1)};return e.jsxs("div",{className:"nudge-box",children:[e.jsxs("div",{className:"ccc-section-title",style:{marginBottom:2},children:["📣 Nudge SC ",e.jsx("span",{className:"ccc-section-sub",children:"immediate reply-only mailbox check"})]}),e.jsxs("div",{className:"nudge-chips",children:[r.length===0&&e.jsx("span",{className:"muted-txt",children:"Loading lanes…"}),r.map(b=>e.jsx("button",{type:"button",className:`nudge-chip${n.includes(b)?" on":""}`,onClick:()=>S(b),"aria-pressed":n.includes(b),children:b},b))]}),e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("input",{className:"compose-input",style:{flex:"1 1 180px"},list:"nudge-lane-list",placeholder:"Other lane slug…",value:d,onChange:b=>o(b.target.value),onKeyDown:b=>{b.key==="Enter"&&(b.preventDefault(),N())}}),e.jsxs("datalist",{id:"nudge-lane-list",children:[r.map(b=>e.jsx("option",{value:b},b)),Object.entries(re).flatMap(([b,c])=>c.map(l=>e.jsx("option",{value:l},`${b}-${l}`)))]}),e.jsx("button",{type:"button",className:"btn-sm btn-secondary",onClick:N,children:"+ Add"}),e.jsx("button",{type:"button",className:"btn-sm btn-primary",onClick:A,disabled:w,children:w?e.jsx("span",{className:"spinner"}):`Nudge — check & reply now${n.length?` (${n.length})`:""}`})]}),u&&e.jsx("div",{className:"error-txt",style:{marginTop:6},children:u}),v.length>0&&e.jsx("div",{className:"nudge-log",children:v.map((b,c)=>e.jsxs("div",{children:["nudged ",b.lane," — ",new Date(b.ts).toLocaleTimeString()]},`${b.lane}-${b.ts}-${c}`))}),f]})}function Lt(t,r){var w;if(typeof t=="string")return{key:`s${r}`,label:t,kind:"",project:"",id:""};const s=/^memory\s+[0-9a-f-]{8,}/i.test(t.title??""),n=t.kind??t.type??t.source??(t.memory||t.memory_id||s?"memory":t.title?"card":""),i=t.title??t.memory??t.text??t.content??t.snippet??JSON.stringify(t),d=t.project??((w=t.metadata)==null?void 0:w.project)??"",o=String(t.id??t.card_id??t.memory_id??""),u=o&&!String(i).includes(o)?o:"",h=typeof t.score=="number"?t.score:null;return{key:`${u||i}-${r}`,label:i,kind:n,project:d,id:u,score:h}}function de(t,r){const s=[],n=/(\*\*[^*]+\*\*|`[^`]+`)/g;let i=0,d,o=0;for(;(d=n.exec(t))!==null;){d.index>i&&s.push(t.slice(i,d.index));const u=d[0];u.startsWith("**")?s.push(e.jsx("strong",{style:{color:"var(--heading)"},children:u.slice(2,-2)},`${r}-b${o++}`)):s.push(e.jsx("code",{style:{fontFamily:"var(--font-mono)",fontSize:12},children:u.slice(1,-1)},`${r}-c${o++}`)),i=d.index+u.length}return i<t.length&&s.push(t.slice(i)),s}function Ot({text:t}){const r=String(t??"").split(`
`);return e.jsx(e.Fragment,{children:r.map((s,n)=>{const i=s.match(/^(#{1,4})\s+(.*)$/);if(i)return e.jsx("div",{style:{fontWeight:700,color:"var(--heading)",fontSize:i[1].length<=1?15:14,margin:n?"10px 0 4px":"0 0 4px"},children:de(i[2],n)},n);const d=s.match(/^\s*[-*•]\s+(.*)$/);return d?e.jsxs("div",{style:{paddingLeft:14,textIndent:-10},children:["• ",de(d[1],n)]},n):s.trim()?e.jsx("div",{children:de(s,n)},n):e.jsx("div",{style:{height:8}},n)})})}function $t({call:t,onCelebrate:r}){const[s,n]=a.useState(""),[i,d]=a.useState(!1),[o,u]=a.useState(null),[h,w]=a.useState(null),[y,v]=a.useState(""),L=async()=>{const f=s.trim();if(!f){u("Type a question first.");return}if(i)return;u(null),d(!0),w(null),v(f);const{status:S,data:N}=await t("POST","/brain/ask",{question:f}).catch(()=>({status:0,data:null}));if(d(!1),S>=200&&S<300&&N&&!N.error){const A=N.answer??N.response??N.text??"",b=N.sources??N.citations??N.references??[];w({answer:A||"(no answer returned)",sources:Array.isArray(b)?b.map(Lt):[]}),A&&(r==null||r())}else N!=null&&N.error?u(typeof N.error=="string"?N.error:JSON.stringify(N.error)):u(be(S,N))},R=f=>{f.key==="Enter"&&!f.shiftKey&&(f.preventDefault(),L())};return e.jsx("div",{className:"lib-wrap",children:e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"ccc-section-title",children:["🧠 Ask Brain ",e.jsx("span",{className:"ccc-section-sub",children:"answers from your cards + memories"})]}),e.jsx("textarea",{className:"lib-search ccc-textarea",rows:3,placeholder:"Ask anything about the Empire… (Enter to send, Shift+Enter for a new line)",value:s,onChange:f=>{n(f.target.value),o&&u(null)},onKeyDown:R}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:8},children:[e.jsx("button",{className:"btn-sm btn-primary",onClick:L,disabled:i,children:i?e.jsx("span",{className:"spinner"}):"Ask"}),i&&e.jsx("span",{className:"muted-txt",children:"Thinking through your Brain…"}),o&&e.jsx("span",{className:"error-txt",children:o})]}),h&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"lib-count-row",style:{marginTop:14},children:["Q: ",y]}),e.jsx("div",{className:"ask-answer",style:{whiteSpace:"normal"},children:e.jsx(Ot,{text:h.answer})}),e.jsxs("div",{className:"ccc-section-title",style:{marginTop:14},children:["Sources ",e.jsxs("span",{className:"ccc-section-sub",children:[h.sources.length," cited"]})]}),h.sources.length===0&&e.jsx("div",{className:"muted-txt",children:"No sources returned."}),h.sources.map(f=>e.jsxs("div",{className:"ask-src",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,flexWrap:"wrap"},children:[f.kind&&e.jsx("span",{className:`tag ${f.kind==="memory"?"dim":"amber"}`,children:f.kind}),f.project&&e.jsx("span",{className:"tag",children:f.project}),f.id&&e.jsxs("span",{style:{color:"var(--text-dim)",fontFamily:"var(--font-mono)",fontSize:11},children:["#",f.id]}),f.score!=null&&e.jsx("span",{style:{color:"var(--text-dim)",fontSize:11,marginLeft:"auto"},children:f.score.toFixed(2)})]}),e.jsx("div",{style:{color:"var(--heading)",marginTop:3,maxHeight:60,overflow:"hidden"},children:f.label})]},f.key))]})]})})}const pe=50;function Pt(t,r){var u,h,w;const s=t.memory??t.text??t.content??t.data??"",n=t.tags??((u=t.metadata)==null?void 0:u.tags)??[],i=Array.isArray(n)?n:typeof n=="string"?n.split(",").map(y=>y.trim()).filter(Boolean):[],d=t.project??((h=t.metadata)==null?void 0:h.project)??"",o=t.created_at??t.updated_at??t.timestamp??((w=t.metadata)==null?void 0:w.created_at)??null;return{id:t.id??`m${r}`,text:typeof s=="string"?s:JSON.stringify(s),tags:i,project:d,ts:o}}function It({call:t}){const[r,s]=a.useState(""),[n,i]=a.useState(""),[d,o]=a.useState(""),[u,h]=a.useState(""),[w,y]=a.useState([]),[v,L]=a.useState(!1),[R,f]=a.useState(null),[S,N]=a.useState(pe),[A,b]=a.useState([]);a.useEffect(()=>{const g=setTimeout(()=>o(r.trim()),400);return()=>clearTimeout(g)},[r]),a.useEffect(()=>{const g=setTimeout(()=>h(n.trim()),400);return()=>clearTimeout(g)},[n]);const c=a.useCallback(async()=>{L(!0),f(null);const g=`/brain/memories?q=${encodeURIComponent(d)}&project=${encodeURIComponent(u)}&limit=200`,{status:z,data:O}=await t("GET",g).catch(()=>({status:0,data:null}));if(L(!1),z===200&&!(O!=null&&O.error)){const H=(Array.isArray(O)?O:(O==null?void 0:O.memories)??(O==null?void 0:O.results)??(O==null?void 0:O.items)??[]).map(Pt).sort((D,x)=>new Date(x.ts??0)-new Date(D.ts??0));y(H),N(pe),b(D=>[...new Set([...D,...H.map(x=>x.project).filter(Boolean)])].sort((x,j)=>x.localeCompare(j)))}else f(O!=null&&O.error?String(O.error):be(z,O))},[t,d,u]);a.useEffect(()=>{c()},[c]);const l=a.useMemo(()=>{const g=r.trim().toLowerCase(),z=n.trim().toLowerCase();return w.filter(O=>!(z&&!(O.project??"").toLowerCase().includes(z)||g&&!`${O.text} ${O.tags.join(" ")} ${O.project}`.toLowerCase().includes(g)))},[w,r,n]),k=l.slice(0,S);return e.jsx("div",{className:"lib-wrap",children:e.jsxs("div",{className:"ccc-section",children:[e.jsxs("div",{className:"lib-mode-toggle",children:[e.jsx("div",{className:"ccc-section-title",style:{margin:0},children:"🗂️ Memories"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{marginLeft:"auto"},onClick:c,disabled:v,children:v?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),e.jsxs("div",{className:"lib-controls",children:[e.jsx("input",{className:"lib-search",placeholder:"Search memories…",value:r,onChange:g=>s(g.target.value)}),e.jsx("input",{className:"lib-search",style:{maxWidth:220},list:"mem-proj-list",placeholder:"Project (all)",value:n,onChange:g=>i(g.target.value)}),e.jsx("datalist",{id:"mem-proj-list",children:A.map(g=>e.jsx("option",{value:g},g))})]}),R&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:R}),e.jsx("div",{className:"lib-count-row",children:v&&w.length===0?"Loading…":`Showing ${k.length} of ${l.length} memor${l.length===1?"y":"ies"} · newest first`}),!v&&!R&&l.length===0&&e.jsx("div",{className:"muted-txt",style:{padding:"20px 0",textAlign:"center"},children:r.trim()?`No memories match "${r.trim()}"`:"No memories match"}),k.map(g=>e.jsxs("div",{className:"mem-row",children:[e.jsx("div",{className:"mem-text",children:g.text}),e.jsxs("div",{className:"mem-meta",children:[g.project&&e.jsx("span",{className:"tag",children:g.project}),g.tags.map(z=>e.jsx("span",{className:"tag dim",children:z},z)),e.jsx("span",{style:{marginLeft:"auto"},children:g.ts?new Date(g.ts).toLocaleString():"—"})]})]},g.id)),l.length>S&&e.jsx("div",{style:{textAlign:"center",marginTop:10},children:e.jsxs("button",{className:"btn-sm btn-secondary",onClick:()=>N(g=>g+pe),children:["Load more (",l.length-S," left)"]})})]})})}function _t({targetSection:t,onClearTarget:r,onStartTour:s}){const n=a.useRef({});return a.useEffect(()=>{if(!t)return;const i=n.current[t];i&&i.scrollIntoView({behavior:"smooth",block:"start"}),r==null||r()},[t]),e.jsxs("div",{style:{padding:"20px 20px 32px",maxWidth:680},children:[e.jsxs("div",{className:"help-tour-cta",children:[e.jsxs("div",{className:"help-tour-cta-text",children:[e.jsx("div",{className:"help-tour-cta-title",children:"👑 Interactive Tour"}),"A quick 1-minute walkthrough of every panel and control in the Cockpit."]}),e.jsx("button",{className:"btn-sm btn-primary",onClick:s,children:"Start the Tour"})]}),e.jsx("div",{style:{marginBottom:16,fontSize:11,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase",color:"var(--text-dim)"},children:"Quick Reference"}),Ve.map(i=>e.jsxs("div",{className:"help-section",ref:d=>{n.current[i.id]=d},children:[e.jsx("div",{className:"help-section-h",children:i.title}),e.jsx("div",{className:"help-section-body",children:i.body})]},i.id)),e.jsxs("div",{className:"help-tips",children:[e.jsx("div",{className:"help-tips-title",children:"Tips"}),e.jsxs("div",{className:"help-tips-body",children:["Hard-refresh with Ctrl+Shift+R (or Cmd+Shift+R on Mac) if you see stale data after a deploy.",`
`,"Your gateway key is saved in this browser tab — closing the tab logs you out. Opening a new tab starts fresh.",`
`,"Click the ? icon in any panel header to jump straight to that panel's help section."]})]})]})}function Bt(){const t=a.useRef(!1),r=Je(),[s,n]=a.useState(()=>sessionStorage.getItem(se)??""),[i,d]=a.useState(!1),[o,u]=a.useState(null),[h,w]=a.useState(()=>/[?&#]to=/.test(window.location.hash||"")?"CCC":"Dashboard"),[y,v]=a.useState([]),[L,R]=a.useState(!1),[f,S]=a.useState(null),[N,A]=a.useState([]),[b,c]=a.useState(!1),[l,k]=a.useState(null),[g,z]=a.useState(!1),[O,M]=a.useState(0),[H,D]=a.useState(null),[x,j]=a.useState(0),C=a.useCallback(()=>j(E=>E+1),[]);a.useEffect(()=>{if(t.current)return;t.current=!0;const E=document.createElement("style");E.textContent=qe,document.head.appendChild(E)},[]),a.useEffect(()=>{if(!s)return;let E=!1;try{E=!!localStorage.getItem(ye)}catch{}if(!E){const B=setTimeout(()=>{M(0),z(!0)},1e3);return()=>clearTimeout(B)}},[s]);const $=a.useCallback(()=>{M(0),z(!0)},[]),P=a.useCallback(()=>{z(!1);try{localStorage.setItem(ye,"1")}catch{}},[]),W=a.useCallback(()=>{M(E=>E>=ke.length-1?(P(),E):E+1)},[P]),U=a.useCallback(()=>M(E=>Math.max(0,E-1)),[]),G=a.useCallback(E=>{D(E),w("Help")},[]),V=Qe(s),F=a.useCallback(async(E,B,J)=>{const Z=await V(E,B,J);return Z.status===401&&(sessionStorage.removeItem(se),n(""),d(!0)),Z},[V]);a.useEffect(()=>{if(!s){u(null);return}fetch(`${Ae}/health`).then(E=>E.json()).then(E=>u((E==null?void 0:E.status)==="ok")).catch(()=>u(!1))},[s]);const K=a.useCallback(async()=>{if(!s)return;R(!0),S(null);const{status:E,data:B}=await F("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(R(!1),E===200){const J=Array.isArray(B)?B:(B==null?void 0:B.items)??(B==null?void 0:B.cards)??[];v(J)}else S(`HTTP ${E}`)},[F,s]),p=a.useCallback(async()=>{if(!s)return;c(!0),k(null);const{status:E,data:B}=await F("GET","/brain/logs?limit=200").catch(()=>({status:0,data:null}));c(!1),E===200?A(Array.isArray(B)?B:(B==null?void 0:B.logs)??[]):k(`HTTP ${E}`)},[F,s]);a.useEffect(()=>{s&&(K(),p())},[s,K,p]),a.useEffect(()=>{if(!s)return;const E=setInterval(K,3e4);return()=>clearInterval(E)},[s,K]),a.useEffect(()=>{if(!s)return;const E=setInterval(p,3e4);return()=>clearInterval(E)},[s,p]);const m=E=>{sessionStorage.setItem(se,E),n(E),d(!1)},T=()=>{sessionStorage.removeItem(se),n(""),d(!1)},I=o===!0?"var(--green)":o===!1?"var(--red)":"var(--amber)",_=o===!0?"Online":o===!1?"Offline":"Checking",q=y.filter(E=>!me(E)).length,ee=q>0?`Approvals (${q})`:"Approvals",X=a.useMemo(()=>{const E=new Date;E.setHours(0,0,0,0);const B=Q=>{const ce=(Q.agent??"").toLowerCase(),te=(Q.content??"").toLowerCase();return ce==="mail_auto_responder"||te.includes("mail_auto_responder")||te.startsWith("mail_reply_")},J=N.find(B),Z=J?J.logged_at??J.timestamp??J.created_at:null,Le=N.filter(Q=>{const ce=Q.content??"",te=Q.logged_at??Q.timestamp??Q.created_at;return ce.startsWith("mail_reply_")&&te&&new Date(te)>=E}).length,fe=Z?(Date.now()-new Date(Z).getTime())/6e4:1/0;return{status:fe<10?"green":fe<20?"amber":"red",lastRunTs:Z,todayCount:Le}},[N]);return e.jsxs("div",{className:"kjle-root",children:[!s&&e.jsx(Xe,{onLogin:m,wrongKey:i}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("button",{className:"crown-btn",onClick:C,title:"Celebrate","aria-label":"Celebrate",children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(ne,{color:I,pulse:o===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:I},children:["GW ",_]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:r}),s&&e.jsx("button",{onClick:$,className:"btn-sm btn-secondary",style:{fontSize:11},title:"Replay the guided tour",children:"? Tour"}),s&&e.jsx("button",{onClick:T,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),s&&e.jsx("div",{className:"tabbar","data-tour":"tabbar",children:Ge.map(E=>e.jsx("button",{"data-tour":E==="Dashboard"?"tab-dashboard":void 0,className:`tab-btn${h===E?" active":""}`,onClick:()=>w(E),children:E==="Approvals"?ee:E},E))}),s&&e.jsx("div",{className:"tab-content",children:e.jsxs("div",{className:"tab-anim",children:[h==="Dashboard"&&e.jsx(et,{gwOk:o,waitingItems:y,waitingLoading:L,onRefreshWaiting:K,waitingErr:f,logs:N,logsLoading:b,call:F,onHelp:()=>G("Dashboard"),autoReplier:X}),h==="Approvals"&&e.jsx(tt,{items:y,loading:L,onRefresh:K,err:f,call:F,onHelp:()=>G("Approvals")}),h==="Mail"&&e.jsx(rt,{call:F,onHelp:()=>G("Mail")}),h==="Activity"&&e.jsx(st,{logs:N,loading:b,onRefresh:p,err:l,onHelp:()=>G("Activity")}),h==="Vault"&&e.jsx(nt,{call:F,onHelp:()=>G("Vault")}),h==="Products"&&e.jsx(ot,{onHelp:()=>G("Products")}),h==="Commands"&&e.jsx(it,{call:F,onHelp:()=>G("Commands")}),h==="Library"&&e.jsx(ut,{call:F}),h==="CCC"&&e.jsx(Ct,{call:F}),h==="Progress"&&e.jsx(xt,{call:F,onCelebrate:C}),h==="Ask Brain"&&e.jsx($t,{call:F,onCelebrate:C}),h==="Memories"&&e.jsx(It,{call:F}),h==="Help"&&e.jsx(_t,{targetSection:H,onClearTarget:()=>D(null),onStartTour:$})]},h)}),e.jsx(At,{shot:x}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(ne,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]}),g&&s&&e.jsx(ct,{step:O,steps:ke,onNext:W,onBack:U,onSkip:P,onTabChange:w})]})}ue.createRoot(document.getElementById("root")).render(e.jsx($e.StrictMode,{children:e.jsx(Bt,{})}));
