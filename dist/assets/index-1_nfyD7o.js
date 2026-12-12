import{r as i,a as oe,R as ne}from"./react-wGySg1uH.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))d(n);new MutationObserver(n=>{for(const t of n)if(t.type==="childList")for(const o of t.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&d(o)}).observe(document,{childList:!0,subtree:!0});function r(n){const t={};return n.integrity&&(t.integrity=n.integrity),n.referrerPolicy&&(t.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?t.credentials="include":n.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function d(n){if(n.ep)return;n.ep=!0;const t=r(n);fetch(n.href,t)}})();var ee={exports:{}},G={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ie=i,le=Symbol.for("react.element"),de=Symbol.for("react.fragment"),ce=Object.prototype.hasOwnProperty,pe=ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,me={key:!0,ref:!0,__self:!0,__source:!0};function te(a,s,r){var d,n={},t=null,o=null;r!==void 0&&(t=""+r),s.key!==void 0&&(t=""+s.key),s.ref!==void 0&&(o=s.ref);for(d in s)ce.call(s,d)&&!me.hasOwnProperty(d)&&(n[d]=s[d]);if(a&&a.defaultProps)for(d in s=a.defaultProps,s)n[d]===void 0&&(n[d]=s[d]);return{$$typeof:le,type:a,key:t,ref:o,props:n,_owner:pe.current}}G.Fragment=de;G.jsx=te;G.jsxs=te;ee.exports=G;var e=ee.exports,U={},Q=oe;U.createRoot=Q.createRoot,U.hydrateRoot=Q.hydrateRoot;const re="https://kj-ai-gateway.onrender.com",M="gw_key",Z={"Marketing / Public Sites":[["CampaignEnginez","https://campaignenginez.com"],["ComplianceMDs","https://scan.compliancemds.com"],["AI Comply Kit","https://aicomplykit.com"],["TRAIGA Compliant (ACK)","https://traigacompliant.com"],["AI Recovery Kit (ACK magnet)","https://airecoverykit.com"],["EmpireCalz","https://empirecalz.com"],["WebsiteEnginez","https://websiteenginez.com"],["DropEnginez","https://dropenginez.com"],["ReviewBombz","https://reviewbombz.com"],["KJWidgetz","https://kjwidgetz.com"],["WattRover (SEO study A)","https://wattrover.com"],["JouleRover (SEO study B)","https://joulerover.com"],["WestCoastStylez (live store)","https://wcstylez.com"],["WestCoastStylez (rebuild)","https://westcoaststylez.com"],["InkHaus Studios","https://inkhausstudios.com"],["I Am Still Yours (IASY)","https://iamstillyours.com"],["Complete Family Benefits","https://completefamilybenefits.com"],["Caring For Your Children","https://caringforyourchildren.com"]],"Apps / Client Portals":[["Brain Cockpit (this)","https://kjle-command-deck.onrender.com"],["ReviewBombz Client Hub","https://app.reviewbombz.com"],["ReviewBombz Checkout","https://checkout.reviewbombz.com"],["ComplianceMDs Portal","https://portal.compliancemds.com"],["EmpireCalz Booking","https://book.empirecalz.com"],["Telehealth Command Center","https://jharrigh.github.io/telehealth-command-center/"]],"Admin Panels":[["ComplianceMDs Admin","https://admin.compliancemds.com"],["ReviewBombz Admin","https://admin.reviewbombz.com"]],"Outreach / Cold-Email Domains":[["ComplianceMDs — try","https://trycompliancemds.com"],["ComplianceMDs — audit","https://compliancemdsaudit.com"],["ReviewBombz — get","https://getreviewbombz.com"],["ReviewBombz — try","https://tryreviewbombz.com"],["ReviewBombz — meet","https://meetreviewbombz.com"],["ReviewBombz — hq","https://reviewbombzhq.com"],["ReviewBombz — team","https://reviewbombzteam.com"],["AI Comply Kit — email","https://send.aicomplykit.com"]],"Infra & Dashboards":[["Brain API","https://jim-brain-production.up.railway.app"],["Render","https://dashboard.render.com"],["Railway","https://railway.app"],["Supabase","https://supabase.com/dashboard"],["Cloudflare","https://dash.cloudflare.com"],["GitHub (jharriGH)","https://github.com/jharriGH"]]},ue=["linkedenginez-api","socialenginez-api","intentenginez-api","websiteenginez-scraper","rankenginez-gate-adapter","inboxenginez-api","kj-ai-gateway","contactenginez-api","outreachenginez-api","pcidsspack-api","pcidsspack-worker","aicomplykit-api","aicomplykit-worker","spintax-verdict-judge","spintax-verdict-gate","kj-royal-deal-finder-api","kjsupportz-api","chatenginez-api","empirepayz-api","empirepayz-api-staging","acquisition-engine","arsenal","reel-estate-kit","kjle-sender","kje-orchestrator","kje-mcp","iasy-api","kj-bridgedeck-api","kj-testenginez-api","kjwidgetz-api","kjle-api","demoboosterz-screenshot-server","demoenginez-screenshot-server","kj-mailsenderz","rankenginez-api","complianceenginez","n8n"],ve=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],be=["Dashboard","Approvals","Mail","Activity","Vault","Products","Commands"],ge=["standup","session","build_state","build state","report","digest"],V=a=>{const s=(a??"").toLowerCase();return ge.some(r=>s.includes(r))},xe=`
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
.apv-actions { display: flex; align-items: center; gap: 8px; margin-top: 11px; flex-wrap: wrap; }
.apv-reply-input {
  flex: 1; min-width: 100px; background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--radius-btn);
  color: var(--text); font-family: var(--font-body); font-size: 12px; padding: 5px 9px; outline: none;
}
.apv-reply-input:focus { border-color: var(--violet); }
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
`;function fe(){const[a,s]=i.useState("");return i.useEffect(()=>{const r=()=>{const n=new Date;s(`${String(n.getUTCHours()).padStart(2,"0")}:${String(n.getUTCMinutes()).padStart(2,"0")}:${String(n.getUTCSeconds()).padStart(2,"0")}Z`)};r();const d=setInterval(r,1e3);return()=>clearInterval(d)},[]),a}function Y({color:a,pulse:s=!1,size:r=6}){return e.jsx("span",{className:`sdot${s?" pulse":""}`,style:{width:r,height:r,background:a}})}function q({label:a,badge:s,badgeClass:r="",className:d="",style:n={},children:t,refreshing:o}){return e.jsxs("div",{className:`panel ${d}`,style:n,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:a}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:8},children:[o&&e.jsx("span",{className:"spinner"}),s&&e.jsx("span",{className:`panel-badge ${r}`,children:s})]})]}),e.jsx("div",{className:"panel-body",children:t})]})}function K(a){if(!a)return"—";const s=(Date.now()-new Date(a).getTime())/1e3;return s<5?"just now":s<60?`${Math.floor(s)}s ago`:s<3600?`${Math.floor(s/60)}m ago`:s<86400?`${Math.floor(s/3600)}h ago`:`${Math.floor(s/86400)}d ago`}function he(a){return i.useCallback(async(r,d,n=null)=>{const t={method:r,headers:{"x-api-key":a,"Content-Type":"application/json"}};n&&(t.body=JSON.stringify(n));const o=await fetch(`${re}${d}`,t);return{status:o.status,data:o.status!==204?await o.json().catch(()=>null):null}},[a])}function ye({onLogin:a,wrongKey:s}){const[r,d]=i.useState(""),n=t=>{t.preventDefault(),r.trim()&&a(r.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:n,children:[e.jsx("div",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:22,color:"var(--violet)",letterSpacing:"0.04em",marginBottom:4},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:4,letterSpacing:"0.06em"},children:"Gateway key required"}),s&&e.jsx("div",{style:{marginTop:10,color:"var(--red)",fontSize:12},children:"Wrong key — try again"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:r,onChange:t=>d(t.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"Authenticate"})]})})}function je({gwOk:a,waitingCount:s,errorCount:r}){const d=[{name:"Gateway",up:a===!0,down:a===!1},{name:"Brain",up:null,down:null},{name:"Dispatch",up:null,down:null},{name:"Sender",up:null,down:null}],n=t=>t.up===!0?"var(--green)":t.down===!0?"var(--red)":"var(--amber)";return e.jsxs("div",{className:"status-strip",children:[d.map((t,o)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(Y,{color:n(t),size:6,pulse:t.up===!0}),e.jsx("span",{className:"svc-name",children:t.name}),o<d.length-1&&e.jsx("span",{className:"strip-sep"})]},t.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Cost today"}),e.jsx("span",{className:"strip-val neutral",children:"—"})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Waiting"}),e.jsx("span",{className:`strip-val ${s>0?"amber":"neutral"}`,children:s})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"Errors"}),e.jsx("span",{className:`strip-val ${r>0?"red":"neutral"}`,children:r})]})]})}function we({gwOk:a,waitingItems:s,waitingLoading:r,onRefreshWaiting:d,waitingErr:n,logs:t,logsLoading:o,call:g}){const[u,p]=i.useState({}),[c,y]=i.useState({}),j=t.filter(v=>v.level==="error").length,S=s.slice(0,3),f=t.slice(0,5),C=async(v,x)=>{p(k=>({...k,[v]:!0}));const{status:N}=await g("POST","/brain/respond",{title:v,action:x}).catch(()=>({status:0}));p(k=>({...k,[v]:!1})),y(k=>({...k,[v]:{ok:N===200,msg:N===200?`${x} sent`:`HTTP ${N}`}})),N===200&&d()},z=v=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[v]??"var(--text-dim)";return e.jsxs("div",{children:[e.jsx(je,{gwOk:a,waitingCount:s.length,errorCount:j}),e.jsxs("div",{className:"dash-grid",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Waiting on you ",r&&e.jsx("span",{className:"spinner"})]}),n&&e.jsx("div",{className:"error-txt",children:n}),S.length===0&&!r&&!n&&e.jsx("div",{className:"muted-txt",children:"Nothing waiting"}),S.map(v=>{const x=v.title??v.id??"",N=v.type==="approve",k=u[x],R=c[x];return e.jsxs("div",{children:[e.jsxs("div",{className:"dash-compact-row",children:[e.jsx("span",{className:"dash-compact-title",title:x,children:x}),N?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:k,onClick:()=>C(x,"approve"),children:k?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:k,onClick:()=>C(x,"deny"),children:k?"…":"✗"})]}):e.jsx("button",{className:"btn-sm btn-primary",disabled:k,onClick:()=>C(x,"approve"),children:k?"…":"→"})]}),R&&e.jsxs("div",{style:{fontSize:11,color:R.ok?"var(--green)":"var(--red)",paddingLeft:2,marginTop:2},children:[R.ok?"✓ ":"✗ ",R.msg]})]},x)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"dash-section-label",children:["Recent activity ",o&&e.jsx("span",{className:"spinner"})]}),f.length===0&&!o&&e.jsx("div",{className:"muted-txt",children:"No activity"}),f.map((v,x)=>e.jsxs("div",{className:"dash-log-row",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[v.level&&e.jsx("span",{style:{fontSize:10,color:z(v.level),fontWeight:600},children:v.level.toUpperCase()}),v.project&&e.jsx("span",{className:"tag",children:v.project}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:K(v.timestamp??v.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:v.content??v.summary??""})]},v.id??x))]})]})]})}function X({item:a,call:s,onRefresh:r,isFyiCard:d=!1}){const[n,t]=i.useState(!1),[o,g]=i.useState(""),[u,p]=i.useState(!1),[c,y]=i.useState(null),j=a.id??a.title??"",S=a.title??j,f=a.type==="approve",C=async(z,v)=>{p(!0),y(null);const x={title:S,action:z};v!=null&&v.trim()&&(x.text=v.trim());const{status:N}=await s("POST","/brain/respond",x).catch(()=>({status:0}));p(!1),N===200?(y({ok:!0,msg:`${z} sent`}),g(""),r()):y({ok:!1,msg:`HTTP ${N}`})};return e.jsxs("div",{className:`apv-card${d?" fyi":""}`,children:[e.jsxs("div",{className:"apv-title-row",children:[e.jsx("span",{className:"apv-title",title:S,children:S}),a.summary&&e.jsx("button",{className:"apv-expand-btn",onClick:()=>t(z=>!z),children:n?"▲":"▼"})]}),a.summary&&e.jsx("div",{className:`apv-summary${n?" expanded":""}`,children:a.summary}),e.jsxs("div",{className:"apv-meta",children:[a.project&&e.jsx("span",{className:"tag amber",children:a.project}),e.jsx("span",{className:"apv-age",children:K(a.created_at)}),e.jsx("span",{className:"tag dim",children:a.type??"pending"})]}),e.jsx("div",{className:"apv-actions",children:f?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",disabled:u,onClick:()=>C("approve",""),children:u?"…":"✓ Approve"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:u,onClick:()=>C("deny",""),children:u?"…":"✗ Deny"})]}):e.jsxs(e.Fragment,{children:[e.jsx("input",{className:"apv-reply-input",placeholder:"reply…",value:o,onChange:z=>g(z.target.value)}),e.jsx("button",{className:"btn-sm btn-primary",disabled:u||!o.trim(),onClick:()=>C("answer",o),children:u?"…":"Send"}),e.jsx("button",{className:"btn-sm btn-green",disabled:u,onClick:()=>C("approve",o),children:u?"…":"✓"}),e.jsx("button",{className:"btn-sm btn-deny",disabled:u,onClick:()=>C("deny",""),children:u?"…":"✗"})]})}),c&&e.jsxs("div",{className:"apv-flash",style:{color:c.ok?"var(--green)":"var(--red)"},children:[c.ok?"✓ ":"✗ ",c.msg]})]})}function ke({items:a,loading:s,onRefresh:r,err:d,call:n}){const[t,o]=i.useState(!1),g=a.filter(p=>!V(p.title)),u=a.filter(p=>V(p.title));return e.jsxs("div",{className:"apv-wrap",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[e.jsxs("div",{style:{fontSize:12,color:"var(--text-dim)"},children:[a.length," item",a.length!==1?"s":""," waiting"]}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:r,disabled:s,children:s?e.jsx("span",{className:"spinner"}):"↻ Refresh"})]}),d&&e.jsx("div",{className:"error-txt",style:{marginBottom:10},children:d}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["⛔ Needs your decision",e.jsx("span",{className:"apv-section-count",children:g.length})]}),g.length===0&&!s&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),g.map((p,c)=>e.jsx(X,{item:p,call:n,onRefresh:r},p.id??p.title??c))]}),e.jsx("hr",{className:"apv-section-divider"}),e.jsxs("div",{children:[e.jsxs("div",{className:"apv-section-header",children:["👀 FYI / acknowledge",e.jsx("span",{className:"apv-section-count",children:u.length}),e.jsx("button",{className:"apv-toggle-btn",onClick:()=>o(p=>!p),children:t?"▲ hide":"▼ show"})]}),t&&e.jsxs(e.Fragment,{children:[u.length===0&&e.jsx("div",{className:"apv-empty",style:{padding:"14px 0"},children:"Nothing here"}),u.map((p,c)=>e.jsx(X,{item:p,call:n,onRefresh:r,isFyiCard:!0},p.id??p.title??c))]})]})]})}function Se({call:a}){const[s,r]=i.useState([]),[d,n]=i.useState(!1),[t,o]=i.useState(null),[g,u]=i.useState(""),p=i.useCallback(async()=>{n(!0),o(null);const c=`/brain/cards?limit=30${g?`&project=${encodeURIComponent(g)}`:""}`,{status:y,data:j}=await a("GET",c).catch(()=>({status:0,data:null}));n(!1),y===200?r(Array.isArray(j)?j:(j==null?void 0:j.cards)??[]):o(`HTTP ${y}`)},[a,g]);return i.useEffect(()=>{p()},[p]),i.useEffect(()=>{const c=setInterval(p,3e4);return()=>clearInterval(c)},[p]),e.jsx("div",{className:"full-tab-panel",children:e.jsxs(q,{label:"Mail · Brain Cards",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:d,children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("input",{className:"compose-input",style:{flex:1},placeholder:"Filter project…",value:g,onChange:c=>u(c.target.value)}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:p,children:"↻"})]}),t&&e.jsx("div",{className:"error-txt",children:t}),s.map((c,y)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:4},children:[c.project&&e.jsx("span",{className:"tag",children:c.project}),c.status&&e.jsx("span",{className:`tag ${c.status==="open"?"amber":"green"}`,children:c.status}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:K(c.created_at)})]}),e.jsx("div",{style:{fontWeight:600,fontSize:13,color:"var(--heading)",lineHeight:1.4},children:c.title}),c.content&&e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",marginTop:3,fontFamily:"var(--font-mono)",maxHeight:42,overflow:"hidden"},children:c.content})]},c.id??y)),!d&&!t&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No cards"})]})})}function Ne({logs:a,loading:s,onRefresh:r,err:d}){const n=t=>({error:"var(--red)",warn:"var(--amber)",info:"var(--violet)"})[t]??"var(--text-dim)";return e.jsx("div",{className:"full-tab-panel",children:e.jsxs(q,{label:"Activity · Brain Logs",badge:"30s",badgeClass:"amber",style:{flex:1,minHeight:0},refreshing:s,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:10},children:e.jsx("button",{className:"btn-sm btn-secondary",onClick:r,children:"↻ Refresh"})}),d&&e.jsx("div",{className:"error-txt",children:d}),a.map((t,o)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginBottom:3},children:[t.level&&e.jsx("span",{style:{fontSize:10,color:n(t.level),fontWeight:600},children:t.level.toUpperCase()}),t.project&&e.jsx("span",{className:"tag",children:t.project}),t.source&&e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)"},children:t.source}),e.jsx("span",{style:{fontSize:11,color:"var(--text-dim)",marginLeft:"auto"},children:K(t.timestamp??t.created_at)})]}),e.jsx("div",{style:{fontSize:12,color:"var(--text-dim)",fontFamily:"var(--font-mono)",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:38,overflow:"hidden"},children:t.content??t.summary??""})]},t.id??o)),!s&&!d&&a.length===0&&e.jsx("div",{className:"muted-txt",children:"No logs"})]})})}function Ce({call:a}){const[s,r]=i.useState([]),[d,n]=i.useState(!1),[t,o]=i.useState(null),[g,u]=i.useState({}),[p,c]=i.useState(""),[y,j]=i.useState(""),[S,f]=i.useState({}),[C,z]=i.useState(!1),[v,x]=i.useState(null),[N,k]=i.useState(""),[R,B]=i.useState({}),[A,E]=i.useState({}),[P,_]=i.useState({}),[F,$]=i.useState(!1),[L,O]=i.useState({project:"",service:"",key:"",value:""}),[I,m]=i.useState(null);i.useEffect(()=>{n(!0),o(null),a("GET","/brain/vault").then(({status:l,data:b})=>{n(!1),l===200&&b?(r(b.projects??[]),u(b.summary??{})):o(`HTTP ${l}`)}).catch(()=>{n(!1),o("Network error")})},[a]),i.useEffect(()=>{p&&(z(!0),x(null),f({}),k(""),B({}),a("GET",`/brain/vault/${encodeURIComponent(p)}`).then(({status:l,data:b})=>{z(!1),l===200&&b?f(b.secrets??{}):x(`HTTP ${l}`)}).catch(()=>{z(!1),x("Network error")}))},[a,p]);const w=async l=>{E(T=>({...T,[l]:!0})),_(T=>({...T,[l]:null}));const{status:b,data:h}=await a("GET",`/brain/vault/${encodeURIComponent(p)}/${encodeURIComponent(l)}/reveal`).catch(()=>({status:0,data:null}));E(T=>({...T,[l]:!1})),b===200&&(h==null?void 0:h.value)!==void 0?B(T=>({...T,[l]:{value:h.value,visible:!0}})):_(T=>({...T,[l]:`HTTP ${b}`}))},D=l=>B(b=>({...b,[l]:{...b[l],visible:!1}})),W=l=>{var b;return(b=navigator.clipboard)==null?void 0:b.writeText(l).catch(()=>{})},ae=async l=>{l.preventDefault(),m("loading");const{status:b}=await a("POST","/brain/vault",L).catch(()=>({status:0}));b===200||b===201?(m({ok:!0,msg:`${L.key} saved`}),O({project:"",service:"",key:"",value:""}),setTimeout(()=>{m(null),$(!1)},2500)):m({ok:!1,msg:`HTTP ${b}`})},se=s.filter(l=>!y||l.toLowerCase().includes(y.toLowerCase())),H=Object.keys(S).filter(l=>!N||l.toLowerCase().includes(N.toLowerCase()));return e.jsxs("div",{className:"full-tab-panel",style:{gap:14},children:[e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Vault — Project Browser"}),d&&e.jsx("span",{className:"spinner"})]}),t&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:t}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Search projects…",value:y,onChange:l=>j(l.target.value)}),!d&&!t&&s.length===0&&e.jsx("div",{className:"muted-txt",children:"No projects found"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:6,maxHeight:220,overflowY:"auto"},children:se.map(l=>{var T;const b=((T=g[l])==null?void 0:T.key_count)??"?",h=p===l;return e.jsxs("button",{onClick:()=>c(l),style:{background:h?"rgba(124,108,240,0.15)":"var(--panel-2)",border:`1px solid ${h?"var(--violet)":"var(--border)"}`,borderRadius:"var(--radius-btn)",color:h?"var(--violet)":"var(--text)",padding:"7px 10px",textAlign:"left",cursor:"pointer",fontFamily:"var(--font-body)",fontSize:12,fontWeight:h?600:400,display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all 0.15s"},children:[e.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:l}),e.jsx("span",{style:{fontSize:10,color:"var(--text-dim)",flexShrink:0},children:b})]},l)})})]}),p&&e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[e.jsxs("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:[p,e.jsxs("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:[H.length," key",H.length!==1?"s":""]})]}),C&&e.jsx("span",{className:"spinner"})]}),v&&e.jsx("div",{className:"error-txt",style:{marginBottom:8},children:v}),e.jsx("input",{className:"compose-input",style:{marginBottom:10},placeholder:"Filter keys…",value:N,onChange:l=>k(l.target.value)}),!C&&!v&&H.length===0&&e.jsx("div",{className:"muted-txt",children:"No keys found"}),H.map(l=>{const b=S[l]??{},h=R[l],T=A[l],J=P[l];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",gap:5},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:8},children:[e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"vault-key-name",children:l}),b.service&&e.jsx("span",{style:{marginLeft:8,fontSize:11,color:"var(--text-dim)"},children:b.service})]}),e.jsx("span",{className:"vault-masked",style:{flex:"none",maxWidth:160},children:b.masked_value??"••••••"}),!(h!=null&&h.visible)&&e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>w(l),disabled:T,children:T?e.jsx("span",{className:"spinner"}):"Reveal"})]}),(h==null?void 0:h.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{className:"vault-secret",children:h.value}),e.jsx("button",{className:"btn-sm btn-green",style:{flexShrink:0},onClick:()=>W(h.value),children:"Copy"}),e.jsx("button",{className:"btn-sm btn-secondary",style:{flexShrink:0},onClick:()=>D(l),children:"Hide"})]}),J&&e.jsx("div",{className:"error-txt",style:{fontSize:11},children:J})]},l)})]}),e.jsxs("div",{style:{background:"var(--panel)",border:"1px solid var(--border)",borderRadius:"var(--radius-card)",padding:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:F?12:0},children:[e.jsx("span",{style:{fontWeight:600,fontSize:13,color:"var(--heading)"},children:"Add to Vault"}),e.jsx("button",{className:"btn-sm btn-secondary",onClick:()=>{$(l=>!l),m(null)},children:F?"Cancel":"+ Add"})]}),F&&e.jsxs("form",{onSubmit:ae,style:{display:"flex",flexDirection:"column",gap:8},children:[["project","service","key"].map(l=>e.jsx("input",{className:"compose-input",placeholder:l,value:L[l],onChange:b=>O(h=>({...h,[l]:b.target.value}))},l)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:L.value,onChange:l=>O(b=>({...b,value:l.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-primary",disabled:I==="loading",children:I==="loading"?"Saving…":"Save to Vault"}),I&&I!=="loading"&&e.jsxs("div",{style:{fontSize:12,color:I.ok?"var(--green)":"var(--red)"},children:[I.ok?"✓ ":"✗ ",I.msg]})]})]})]})}function ze(){const[a,s]=i.useState(""),r=a.trim().toLowerCase(),d=(t,o,g=!1)=>{const u=r?o.filter(([p,c])=>p.toLowerCase().includes(r)||c.toLowerCase().includes(r)):o;return u.length===0?null:e.jsxs("div",{children:[e.jsx("div",{className:"prod-group-header",children:t}),e.jsx("div",{className:"prod-tiles",children:u.map(([p,c])=>e.jsx("a",{href:c,target:"_blank",rel:"noopener noreferrer",className:`prod-tile${g?" svc":""}`,title:c,children:p},p))})]},t)},n=ue.map(t=>[t,`https://${t}.onrender.com`]);return e.jsxs("div",{className:"prod-wrap",children:[e.jsx("input",{className:"prod-search",placeholder:"Search products, services, or URLs…",value:a,onChange:t=>s(t.target.value)}),Object.entries(Z).map(([t,o])=>d(t,o,!1)),d("Render Services (APIs & Backends)",n,!0),r&&Object.values(Z).every(t=>t.filter(([o,g])=>o.toLowerCase().includes(r)||g.toLowerCase().includes(r)).length===0)&&n.filter(([t,o])=>t.toLowerCase().includes(r)||o.toLowerCase().includes(r)).length===0&&e.jsxs("div",{className:"muted-txt",style:{padding:"16px 0",textAlign:"center"},children:['No results for "',a,'"']})]})}function Te({call:a}){const[s,r]=i.useState({}),[d,n]=i.useState({}),t=async o=>{const{slug:g,subject:u,body:p,label:c}=o;if(!window.confirm(`Send this command to ${g}?

