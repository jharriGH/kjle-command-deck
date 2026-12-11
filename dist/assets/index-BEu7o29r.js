import{r as p,a as U,R as V}from"./react-wGySg1uH.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const t of s)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&l(r)}).observe(document,{childList:!0,subtree:!0});function a(s){const t={};return s.integrity&&(t.integrity=s.integrity),s.referrerPolicy&&(t.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?t.credentials="include":s.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function l(s){if(s.ep)return;s.ep=!0;const t=a(s);fetch(s.href,t)}})();var H={exports:{}},E={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q=p,J=Symbol.for("react.element"),Q=Symbol.for("react.fragment"),Z=Object.prototype.hasOwnProperty,X=q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ee={key:!0,ref:!0,__self:!0,__source:!0};function K(i,o,a){var l,s={},t=null,r=null;a!==void 0&&(t=""+a),o.key!==void 0&&(t=""+o.key),o.ref!==void 0&&(r=o.ref);for(l in o)Z.call(o,l)&&!ee.hasOwnProperty(l)&&(s[l]=o[l]);if(i&&i.defaultProps)for(l in o=i.defaultProps,o)s[l]===void 0&&(s[l]=o[l]);return{$$typeof:J,type:i,key:t,ref:r,props:s,_owner:X.current}}E.Fragment=Q;E.jsx=K;E.jsxs=K;H.exports=E;var e=H.exports,D={},$=U;D.createRoot=$.createRoot,D.hydrateRoot=$.hydrateRoot;const W="https://kj-ai-gateway.onrender.com",T="gw_key",te=[{project:"kj-ai-gateway",key:"ANTHROPIC_API_KEY"},{project:"kj-ai-gateway",key:"GATEWAY_KEYS"},{project:"kj-ai-gateway",key:"BRAIN_KEY"},{project:"kj-ai-gateway",key:"KJE_COSTS_SERVICE_KEY"},{project:"kj-ai-gateway",key:"KJE_COSTS_SUPABASE_URL"},{project:"kje-mcp",key:"DISPATCH_KEY"},{project:"kje-mcp",key:"BRAIN_KEY"},{project:"empire",key:"GITHUB_PAT"},{project:"empire",key:"RENDER_API_KEY"},{project:"empire",key:"RAILWAY_TOKEN"}],_={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},ae=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],oe=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],ne=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands"],se=`
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Share+Tech+Mono&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #010810; height: 100%; }
#root { height: 100%; }

@keyframes pulse-dot {
  0%, 100% { opacity: 1; box-shadow: 0 0 4px currentColor; }
  50%       { opacity: 0.3; box-shadow: none; }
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
  font-family: 'Rajdhani', sans-serif;
  background: #010810;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  position: relative;
  color: #e0f4ff;
  display: flex;
  flex-direction: column;
}
.kjle-root::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: radial-gradient(circle, #002233 1px, transparent 1px);
  background-size: 24px 24px;
  pointer-events: none;
  z-index: 0;
  opacity: 0.5;
}
.scanlines {
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg, transparent, transparent 2px,
    rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px
  );
  pointer-events: none;
  z-index: 10;
}