"${u}"`))return;n(f=>({...f,[c]:!0})),r(f=>({...f,[c]:null}));const y=`HANDOFF -> ${g}: ${u}`,{status:j}=await a("POST","/brain/cards",{title:y,project:g,content:p}).catch(()=>({status:0}));n(f=>({...f,[c]:!1}));const S=j===200||j===201;r(f=>({...f,[c]:{ok:S,msg:S?`Sent to ${g}`:`HTTP ${j}`}})),S&&setTimeout(()=>r(f=>({...f,[c]:null})),3e3)};return e.jsx("div",{className:"full-tab-panel",children:e.jsx(q,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",style:{flex:1,minHeight:0},children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:ve.map(o=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-secondary",style:{width:"100%",textAlign:"left"},disabled:d[o.label],onClick:()=>t(o),children:d[o.label]?"…":o.label}),s[o.label]&&e.jsxs("div",{style:{fontSize:11,color:s[o.label].ok?"var(--green)":"var(--red)",marginTop:4,paddingLeft:2},children:[s[o.label].ok?"✓ ":"✗ ",s[o.label].msg]})]},o.label))})})})}function Ae(){const a=i.useRef(!1),s=fe(),[r,d]=i.useState(()=>sessionStorage.getItem(M)??""),[n,t]=i.useState(!1),[o,g]=i.useState(null),[u,p]=i.useState("Dashboard"),[c,y]=i.useState([]),[j,S]=i.useState(!1),[f,C]=i.useState(null),[z,v]=i.useState([]),[x,N]=i.useState(!1),[k,R]=i.useState(null);i.useEffect(()=>{if(a.current)return;a.current=!0;const m=document.createElement("style");m.textContent=xe,document.head.appendChild(m)},[]);const B=he(r),A=i.useCallback(async(m,w,D)=>{const W=await B(m,w,D);return W.status===401&&(sessionStorage.removeItem(M),d(""),t(!0)),W},[B]);i.useEffect(()=>{if(!r){g(null);return}fetch(`${re}/health`).then(m=>m.json()).then(m=>g((m==null?void 0:m.status)==="ok")).catch(()=>g(!1))},[r]);const E=i.useCallback(async()=>{if(!r)return;S(!0),C(null);const{status:m,data:w}=await A("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(S(!1),m===200){const D=Array.isArray(w)?w:(w==null?void 0:w.items)??(w==null?void 0:w.cards)??[];y(D)}else C(`HTTP ${m}`)},[A,r]),P=i.useCallback(async()=>{if(!r)return;N(!0),R(null);const{status:m,data:w}=await A("GET","/brain/logs?limit=40").catch(()=>({status:0,data:null}));N(!1),m===200?v(Array.isArray(w)?w:(w==null?void 0:w.logs)??[]):R(`HTTP ${m}`)},[A,r]);i.useEffect(()=>{r&&(E(),P())},[r,E,P]),i.useEffect(()=>{if(!r)return;const m=setInterval(E,3e4);return()=>clearInterval(m)},[r,E]),i.useEffect(()=>{if(!r)return;const m=setInterval(P,3e4);return()=>clearInterval(m)},[r,P]);const _=m=>{sessionStorage.setItem(M,m),d(m),t(!1)},F=()=>{sessionStorage.removeItem(M),d(""),t(!1)},$=o===!0?"var(--green)":o===!1?"var(--red)":"var(--amber)",L=o===!0?"Online":o===!1?"Offline":"Checking",O=c.filter(m=>!V(m.title)).length,I=O>0?`Approvals (${O})`:"Approvals";return e.jsxs("div",{className:"kjle-root",children:[!r&&e.jsx(ye,{onLogin:_,wrongKey:n}),e.jsx("div",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx("span",{style:{fontSize:18,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"var(--font-body)",fontWeight:700,fontSize:18,color:"var(--heading)",letterSpacing:"0.02em",lineHeight:1},children:"Brain Cockpit"}),e.jsx("span",{style:{width:1,height:14,background:"var(--border)",margin:"0 4px"}}),e.jsx("span",{style:{fontSize:12,color:"var(--text-dim)",letterSpacing:"0.04em"},children:"KJ Empire"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsx(Y,{color:$,pulse:o===!0,size:7}),e.jsxs("span",{style:{fontSize:12,fontWeight:600,color:$},children:["GW ",L]})]}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:13,color:"var(--text-dim)",letterSpacing:"0.06em"},children:s}),r&&e.jsx("button",{onClick:F,className:"btn-sm btn-secondary",style:{fontSize:11},children:"Logout"})]})]})}),r&&e.jsx("div",{className:"tabbar",children:be.map(m=>e.jsx("button",{className:`tab-btn${u===m?" active":""}`,onClick:()=>p(m),children:m==="Approvals"?I:m},m))}),r&&e.jsxs("div",{className:"tab-content",children:[u==="Dashboard"&&e.jsx(we,{gwOk:o,waitingItems:c,waitingLoading:j,onRefreshWaiting:E,waitingErr:f,logs:z,logsLoading:x,call:A}),u==="Approvals"&&e.jsx(ke,{items:c,loading:j,onRefresh:E,err:f,call:A}),u==="Mail"&&e.jsx(Se,{call:A}),u==="Activity"&&e.jsx(Ne,{logs:z,loading:x,onRefresh:P,err:k}),u==="Vault"&&e.jsx(Ce,{call:A}),u==="Products"&&e.jsx(ze,{}),u==="Commands"&&e.jsx(Te,{call:A})]}),e.jsxs("div",{className:"bbar",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[e.jsx(Y,{color:"var(--green)",size:5}),e.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:"kj-ai-gateway.onrender.com"})]}),e.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--text-dim)"},children:["Brain Cockpit · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]})]})}U.createRoot(document.getElementById("root")).render(e.jsx(ne.StrictMode,{children:e.jsx(Ae,{})}));