.panel {
  background: #000D1A;
  border: 1px solid #002233;
  box-shadow: inset 0 1px 0 rgba(0,229,255,0.13);
  position: relative;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
  animation: fade-up 0.5s ease both;
  display: flex;
  flex-direction: column;
}
.panel:hover {
  border-color: rgba(0,229,255,0.27);
  box-shadow: inset 0 1px 0 rgba(0,229,255,0.13), 0 0 12px rgba(0,229,255,0.08);
}
.panel::before {
  content: ''; position: absolute; top: -1px; left: -1px;
  width: 6px; height: 6px;
  border-top: 1px solid #00E5FF; border-left: 1px solid #00E5FF; z-index: 5;
}
.panel::after {
  content: ''; position: absolute; bottom: -1px; right: -1px;
  width: 6px; height: 6px;
  border-bottom: 1px solid #00E5FF; border-right: 1px solid #00E5FF; z-index: 5;
}
.panel.gold-corners::before, .panel.gold-corners::after { border-color: #FFD700; }
.panel.green-corners::before, .panel.green-corners::after { border-color: #00FF88; }
.panel.amber-corners::before, .panel.amber-corners::after { border-color: #FFAA00; }

.panel-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 7px 10px 5px; border-bottom: 1px solid #002233; flex-shrink: 0;
}
.panel-label {
  font-family: 'Rajdhani', sans-serif; font-size: 8px; font-weight: 700;
  letter-spacing: 0.2em; text-transform: uppercase; color: #004455;
}
.panel-badge {
  font-family: 'Share Tech Mono', monospace; font-size: 8px; color: #00E5FF; letter-spacing: 0.06em;
}
.panel-badge.gold  { color: #FFD700; }
.panel-badge.green { color: #00FF88; }
.panel-badge.amber { color: #FFAA00; }

.panel-body {
  flex: 1; padding: 7px 10px; overflow-y: auto; overflow-x: hidden;
  scrollbar-width: thin; scrollbar-color: #002233 transparent;
}

.topbar {
  height: 50px; background: #000810;
  border-bottom: 1px solid rgba(255,215,0,0.2);
  display: flex; flex-direction: column;
  animation: slide-down 0.4s ease both; flex-shrink: 0; z-index: 100; position: relative;
}
.topbar-inner {
  flex: 1; display: flex; align-items: center;
  justify-content: space-between; padding: 0 16px;
}
.gold-rule {
  height: 1px;
  background: linear-gradient(90deg,
    transparent 0%, rgba(255,215,0,0.08) 10%,
    rgba(255,215,0,0.65) 50%,
    rgba(255,215,0,0.08) 90%, transparent 100%);
  flex-shrink: 0;
}
.sdot {
  display: inline-block; border-radius: 50%; flex-shrink: 0;
}
.sdot.pulse { animation: pulse-dot 1.8s ease-in-out infinite; }

.bbar {
  height: 24px; background: #000810;
  border-top: 1px solid rgba(255,215,0,0.1);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 14px; flex-shrink: 0; position: relative; z-index: 100;
}

.login-overlay {
  position: fixed; inset: 0; background: rgba(1,8,16,0.97);
  display: flex; align-items: center; justify-content: center;
  z-index: 999;
}
.login-box {
  background: #000D1A; border: 1px solid rgba(0,229,255,0.4);
  padding: 32px 40px; min-width: 320px; text-align: center;
  position: relative;
}
.login-box::before {
  content: ''; position: absolute; top: -1px; left: -1px;
  width: 10px; height: 10px;
  border-top: 2px solid #00E5FF; border-left: 2px solid #00E5FF;
}
.login-box::after {
  content: ''; position: absolute; bottom: -1px; right: -1px;
  width: 10px; height: 10px;
  border-bottom: 2px solid #00E5FF; border-right: 2px solid #00E5FF;
}
.login-input {
  width: 100%; background: #010810; border: 1px solid #002233; color: #e0f4ff;
  font-family: 'Share Tech Mono', monospace; font-size: 13px;
  padding: 8px 12px; margin: 14px 0 10px; letter-spacing: 0.08em;
  outline: none;
}
.login-input:focus { border-color: rgba(0,229,255,0.5); }
.login-btn {
  background: rgba(0,229,255,0.1); border: 1px solid #00E5FF; color: #00E5FF;
  font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 13px;
  letter-spacing: 0.18em; text-transform: uppercase; padding: 7px 24px;
  cursor: pointer; width: 100%; transition: background 0.15s;
}
.login-btn:hover { background: rgba(0,229,255,0.18); }

.spinner {
  display: inline-block; width: 10px; height: 10px;
  border: 1.5px solid rgba(0,229,255,0.2); border-top-color: #00E5FF;
  border-radius: 50%; animation: spin 0.7s linear infinite; vertical-align: middle;
}

.row-item {
  padding: 5px 0; border-bottom: 1px solid rgba(0,34,51,0.8);
  font-size: 11px; line-height: 1.4;
}
.row-item:last-child { border-bottom: none; }

.tag {
  display: inline-block; font-family: 'Share Tech Mono', monospace;
  font-size: 8px; padding: 1px 5px; border-radius: 2px;
  background: rgba(0,229,255,0.1); color: #00E5FF; letter-spacing: 0.06em;
  margin-right: 4px; white-space: nowrap;
}
.tag.gold  { background: rgba(255,215,0,0.1); color: #FFD700; }
.tag.green { background: rgba(0,255,136,0.1); color: #00FF88; }
.tag.amber { background: rgba(255,170,0,0.1); color: #FFAA00; }

.compose-input {
  width: 100%; background: #010810; border: 1px solid #002233; color: #e0f4ff;
  font-family: 'Share Tech Mono', monospace; font-size: 11px;
  padding: 5px 8px; resize: none; outline: none;
}
.compose-input:focus { border-color: rgba(0,229,255,0.4); }

.btn-sm {
  font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 10px;
  letter-spacing: 0.16em; text-transform: uppercase; padding: 4px 10px;
  border: 1px solid; cursor: pointer; transition: background 0.15s;
}
.btn-sm:disabled { opacity: 0.4; cursor: default; }
.btn-cyan  { border-color: #00E5FF; color: #00E5FF; background: rgba(0,229,255,0.07); }
.btn-cyan:hover  { background: rgba(0,229,255,0.16); }
.btn-gold  { border-color: #FFD700; color: #FFD700; background: rgba(255,215,0,0.07); }
.btn-gold:hover  { background: rgba(255,215,0,0.16); }
.btn-green { border-color: #00FF88; color: #00FF88; background: rgba(0,255,136,0.07); }
.btn-green:hover { background: rgba(0,255,136,0.16); }
.btn-amber { border-color: #FFAA00; color: #FFAA00; background: rgba(255,170,0,0.07); }
.btn-amber:hover { background: rgba(255,170,0,0.16); }
.btn-deny {
  font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 10px;
  letter-spacing: 0.16em; text-transform: uppercase; padding: 4px 8px;
  border: 1px solid #FF2244; color: #FF2244; background: rgba(255,34,68,0.07);
  cursor: pointer; transition: background 0.15s;
}
.btn-deny:hover { background: rgba(255,34,68,0.16); }
.btn-deny:disabled { opacity: 0.4; cursor: default; }

.vault-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 4px 0; border-bottom: 1px solid rgba(0,34,51,0.6);
}
.vault-row:last-child { border-bottom: none; }

.lane-row {
  display: flex; align-items: baseline; gap: 6px;
  padding: 4px 0; border-bottom: 1px solid rgba(0,34,51,0.6);
}
.lane-row:last-child { border-bottom: none; }

.error-txt { color: #FF2244; font-family: 'Share Tech Mono', monospace; font-size: 10px; }

/* -------------------------------------------------------------------------
   STATUS STRIP
   ------------------------------------------------------------------------- */
.status-strip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  height: 34px;
  flex-shrink: 0;
  background: #000810;
  border-bottom: 1px solid rgba(0,34,51,0.9);
  position: relative;
  z-index: 50;
  overflow-x: auto;
  scrollbar-width: none;
}
.status-strip::-webkit-scrollbar { display: none; }
.svc-pill {
  display: flex; align-items: center; gap: 4px; flex-shrink: 0;
}
.svc-name {
  font-family: 'Share Tech Mono', monospace; font-size: 8px;
  letter-spacing: 0.1em; color: #004455;
}
.strip-sep {
  width: 1px; height: 14px; background: #002233; flex-shrink: 0; margin: 0 2px;
}
.strip-stat {
  display: flex; align-items: center; gap: 4px; flex-shrink: 0;
}
.strip-label {
  font-family: 'Rajdhani', sans-serif; font-size: 8px; font-weight: 700;
  letter-spacing: 0.14em; text-transform: uppercase; color: #003344;
}
.strip-val {
  font-family: 'Share Tech Mono', monospace; font-size: 10px; font-weight: 700;
  letter-spacing: 0.06em;
}
.strip-val.amber { color: #FFAA00; }
.strip-val.red   { color: #FF2244; }
.strip-val.green { color: #00FF88; }
.strip-val.neutral { color: #004455; }

/* -------------------------------------------------------------------------
   TAB BAR
   ------------------------------------------------------------------------- */
.tabbar {
  display: flex;
  background: #000810;
  border-bottom: 1px solid rgba(0,34,51,0.9);
  flex-shrink: 0;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 0 8px;
  position: relative;
  z-index: 50;
  gap: 0;
}
.tabbar::-webkit-scrollbar { display: none; }
.tab-btn {
  font-family: 'Rajdhani', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #004455;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  padding: 8px 13px 6px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: color 0.15s, border-color 0.15s;
}
.tab-btn:hover { color: #00BFFF; }
.tab-btn.active { color: #FFD700; border-bottom-color: #FFD700; }

/* -------------------------------------------------------------------------
   TAB CONTENT AREA
   ------------------------------------------------------------------------- */
.tab-content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: #002233 transparent;
  position: relative;
  z-index: 2;
}

/* -------------------------------------------------------------------------
   DASHBOARD VIEW
   ------------------------------------------------------------------------- */
.dash-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 10px;
}
@media (max-width: 640px) {
  .dash-grid { grid-template-columns: 1fr; }
}
.dash-section-label {
  font-family: 'Rajdhani', sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #004455;
  margin-bottom: 5px;
  padding-bottom: 3px;
  border-bottom: 1px solid #001a2a;
}
.dash-compact-row {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 0;
  border-bottom: 1px solid rgba(0,34,51,0.7);
  min-height: 28px;
}
.dash-compact-row:last-child { border-bottom: none; }
.dash-compact-title {
  flex: 1;
  font-size: 11px;
  font-weight: 700;
  color: #e0f4ff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.dash-log-row {
  padding: 4px 0;
  border-bottom: 1px solid rgba(0,34,51,0.7);
}
.dash-log-row:last-child { border-bottom: none; }
.muted-txt {
  color: #003344; font-size: 10px;
  font-family: 'Share Tech Mono', monospace;
  padding: 4px 0;
}

/* -------------------------------------------------------------------------
   APPROVAL CARDS
   ------------------------------------------------------------------------- */
.apv-wrap {
  padding: 10px;
}
.apv-card {
  background: #000D1A;
  border: 1px solid #002233;
  margin-bottom: 12px;
  padding: 14px 16px;
  transition: border-color 0.2s;
  position: relative;
  animation: fade-up 0.4s ease both;
}
.apv-card::before {
  content: ''; position: absolute; top: -1px; left: -1px;
  width: 5px; height: 5px;
  border-top: 1px solid #FFAA00; border-left: 1px solid #FFAA00;
}
.apv-card::after {
  content: ''; position: absolute; bottom: -1px; right: -1px;
  width: 5px; height: 5px;
  border-bottom: 1px solid #FFAA00; border-right: 1px solid #FFAA00;
}
.apv-card:hover { border-color: rgba(255,170,0,0.3); }
.apv-title-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.apv-title {
  flex: 1;
  min-width: 0;
  font-family: 'Rajdhani', sans-serif;
  font-weight: 700;
  font-size: 14px;
  color: #e0f4ff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.3;
}
.apv-expand-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #003344;
  font-size: 13px;
  padding: 0 2px;
  line-height: 1;
  flex-shrink: 0;
  transition: color 0.15s;
  margin-top: 1px;
}
.apv-expand-btn:hover { color: #00E5FF; }
.apv-summary {
  font-size: 11px;
  font-family: 'Share Tech Mono', monospace;
  color: #006677;
  margin-top: 6px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.apv-summary.expanded {
  display: block;
  -webkit-line-clamp: unset;
  overflow: visible;
}
.apv-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 7px;
  flex-wrap: wrap;
}
.apv-age {
  font-family: 'Share Tech Mono', monospace;
  font-size: 9px;
  color: #003344;
}
.apv-actions {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 10px;
  flex-wrap: wrap;
}
.apv-reply-input {
  flex: 1;
  min-width: 100px;
  background: #010810;
  border: 1px solid #002233;
  color: #e0f4ff;
  font-family: 'Share Tech Mono', monospace;
  font-size: 10px;
  padding: 4px 7px;
  outline: none;
}
.apv-reply-input:focus { border-color: rgba(0,229,255,0.4); }
.apv-flash {
  font-family: 'Share Tech Mono', monospace;
  font-size: 9px;
  margin-top: 5px;
  letter-spacing: 0.06em;
}
.apv-empty {
  padding: 24px 10px;
  text-align: center;
  font-family: 'Share Tech Mono', monospace;
  font-size: 11px;
  color: #003344;
  letter-spacing: 0.08em;
}

/* -------------------------------------------------------------------------
   PRODUCTS TAB
   ------------------------------------------------------------------------- */
.prod-wrap {
  padding: 10px 12px;
}
.prod-search {
  width: 100%;
  background: #010810;
  border: 1px solid #002233;
  color: #e0f4ff;
  font-family: 'Share Tech Mono', monospace;
  font-size: 11px;
  padding: 7px 11px;
  outline: none;
  margin-bottom: 4px;
}
.prod-search:focus { border-color: rgba(0,229,255,0.4); }
.prod-search::placeholder { color: #003344; }
.prod-group-header {
  font-family: 'Rajdhani', sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #004455;
  text-transform: uppercase;
  margin: 16px 0 6px;
  border-bottom: 1px solid #001a2a;
  padding-bottom: 3px;
}
.prod-tiles {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 5px;
}
@media (max-width: 480px) {
  .prod-tiles { grid-template-columns: 1fr 1fr; }
}
.prod-tile {
  display: block;
  background: rgba(0,229,255,0.04);
  border: 1px solid rgba(0,229,255,0.1);
  color: #00E5FF;
  font-family: 'Rajdhani', sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  padding: 8px 9px;
  text-align: center;
  transition: background 0.15s, border-color 0.15s;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.prod-tile:hover {
  background: rgba(0,229,255,0.15);
  border-color: rgba(0,229,255,0.4);
}
.prod-tile.svc {
  background: rgba(255,170,0,0.04);
  border-color: rgba(255,170,0,0.1);
  color: #FFAA00;
}
.prod-tile.svc:hover {
  background: rgba(255,170,0,0.15);
  border-color: rgba(255,170,0,0.4);
}

/* -------------------------------------------------------------------------
   FULL-TAB PANELS (Mail, Activity, Vault, Commands)
   ------------------------------------------------------------------------- */
.full-tab-panel {
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 0;
  min-height: 0;
}
`;function re(){const[i,o]=p.useState("");return p.useEffect(()=>{const a=()=>{const s=new Date;o(`${String(s.getUTCHours()).padStart(2,"0")}:${String(s.getUTCMinutes()).padStart(2,"0")}:${String(s.getUTCSeconds()).padStart(2,"0")}Z`)};a();const l=setInterval(a,1e3);return()=>clearInterval(l)},[]),i}function P({color:i,pulse:o=!1,size:a=5}){return e.jsx("span",{className:`sdot${o?" pulse":""}`,style:{width:a,height:a,background:i,boxShadow:`0 0 4px ${i}`,color:i}})}function R({label:i,badge:o,badgeClass:a="",cornerClass:l="",className:s="",style:t={},children:r,refreshing:u}){return e.jsxs("div",{className:`panel ${l} ${s}`,style:t,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:i}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6},children:[u&&e.jsx("span",{className:"spinner"}),o&&e.jsx("span",{className:`panel-badge ${a}`,children:o})]})]}),e.jsx("div",{className:"panel-body",children:r})]})}function I(i){if(!i)return"—";const o=(Date.now()-new Date(i).getTime())/1e3;return o<5?"just now":o<60?`${Math.floor(o)}s ago`:o<3600?`${Math.floor(o/60)}m ago`:o<86400?`${Math.floor(o/3600)}h ago`:`${Math.floor(o/86400)}d ago`}function ie(i){return p.useCallback(async(a,l,s=null)=>{const t={method:a,headers:{"x-api-key":i,"Content-Type":"application/json"}};s&&(t.body=JSON.stringify(s));const r=await fetch(`${W}${l}`,t);return{status:r.status,data:r.status!==204?await r.json().catch(()=>null):null}},[i])}function le({onLogin:i,wrongKey:o}){const[a,l]=p.useState(""),s=t=>{t.preventDefault(),a.trim()&&i(a.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:s,children:[e.jsx("div",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:20,color:"#FFD700",letterSpacing:"0.1em"},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#004455",marginTop:6,letterSpacing:"0.1em"},children:"GATEWAY KEY REQUIRED"}),o&&e.jsx("div",{style:{marginTop:10,color:"#FF2244",fontFamily:"'Share Tech Mono',monospace",fontSize:10},children:"WRONG KEY — TRY AGAIN"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:a,onChange:t=>l(t.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"AUTHENTICATE"})]})})}function ce({gwOk:i,waitingCount:o,errorCount:a}){const l=[{name:"GATEWAY",up:i===!0,down:i===!1},{name:"BRAIN",up:null,down:null},{name:"DISPATCH",up:null,down:null},{name:"SENDER",up:null,down:null}],s=t=>t.up===!0?"#00FF88":t.down===!0?"#FF2244":"#FFAA00";return e.jsxs("div",{className:"status-strip",children:[l.map((t,r)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(P,{color:s(t),size:5,pulse:t.up===!0}),e.jsx("span",{className:"svc-name",children:t.name}),r<l.length-1&&e.jsx("span",{style:{width:1,height:10,background:"#001a2a",display:"inline-block",marginLeft:6}})]},t.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"COST TODAY"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"WAITING"}),e.jsx("span",{className:`strip-val ${o>0?"amber":"neutral"}`,children:o})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"ERRORS"}),e.jsx("span",{className:`strip-val ${a>0?"red":"neutral"}`,children:a})]})]})}function pe({gwOk:i,waitingItems:o,waitingLoading:a,onRefreshWaiting:l,waitingErr:s,logs:t,logsLoading:r,call:u}){const[b,y]=p.useState({}),[d,S]=p.useState({}),v=t.filter(m=>m.level==="error").length,F=o.slice(0,3),w=t.slice(0,5),x=async(m,n)=>{y(c=>({...c,[m]:!0}));const{status:h}=await u("POST","/brain/respond",{title:m,action:n}).catch(()=>({status:0}));y(c=>({...c,[m]:!1})),S(c=>({...c,[m]:{ok:h===200,msg:h===200?`${n} sent`:`HTTP ${h}`}})),h===200&&l()},A=m=>({error:"#FF2244",warn:"#FFAA00",info:"#00E5FF"})[m]??"#004455";return e.jsxs("div",{children:[e.jsx(ce,{gwOk:i,waitingCount:o.length,errorCount:v}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting On You ",a&&e.jsx("span",{className:"spinner"})]}),s&&e.jsx("div",{className:"error-txt",children:s}),F.length===0&&!a&&!s&&e.jsx("div",{className:"muted-txt",children:"nothing waiting"}),F.map(m=>{const n=m.title??m.id??"",h=m.type==="approve",c=b[n],g=d[n];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:n,children:n}),h?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",style:{padding:"2px 7px",fontSize:9},disabled:c,onClick:()=>x(n,"approve"),children:c?"…":"✓"}),e.jsx("button",{className:"btn-deny",style:{padding:"2px 7px",fontSize:9},disabled:c,onClick:()=>x(n,"deny"),children:c?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-cyan",style:{padding:"2px 7px",fontSize:9},disabled:c,onClick:()=>x(n,"approve"),children:c?"…":"→"})]}),g&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:g.ok?"#00FF88":"#FF2244",paddingLeft:2},children:[g.ok?"✓ ":"✗ ",g.msg]})]},n)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent Activity ",r&&e.jsx("span",{className:"spinner"})]}),w.length===0&&!r&&e.jsx("div",{className:"muted-txt",children:"no activity"}),w.map((m,n)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:2},children:[m.level&&e.jsxs("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:A(m.level),letterSpacing:"0.08em"},children:["[",m.level.toUpperCase(),"]"]}),m.project&&e.jsx("span",{className:"tag",children:m.project}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",marginLeft:"auto"},children:I(m.timestamp??m.created_at)})]}),e.jsx("div",{style:{fontSize:10,color:"#7ab",fontFamily:"'Share Tech Mono',monospace",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:m.content??m.summary??""})]},m.id??n))]})]})]})}function de({items:i,loading:o,onRefresh:a,err:l,call:s}){const[t,r]=p.useState({}),[u,b]=p.useState({}),[y,d]=p.useState({}),[S,v]=p.useState({}),F=x=>r(A=>({...A,[x]:!A[x]})),w=async(x,A,m)=>{d(c=>({...c,[x]:!0})),v(c=>({...c,[x]:null}));const n={title:x,action:A};m!=null&&m.trim()&&(n.text=m.trim());const{status:h}=await s("POST","/brain/respond",n).catch(()=>({status:0}));d(c=>({...c,[x]:!1})),h===200?(v(c=>({...c,[x]:{ok:!0,msg:`${A} sent`}})),b(c=>({...c,[x]:""})),a()):v(c=>({...c,[x]:{ok:!1,msg:`HTTP ${h}`}}))};return e.jsxs("div",{className:"apv-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"#004455",letterSpacing:"0.1em"},children:[i.length," ITEM",i.length!==1?"S":""," WAITING"]}),e.jsx("button",{className:"btn-sm btn-cyan",onClick:a,disabled:o,children:o?e.jsx("span",{className:"spinner"}):"↻ REFRESH"})]}),l&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:l}),!o&&!l&&i.length===0&&e.jsx("div",{className:"apv-empty",children:"— INBOX ZERO —"}),i.map((x,A)=>{var z;const m=x.id??x.title??String(A),n=x.title??m,h=x.type==="approve",c=!!t[m],g=y[n],N=S[n],j=I(x.created_at);return e.jsxs("div",{className:"apv-card",children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:n,children:n}),x.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>F(m),title:c?"collapse":"expand",children:c?"▲":"▼"})]}),x.summary&&e.jsx("div",{className:`apv-summary${c?" expanded":""}`,children:x.summary}),e.jsxs("div",{className:"apv-meta",children:[x.project&&e.jsx("span",{className:"tag amber",children:x.project}),e.jsx("span",{className:"apv-age",children:j}),e.jsx("span",{className:"tag",style:{background:"rgba(0,34,51,0.4)",color:"#005566"},children:x.type??"pending"})]}),e.jsx("div",{className:"apv-actions",children:h?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:g,onClick:()=>w(n,"approve",""),children:g?"…":"✓ APPROVE"}),e.jsx("button",{className:"btn-deny",disabled:g,onClick:()=>w(n,"deny",""),children:g?"…":"✗ DENY"})]}):e.jsxs(e.Fragment,{children:[e.jsx("input",{className:"apv-reply-input",placeholder:"reply…",value:u[n]??"",onChange:C=>b(M=>({...M,[n]:C.target.value}))}),e.jsx("button",{className:"btn-sm btn-cyan",disabled:g||!((z=u[n])!=null&&z.trim()),onClick:()=>w(n,"answer",u[n]),children:g?"…":"SEND"}),e.jsx("button",{className:"btn-sm btn-green",disabled:g,onClick:()=>w(n,"approve",u[n]),children:g?"…":"✓"}),e.jsx("button",{className:"btn-deny",disabled:g,onClick:()=>w(n,"deny",""),children:g?"…":"✗"})]})}),N&&e.jsxs("div",{className:"apv-flash",style:{color:N.ok?"#00FF88":"#FF2244"},children:[N.ok?"✓ ":"✗ ",N.msg]})]},m)})]})}function me({call:i}){const[o,a]=p.useState([]),[l,s]=p.useState(!1),[t,r]=p.useState(null),[u,b]=p.useState(""),y=p.useCallback(async()=>{s(!0),r(null);const d=`/brain/cards?limit=30${u?`&project=${encodeURIComponent(u)}`:""}`,{status:S,data:v}=await i("GET",d).catch(()=>({status:0,data:null}));s(!1),S===200?a(Array.isArray(v)?v:(v==null?void 0:v.cards)??[]):r(`HTTP ${S}`)},[i,u]);return p.useEffect(()=>{y()},[y]),p.useEffect(()=>{const d=setInterval(y,3e4);return()=>clearInterval(d)},[y]),e.jsx("div",{className:"full-tab-panel",children:e.jsxs(R,{label:"Mail · Brain Cards",badge:"30S",badgeClass:"amber",cornerClass:"amber-corners",style:{flex:1,minHeight:0},refreshing:l,children:[e.jsxs("div",{style:{display:"flex",gap:4,marginBottom:6},children:[e.jsx("input",{className:"compose-input",style:{flex:1,fontSize:10,padding:"3px 6px"},placeholder:"filter project…",value:u,onChange:d=>b(d.target.value)}),e.jsx("button",{className:"btn-sm btn-cyan",onClick:y,children:"↻"})]}),t&&e.jsx("div",{className:"error-txt",children:t}),o.map((d,S)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:2},children:[d.project&&e.jsx("span",{className:"tag gold",children:d.project}),d.status&&e.jsx("span",{className:`tag ${d.status==="open"?"amber":"green"}`,children:d.status}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344"},children:I(d.created_at)})]}),e.jsx("div",{style:{fontWeight:700,fontSize:12,color:"#e0f4ff",lineHeight:1.3},children:d.title}),d.content&&e.jsx("div",{style:{fontSize:10,color:"#006677",marginTop:2,fontFamily:"'Share Tech Mono',monospace",whiteSpace:"pre-wrap",maxHeight:40,overflow:"hidden"},children:d.content})]},d.id??S)),!l&&!t&&o.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no cards"})]})})}function he({logs:i,loading:o,onRefresh:a,err:l}){const s=t=>({error:"#FF2244",warn:"#FFAA00",info:"#00E5FF"})[t]??"#004455";return e.jsx("div",{className:"full-tab-panel",children:e.jsxs(R,{label:"Activity · Brain Logs",badge:"30S",badgeClass:"amber",cornerClass:"amber-corners",style:{flex:1,minHeight:0},refreshing:o,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-cyan",onClick:a,children:"↻"})}),l&&e.jsx("div",{className:"error-txt",children:l}),i.map((t,r)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:2},children:[t.level&&e.jsxs("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:s(t.level),letterSpacing:"0.08em"},children:["[",t.level.toUpperCase(),"]"]}),t.project&&e.jsx("span",{className:"tag",children:t.project}),t.source&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344"},children:t.source}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",marginLeft:"auto"},children:I(t.timestamp??t.created_at)})]}),e.jsx("div",{style:{fontSize:10,color:"#7ab",fontFamily:"'Share Tech Mono',monospace",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:36,overflow:"hidden"},children:t.content??t.summary??""})]},t.id??r)),!o&&!l&&i.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no logs"})]})})}function ge({call:i}){const[o,a]=p.useState({}),[l,s]=p.useState({}),[t,r]=p.useState({}),[u,b]=p.useState(!1),[y,d]=p.useState({project:"",service:"",key:"",value:""}),[S,v]=p.useState(null),F=(n,h)=>`${n}/${h}`,w=async(n,h)=>{const c=F(n,h);s(j=>({...j,[c]:!0})),r(j=>({...j,[c]:null}));const{status:g,data:N}=await i("GET",`/brain/vault/${encodeURIComponent(n)}/${encodeURIComponent(h)}/reveal`).catch(()=>({status:0,data:null}));s(j=>({...j,[c]:!1})),g===200&&(N==null?void 0:N.value)!==void 0?a(j=>({...j,[c]:{value:N.value,visible:!0}})):r(j=>({...j,[c]:`HTTP ${g}`}))},x=(n,h)=>{const c=F(n,h);a(g=>({...g,[c]:{...g[c],visible:!1}}))},A=n=>{var h;return(h=navigator.clipboard)==null?void 0:h.writeText(n).catch(()=>{})},m=async n=>{n.preventDefault(),v("loading");const{status:h}=await i("POST","/brain/vault",y).catch(()=>({status:0}));h===200||h===201?(v({ok:!0,msg:`${y.key} saved`}),d({project:"",service:"",key:"",value:""}),setTimeout(()=>{v(null),b(!1)},2500)):v({ok:!1,msg:`HTTP ${h}`})};return e.jsx("div",{className:"full-tab-panel",children:e.jsxs(R,{label:"Vault · Keys",badge:"GATEWAY",badgeClass:"gold",cornerClass:"gold-corners",style:{flex:1,minHeight:0},children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-gold",onClick:()=>{b(n=>!n),v(null)},children:u?"CANCEL":"+ ADD"})}),u&&e.jsxs("form",{onSubmit:m,style:{marginBottom:8,display:"flex",flexDirection:"column",gap:4,borderBottom:"1px solid #002233",paddingBottom:8},children:[["project","service","key"].map(n=>e.jsx("input",{className:"compose-input",placeholder:n,value:y[n],onChange:h=>d(c=>({...c,[n]:h.target.value}))},n)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:y.value,onChange:n=>d(h=>({...h,value:n.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-gold",disabled:S==="loading",children:S==="loading"?"…":"SAVE TO VAULT"}),S&&S!=="loading"&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:S.ok?"#00FF88":"#FF2244"},children:[S.ok?"✓ ":"✗ ",S.msg]})]}),te.map(({project:n,key:h})=>{const c=F(n,h),g=o[c],N=l[c],j=t[c];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",alignItems:"flex-start",gap:3},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"tag gold",children:n}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#7ab"},children:h})]}),!(g!=null&&g.visible)&&e.jsx("button",{className:"btn-sm btn-gold",style:{fontSize:8},onClick:()=>w(n,h),disabled:N,children:N?e.jsx("span",{className:"spinner"}):"REVEAL"})]}),(g==null?void 0:g.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"#00FF88",wordBreak:"break-all",flex:1},children:g.value}),e.jsx("button",{className:"btn-sm btn-green",style:{fontSize:7,padding:"1px 5px"},onClick:()=>A(g.value),children:"COPY"}),e.jsx("button",{className:"btn-sm btn-cyan",style:{fontSize:7,padding:"1px 5px"},onClick:()=>x(n,h),children:"HIDE"})]}),j&&e.jsx("div",{className:"error-txt",style:{fontSize:9},children:j})]},c)})]})})}function xe(){const[i,o]=p.useState(""),a=i.trim().toLowerCase(),l=(t,r,u=!1)=>{const b=a?r.filter(([y,d])=>y.toLowerCase().includes(a)||d.toLowerCase().includes(a)):r;return b.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:t}),e.jsx("div",{className:"prod-tiles",children:b.map(([y,d])=>e.jsx("a",{href:d,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${u?" svc":""}`,title:d,children:y},y))})]},t)},s=ae.map(t=>[t,`https://${t}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap",children:[e.jsx("input",{className:"prod-search",placeholder:"Search products, services, or URLs…",value:i,onChange:t=>o(t.target.value)}),Object.entries(_).map(([t,r])=>l(t,r,!1)),l("Render Services (APIs & Backends)",s,!0),a&&Object.values(_).every(t=>t.filter(([r,u])=>r.toLowerCase().includes(a)||u.toLowerCase().includes(a)).length===0)&&s.filter(([t,r])=>t.toLowerCase().includes(a)||r.toLowerCase().includes(a)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['no results for "',i,'"']})]})}function ue({call:i}){const[o,a]=p.useState({}),[l,s]=p.useState({}),t=async r=>{const{slug:u,subject:b,body:y,label:d}=r;if(!window.confirm(`Send this command to ${u}?

"${b}"`))return;s(w=>({...w,[d]:!0})),a(w=>({...w,[d]:null}));const S=`HANDOFF -> ${u}: ${b}`,{status:v}=await i("POST","/brain/cards",{title:S,project:u,content:y}).catch(()=>({status:0}));s(w=>({...w,[d]:!1}));const F=v===200||v===201;a(w=>({...w,[d]:{ok:F,msg:F?`Sent to ${u}`:`HTTP ${v}`}})),F&&setTimeout(()=>a(w=>({...w,[d]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel",children:e.jsx(R,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",cornerClass:"amber-corners",style:{flex:1,minHeight:0},children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:5},children:oe.map(r=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-amber",style:{width:"100%",textAlign:"left",letterSpacing:"0.1em",fontSize:9},disabled:l[r.label],onClick:()=>t(r),children:l[r.label]?"…":r.label}),o[r.label]&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:o[r.label].ok?"#00FF88":"#FF2244",marginTop:2,paddingLeft:2},children:[o[r.label].ok?"✓ ":"✗ ",o[r.label].msg]})]},r.label))})})})}function fe(){const i=p.useRef(!1),o=re(),[a,l]=p.useState(()=>sessionStorage.getItem(T)??""),[s,t]=p.useState(!1),[r,u]=p.useState(null),[b,y]=p.useState("Dashboard"),[d,S]=p.useState([]),[v,F]=p.useState(!1),[w,x]=p.useState(null),[A,m]=p.useState([]),[n,h]=p.useState(!1),[c,g]=p.useState(null);p.useEffect(()=>{if(i.current)return;i.current=!0;const f=document.createElement("style");f.textContent=se,document.head.appendChild(f)},[]);const N=ie(a),j=p.useCallback(async(f,k,O)=>{const L=await N(f,k,O);return L.status===401&&(sessionStorage.removeItem(T),l(""),t(!0)),L},[N]);p.useEffect(()=>{if(!a){u(null);return}fetch(`${W}/health`).then(f=>f.json()).then(f=>u((f==null?void 0:f.status)==="ok")).catch(()=>u(!1))},[a]);const z=p.useCallback(async()=>{if(!a)return;F(!0),x(null);const{status:f,data:k}=await j("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(F(!1),f===200){const O=Array.isArray(k)?k:(k==null?void 0:k.items)??(k==null?void 0:k.cards)??[];S(O)}else x(`HTTP ${f}`)},[j,a]),C=p.useCallback(async()=>{if(!a)return;h(!0),g(null);const{status:f,data:k}=await j("GET","/brain/logs?limit=40").catch(()=>({status:0,data:null}));h(!1),f===200?m(Array.isArray(k)?k:(k==null?void 0:k.logs)??[]):g(`HTTP ${f}`)},[j,a]);p.useEffect(()=>{a&&(z(),C())},[a,z,C]),p.useEffect(()=>{if(!a)return;const f=setInterval(z,3e4);return()=>clearInterval(f)},[a,z]),p.useEffect(()=>{if(!a)return;const f=setInterval(C,3e4);return()=>clearInterval(f)},[a,C]);const M=f=>{sessionStorage.setItem(T,f),l(f),t(!1)},Y=()=>{sessionStorage.removeItem(T),l(""),t(!1)},B=r===!0?"#00FF88":r===!1?"#FF2244":"#FFAA00",G=d.length>0?`Approvals (${d.length})`:"Approvals";return e.jsxs("div",{className:"kjle-root",children:[e.jsx("div",{className:"scanlines"}),!a&&e.jsx(le,{onLogin:M,wrongKey:s}),e.jsxs("div",{className:"topbar",children:[e.jsxs("div",{className:"topbar-inner",children:[e.jsx("div",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[e.jsx("span",{style:{fontSize:14,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:20,color:"#FFD700",letterSpacing:"0.1em",lineHeight:1},children:"BRAIN COCKPIT"}),e.jsx("span",{style:{width:1,height:12,background:"#002233",margin:"0 3px"}}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#004455",letterSpacing:"0.08em",lineHeight:1},children:"KJ EMPIRE · AI-GW v1.2"})]})}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(P,{color:B,pulse:!0,size:6}),e.jsxs("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:10,color:B,letterSpacing:"0.14em"},children:["GW ",r===!0?"ONLINE":r===!1?"OFFLINE":"CHECKING"]})]}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:13,color:"rgba(0,229,255,0.7)",letterSpacing:"0.06em"},children:o}),a&&e.jsx("button",{onClick:Y,style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",background:"none",border:"1px solid #002233",padding:"2px 7px",cursor:"pointer",letterSpacing:"0.1em"},children:"LOGOUT"})]})]}),e.jsx("div",{className:"gold-rule"})]}),a&&e.jsx("div",{className:"tabbar",children:ne.map(f=>e.jsx("button",{className:`tab-btn${b===f?" active":""}`,onClick:()=>y(f),children:f==="Approvals"?G:f},f))}),a&&e.jsxs("div",{className:"tab-content",children:[b==="Dashboard"&&e.jsx(pe,{gwOk:r,waitingItems:d,waitingLoading:v,onRefreshWaiting:z,waitingErr:w,logs:A,logsLoading:n,call:j}),b==="Approvals"&&e.jsx(de,{items:d,loading:v,onRefresh:z,err:w,call:j}),b==="Mail"&&e.jsx(me,{call:j}),b==="Activity"&&e.jsx(he,{logs:A,loading:n,onRefresh:C,err:c}),b==="Vault"&&e.jsx(ge,{call:j}),b==="Products"&&e.jsx(xe,{}),b==="Commands"&&e.jsx(ue,{call:j})]}),e.jsxs("div",{className:"bbar",children:[e.jsx("div",{style:{display:"flex",alignItems:"center",gap:14},children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(P,{color:"#00FF88",size:4}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#00FF88",letterSpacing:"0.08em"},children:"kj-ai-gateway.onrender.com"})]})}),e.jsxs("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",letterSpacing:"0.08em"},children:["BRAIN COCKPIT · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]})]})}D.createRoot(document.getElementById("root")).render(e.jsx(V.StrictMode,{children:e.jsx(fe,{})}));
