import{r as o,a as W,R as G}from"./react-wGySg1uH.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const t of s)if(t.type==="childList")for(const i of t.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const t={};return s.integrity&&(t.integrity=s.integrity),s.referrerPolicy&&(t.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?t.credentials="include":s.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function r(s){if(s.ep)return;s.ep=!0;const t=a(s);fetch(s.href,t)}})();var _={exports:{}},z={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y=o,U=Symbol.for("react.element"),q=Symbol.for("react.fragment"),J=Object.prototype.hasOwnProperty,V=Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Q={key:!0,ref:!0,__self:!0,__source:!0};function $(l,n,a){var r,s={},t=null,i=null;a!==void 0&&(t=""+a),n.key!==void 0&&(t=""+n.key),n.ref!==void 0&&(i=n.ref);for(r in n)J.call(n,r)&&!Q.hasOwnProperty(r)&&(s[r]=n[r]);if(l&&l.defaultProps)for(r in n=l.defaultProps,n)s[r]===void 0&&(s[r]=n[r]);return{$$typeof:U,type:l,key:t,ref:i,props:s,_owner:V.current}}z.Fragment=q;z.jsx=$;z.jsxs=$;_.exports=z;var e=_.exports,R={},P=W;R.createRoot=P.createRoot,R.hydrateRoot=P.hydrateRoot;const D="https://kj-ai-gateway.onrender.com",E="gw_key",Z=[{project:"kj-ai-gateway",key:"ANTHROPIC_API_KEY"},{project:"kj-ai-gateway",key:"GATEWAY_KEYS"},{project:"kj-ai-gateway",key:"BRAIN_KEY"},{project:"kj-ai-gateway",key:"KJE_COSTS_SERVICE_KEY"},{project:"kj-ai-gateway",key:"KJE_COSTS_SUPABASE_URL"},{project:"kje-mcp",key:"DISPATCH_KEY"},{project:"kje-mcp",key:"BRAIN_KEY"},{project:"empire",key:"GITHUB_PAT"},{project:"empire",key:"RENDER_API_KEY"},{project:"empire",key:"RAILWAY_TOKEN"}],X=[{label:"Brain Cockpit",url:"https://kjle-command-deck.onrender.com"},{label:"CampaignEnginez",url:"https://campaignenginez.com"},{label:"EmpireCalz",url:"https://empirecalz.com"},{label:"AI Comply Kit",url:"https://aicomplykit.com"},{label:"ComplianceMDs scan",url:"https://scan.compliancemds.com"},{label:"WebsiteEnginez",url:"https://websiteenginez.com"},{label:"Render dashboard",url:"https://dashboard.render.com"},{label:"Railway (Brain)",url:"https://railway.app"},{label:"Supabase",url:"https://supabase.com/dashboard"},{label:"GitHub (jharriGH)",url:"https://github.com/jharriGH"}],ee=[{label:"Restart contact worker",slug:"contactenginez",subject:"restart contact worker",body:"Operator requested: restart the ContactEnginez worker and confirm healthy."},{label:"Redeploy sender",slug:"campaignenginez",subject:"redeploy sender",body:"Operator requested: redeploy kjle-sender and confirm live."},{label:"Run empire health check",slug:"kje-mcp",subject:"empire health check",body:"Operator requested: full empire health check (services up, dispatcher, workers) and report."},{label:"Daily standup digest",slug:"kje-mcp",subject:"daily standup digest",body:"Operator requested: compile today's standup digest (in-flight, failed, waiting-on-Jim) as a card."}],te=`
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Share+Tech+Mono&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #010810; overflow: hidden; height: 100%; }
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

.ai-bubble { padding: 5px 0; font-size: 11px; line-height: 1.5; }
.ai-bubble.user { color: #00E5FF; }
.ai-bubble.asst { color: #e0f4ff; }
.ai-label {
  font-family: 'Share Tech Mono', monospace; font-size: 8px;
  letter-spacing: 0.1em; margin-bottom: 2px;
}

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
   MAIN DASHBOARD GRID  (responsive: 3col → 2col → 1col)
   ------------------------------------------------------------------------- */
.main-grid {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #002233 transparent;
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr minmax(130px, auto);
  grid-template-areas:
    "waiting mail    lanes"
    "waiting activity compose"
    "vault   qlinks  qcmds";
  gap: 8px;
  padding: 8px;
}
@media (max-width: 1100px) {
  .main-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto;
    grid-template-areas:
      "waiting mail"
      "waiting activity"
      "lanes   compose"
      "vault   qlinks"
      "qcmds   qcmds";
  }
}
@media (max-width: 640px) {
  .main-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    grid-template-areas:
      "waiting"
      "mail"
      "activity"
      "lanes"
      "compose"
      "vault"
      "qlinks"
      "qcmds";
    overflow-y: auto;
  }
  html, body, .kjle-root { overflow: auto; }
}

/* -------------------------------------------------------------------------
   CONDENSED WAITING ROWS — single line per item
   ------------------------------------------------------------------------- */
.waiting-row-compact {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px 0;
  border-bottom: 1px solid rgba(0,34,51,0.8);
  min-height: 26px;
  overflow: hidden;
}
.waiting-row-compact:last-child { border-bottom: none; }
.waiting-title {
  flex: 1;
  font-size: 11px;
  font-weight: 700;
  color: #e0f4ff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.reply-inline {
  width: 70px !important;
  flex-shrink: 0 !important;
  font-size: 9px !important;
  padding: 2px 4px !important;
  resize: none !important;
  height: 22px !important;
}

/* -------------------------------------------------------------------------
   QUICK LINKS GRID
   ------------------------------------------------------------------------- */
.quick-links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
  gap: 4px;
}
.quick-link-tile {
  display: block;
  background: rgba(0,229,255,0.04);
  border: 1px solid rgba(0,229,255,0.1);
  color: #00E5FF;
  font-family: 'Rajdhani', sans-serif;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  padding: 5px 6px;
  text-align: center;
  transition: background 0.15s, border-color 0.15s;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.quick-link-tile:hover {
  background: rgba(0,229,255,0.14);
  border-color: rgba(0,229,255,0.35);
}
`;function ne(){const[l,n]=o.useState("");return o.useEffect(()=>{const a=()=>{const s=new Date;n(`${String(s.getUTCHours()).padStart(2,"0")}:${String(s.getUTCMinutes()).padStart(2,"0")}:${String(s.getUTCSeconds()).padStart(2,"0")}Z`)};a();const r=setInterval(a,1e3);return()=>clearInterval(r)},[]),l}function A({color:l,pulse:n=!1,size:a=5}){return e.jsx("span",{className:`sdot${n?" pulse":""}`,style:{width:a,height:a,background:l,boxShadow:`0 0 4px ${l}`,color:l}})}function T({label:l,badge:n,badgeClass:a="",cornerClass:r="",className:s="",style:t={},children:i,refreshing:u}){return e.jsxs("div",{className:`panel ${r} ${s}`,style:t,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:l}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6},children:[u&&e.jsx("span",{className:"spinner"}),n&&e.jsx("span",{className:`panel-badge ${a}`,children:n})]})]}),e.jsx("div",{className:"panel-body",children:i})]})}function L(l){if(!l)return"";const n=(Date.now()-new Date(l).getTime())/1e3;return n<60?`${Math.floor(n)}s ago`:n<3600?`${Math.floor(n/60)}m ago`:n<86400?`${Math.floor(n/3600)}h ago`:`${Math.floor(n/86400)}d ago`}function ae(l){return o.useCallback(async(a,r,s=null)=>{const t={method:a,headers:{"x-api-key":l,"Content-Type":"application/json"}};s&&(t.body=JSON.stringify(s));const i=await fetch(`${D}${r}`,t);return{status:i.status,data:i.status!==204?await i.json().catch(()=>null):null}},[l])}function se({onLogin:l,wrongKey:n}){const[a,r]=o.useState(""),s=t=>{t.preventDefault(),a.trim()&&l(a.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:s,children:[e.jsx("div",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:20,color:"#FFD700",letterSpacing:"0.1em"},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#004455",marginTop:6,letterSpacing:"0.1em"},children:"GATEWAY KEY REQUIRED"}),n&&e.jsx("div",{style:{marginTop:10,color:"#FF2244",fontFamily:"'Share Tech Mono',monospace",fontSize:10},children:"WRONG KEY — TRY AGAIN"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:a,onChange:t=>r(t.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"AUTHENTICATE"})]})})}function oe({gwOk:l,waitingCount:n,errorCount:a}){const r=[{name:"GATEWAY",up:l===!0,down:l===!1},{name:"BRAIN",up:null,down:null},{name:"DISPATCH",up:null,down:null},{name:"SENDER",up:null,down:null}],s=t=>t.up===!0?"#00FF88":t.down===!0?"#FF2244":"#FFAA00";return e.jsxs("div",{className:"status-strip",children:[r.map((t,i)=>e.jsxs("div",{className:"svc-pill",children:[e.jsx(A,{color:s(t),size:5,pulse:t.up===!0}),e.jsx("span",{className:"svc-name",children:t.name}),i<r.length-1&&e.jsx("span",{style:{width:1,height:10,background:"#001a2a",display:"inline-block",marginLeft:6}})]},t.name)),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"WAITING"}),e.jsx("span",{className:`strip-val ${n>0?"amber":"neutral"}`,children:n})]}),e.jsx("div",{className:"strip-sep"}),e.jsxs("div",{className:"strip-stat",children:[e.jsx("span",{className:"strip-label",children:"ERRORS"}),e.jsx("span",{className:`strip-val ${a>0?"red":"neutral"}`,children:a})]})]})}function re({call:l}){const[n,a]=o.useState([]),[r,s]=o.useState(!1),[t,i]=o.useState(null),[u,v]=o.useState(""),c=o.useCallback(async()=>{s(!0),i(null);const d=`/brain/cards?limit=30${u?`&project=${encodeURIComponent(u)}`:""}`,{status:f,data:p}=await l("GET",d).catch(()=>({status:0,data:null}));s(!1),f===200?a(Array.isArray(p)?p:(p==null?void 0:p.cards)??[]):i(`HTTP ${f}`)},[l,u]);return o.useEffect(()=>{c()},[c]),o.useEffect(()=>{const d=setInterval(c,3e4);return()=>clearInterval(d)},[c]),e.jsxs(T,{label:"Mail · Brain Cards",badge:"30S",badgeClass:"amber",cornerClass:"amber-corners",style:{gridArea:"mail"},refreshing:r,children:[e.jsxs("div",{style:{display:"flex",gap:4,marginBottom:6},children:[e.jsx("input",{className:"compose-input",style:{flex:1,fontSize:10,padding:"3px 6px"},placeholder:"filter project…",value:u,onChange:d=>v(d.target.value)}),e.jsx("button",{className:"btn-sm btn-cyan",onClick:c,children:"↻"})]}),t&&e.jsx("div",{className:"error-txt",children:t}),n.map((d,f)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:2},children:[d.project&&e.jsx("span",{className:"tag gold",children:d.project}),d.status&&e.jsx("span",{className:`tag ${d.status==="open"?"amber":"green"}`,children:d.status}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344"},children:L(d.created_at)})]}),e.jsx("div",{style:{fontWeight:700,fontSize:12,color:"#e0f4ff",lineHeight:1.3},children:d.title}),d.content&&e.jsx("div",{style:{fontSize:10,color:"#006677",marginTop:2,fontFamily:"'Share Tech Mono',monospace",whiteSpace:"pre-wrap",maxHeight:40,overflow:"hidden"},children:d.content})]},d.id??f)),!r&&!t&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no cards"})]})}function ie({logs:l,loading:n,onRefresh:a,err:r}){const s=t=>({error:"#FF2244",warn:"#FFAA00",info:"#00E5FF"})[t]??"#004455";return e.jsxs(T,{label:"Activity · Brain Logs",badge:"30S",badgeClass:"amber",cornerClass:"amber-corners",style:{gridArea:"activity"},refreshing:n,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-cyan",onClick:a,children:"↻"})}),r&&e.jsx("div",{className:"error-txt",children:r}),l.map((t,i)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:2},children:[t.level&&e.jsxs("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:s(t.level),letterSpacing:"0.08em"},children:["[",t.level.toUpperCase(),"]"]}),t.project&&e.jsx("span",{className:"tag",children:t.project}),t.source&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344"},children:t.source}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",marginLeft:"auto"},children:L(t.timestamp??t.created_at)})]}),e.jsx("div",{style:{fontSize:10,color:"#7ab",fontFamily:"'Share Tech Mono',monospace",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:36,overflow:"hidden"},children:t.content??t.summary??""})]},t.id??i)),!n&&!r&&l.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no logs"})]})}function le({call:l}){const[n,a]=o.useState([]),[r,s]=o.useState(!1),[t,i]=o.useState(null),u=o.useCallback(async()=>{s(!0),i(null);const{status:c,data:d}=await l("GET","/brain/projects").catch(()=>({status:0,data:null}));if(s(!1),c===200){const f=Array.isArray(d)?d:(d==null?void 0:d.projects)??[];a(f)}else i(`HTTP ${c}`)},[l]);o.useEffect(()=>{u()},[u]),o.useEffect(()=>{const c=setInterval(u,6e4);return()=>clearInterval(c)},[u]);const v=c=>c?(c=c.toLowerCase(),c==="active"||c==="launched"?"#00FF88":c==="building"?"#00E5FF":c==="parked"?"#FFAA00":"#004455"):"#004455";return e.jsxs(T,{label:"Empire · Lanes",badge:n.length?`${n.length}`:"–",badgeClass:"gold",cornerClass:"gold-corners",style:{gridArea:"lanes"},refreshing:r,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-cyan",onClick:u,children:"↻"})}),t&&e.jsx("div",{className:"error-txt",children:t}),n.map((c,d)=>e.jsxs("div",{className:"lane-row",children:[e.jsx(A,{color:v(c.status),size:5}),e.jsx("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:12,color:"#e0f4ff",flex:1},children:c.slug??c.name??c.project??"—"}),c.status&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:v(c.status),letterSpacing:"0.06em"},children:c.status.toUpperCase()}),c.next_action&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#FFAA00",maxWidth:100,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:c.next_action})]},c.slug??c.id??d)),!r&&!t&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no projects"})]})}function ce({call:l}){const[n,a]=o.useState(""),[r,s]=o.useState(""),[t,i]=o.useState(""),[u,v]=o.useState(!1),[c,d]=o.useState(null),f=async p=>{if(!n.trim()||!r.trim()){d({ok:!1,msg:"slug + subject required"});return}v(!0),d(null);const g=`${p==="ask"?"HANDOFF":"FYI"} -> ${n.trim()}: ${r.trim()}`,{status:N}=await l("POST","/brain/cards",{title:g,project:n.trim(),content:t.trim()||g}).catch(()=>({status:0}));v(!1),N===200||N===201?(d({ok:!0,msg:"card sent"}),s(""),i("")):d({ok:!1,msg:`HTTP ${N}`})};return e.jsx(T,{label:"Send to SCs",badge:"COMPOSE",cornerClass:"green-corners",style:{gridArea:"compose"},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:5,height:"100%"},children:[e.jsx("input",{className:"compose-input",placeholder:"slug (e.g. kjwidgetz-api)",value:n,onChange:p=>a(p.target.value)}),e.jsx("input",{className:"compose-input",placeholder:"subject…",value:r,onChange:p=>s(p.target.value)}),e.jsx("textarea",{className:"compose-input",placeholder:"body / context (optional)",value:t,onChange:p=>i(p.target.value),rows:3,style:{flex:1,minHeight:40}}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{className:"btn-sm btn-cyan",style:{flex:1},onClick:()=>f("ask"),disabled:u,children:u?"…":"ASK (HANDOFF →)"}),e.jsx("button",{className:"btn-sm btn-gold",style:{flex:1},onClick:()=>f("fyi"),disabled:u,children:u?"…":"BROADCAST (FYI →)"})]}),c&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:c.ok?"#00FF88":"#FF2244",letterSpacing:"0.08em"},children:[c.ok?"✓ ":"✗ ",c.msg]})]})})}function de({call:l}){const[n,a]=o.useState({}),[r,s]=o.useState({}),[t,i]=o.useState({}),[u,v]=o.useState(!1),[c,d]=o.useState({project:"",service:"",key:"",value:""}),[f,p]=o.useState(null),F=(m,h)=>`${m}/${h}`,g=async(m,h)=>{const j=F(m,h);s(S=>({...S,[j]:!0})),i(S=>({...S,[j]:null}));const{status:x,data:C}=await l("GET",`/brain/vault/${encodeURIComponent(m)}/${encodeURIComponent(h)}/reveal`).catch(()=>({status:0,data:null}));s(S=>({...S,[j]:!1})),x===200&&(C==null?void 0:C.value)!==void 0?a(S=>({...S,[j]:{value:C.value,visible:!0}})):i(S=>({...S,[j]:`HTTP ${x}`}))},N=(m,h)=>{const j=F(m,h);a(x=>({...x,[j]:{...x[j],visible:!1}}))},w=m=>{var h;return(h=navigator.clipboard)==null?void 0:h.writeText(m).catch(()=>{})},y=async m=>{m.preventDefault(),p("loading");const{status:h}=await l("POST","/brain/vault",c).catch(()=>({status:0}));h===200||h===201?(p({ok:!0,msg:`${c.key} saved`}),d({project:"",service:"",key:"",value:""}),setTimeout(()=>{p(null),v(!1)},2500)):p({ok:!1,msg:`HTTP ${h}`})};return e.jsxs(T,{label:"Vault · Keys",badge:"GATEWAY",badgeClass:"gold",cornerClass:"gold-corners",style:{gridArea:"vault"},children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-gold",onClick:()=>{v(m=>!m),p(null)},children:u?"CANCEL":"+ ADD"})}),u&&e.jsxs("form",{onSubmit:y,style:{marginBottom:8,display:"flex",flexDirection:"column",gap:4,borderBottom:"1px solid #002233",paddingBottom:8},children:[["project","service","key"].map(m=>e.jsx("input",{className:"compose-input",placeholder:m,value:c[m],onChange:h=>d(j=>({...j,[m]:h.target.value}))},m)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:c.value,onChange:m=>d(h=>({...h,value:m.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-gold",disabled:f==="loading",children:f==="loading"?"…":"SAVE TO VAULT"}),f&&f!=="loading"&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:f.ok?"#00FF88":"#FF2244"},children:[f.ok?"✓ ":"✗ ",f.msg]})]}),Z.map(({project:m,key:h})=>{const j=F(m,h),x=n[j],C=r[j],S=t[j];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",alignItems:"flex-start",gap:3},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"tag gold",children:m}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#7ab"},children:h})]}),!(x!=null&&x.visible)&&e.jsx("button",{className:"btn-sm btn-gold",style:{fontSize:8},onClick:()=>g(m,h),disabled:C,children:C?e.jsx("span",{className:"spinner"}):"REVEAL"})]}),(x==null?void 0:x.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"#00FF88",wordBreak:"break-all",flex:1},children:x.value}),e.jsx("button",{className:"btn-sm btn-green",style:{fontSize:7,padding:"1px 5px"},onClick:()=>w(x.value),children:"COPY"}),e.jsx("button",{className:"btn-sm btn-cyan",style:{fontSize:7,padding:"1px 5px"},onClick:()=>N(m,h),children:"HIDE"})]}),S&&e.jsx("div",{className:"error-txt",style:{fontSize:9},children:S})]},j)})]})}function pe({call:l,items:n,loading:a,onRefresh:r,err:s}){const[t,i]=o.useState({}),[u,v]=o.useState({}),[c,d]=o.useState({}),f=async(p,F,g)=>{v(y=>({...y,[p]:!0})),d(y=>({...y,[p]:null}));const N={title:p,action:F};g!=null&&g.trim()&&(N.text=g.trim());const{status:w}=await l("POST","/brain/respond",N).catch(()=>({status:0}));v(y=>({...y,[p]:!1})),w===200?(d(y=>({...y,[p]:{ok:!0,msg:`${F} sent`}})),i(y=>({...y,[p]:""})),r()):d(y=>({...y,[p]:{ok:!1,msg:`HTTP ${w}`}}))};return e.jsxs(T,{label:"Waiting On You",badge:n.length?`${n.length}`:"0",badgeClass:"amber",cornerClass:"amber-corners",style:{gridArea:"waiting"},refreshing:a,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-cyan",onClick:r,children:"↻"})}),s&&e.jsx("div",{className:"error-txt",children:s}),!a&&!s&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"nothing waiting"}),n.map((p,F)=>{var m;const g=p.title??p.id??String(F),N=p.action_type==="approve"||p.type==="approve",w=u[g],y=c[g];return e.jsxs("div",{style:{marginBottom:1},children:[e.jsxs("div",{className:"waiting-row-compact",children:[e.jsx("span",{className:"waiting-title",title:g,children:g}),N?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"btn-sm btn-green",style:{padding:"2px 7px",fontSize:9},disabled:w,onClick:()=>f(g,"approve",""),children:w?"…":"✓"}),e.jsx("button",{className:"btn-deny",style:{padding:"2px 7px",fontSize:9},disabled:w,onClick:()=>f(g,"deny",""),children:w?"…":"✗"})]}):e.jsxs(e.Fragment,{children:[e.jsx("input",{className:"compose-input reply-inline",placeholder:"reply…",value:t[g]??"",onChange:h=>i(j=>({...j,[g]:h.target.value}))}),e.jsx("button",{className:"btn-sm btn-cyan",style:{padding:"2px 6px",fontSize:9},disabled:w||!((m=t[g])!=null&&m.trim()),onClick:()=>f(g,"answer",t[g]),children:"SEND"}),e.jsx("button",{className:"btn-sm btn-green",style:{padding:"2px 6px",fontSize:9},disabled:w,onClick:()=>f(g,"approve",t[g]),children:"✓"}),e.jsx("button",{className:"btn-deny",style:{padding:"2px 6px",fontSize:9},disabled:w,onClick:()=>f(g,"deny",""),children:"✗"})]})]}),y&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:y.ok?"#00FF88":"#FF2244",paddingLeft:2},children:[y.ok?"✓ ":"✗ ",y.msg]})]},g)})]})}function ge(){return e.jsx(T,{label:"Product Quick-Links",badge:"LINKS",badgeClass:"green",cornerClass:"green-corners",style:{gridArea:"qlinks"},children:e.jsx("div",{className:"quick-links-grid",children:X.map(({label:l,url:n})=>e.jsx("a",{href:n,target:"_blank",rel:"noopener noreferrer",className:"quick-link-tile",children:l},l))})})}function ue({call:l}){const[n,a]=o.useState({}),[r,s]=o.useState({}),t=async i=>{const{slug:u,subject:v,body:c,label:d}=i;if(!window.confirm(`Send this command to ${u}?

"${v}"`))return;s(g=>({...g,[d]:!0})),a(g=>({...g,[d]:null}));const f=`HANDOFF -> ${u}: ${v}`,{status:p}=await l("POST","/brain/cards",{title:f,project:u,content:c}).catch(()=>({status:0}));s(g=>({...g,[d]:!1}));const F=p===200||p===201;a(g=>({...g,[d]:{ok:F,msg:F?`Sent to ${u}`:`HTTP ${p}`}})),F&&setTimeout(()=>a(g=>({...g,[d]:null})),3e3)};return e.jsx(T,{label:"Quick Commands",badge:"CMDS",badgeClass:"amber",cornerClass:"amber-corners",style:{gridArea:"qcmds"},children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:5},children:ee.map(i=>e.jsxs("div",{children:[e.jsx("button",{className:"btn-sm btn-amber",style:{width:"100%",textAlign:"left",letterSpacing:"0.1em",fontSize:9},disabled:r[i.label],onClick:()=>t(i),children:r[i.label]?"…":i.label}),n[i.label]&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:n[i.label].ok?"#00FF88":"#FF2244",marginTop:2,paddingLeft:2},children:[n[i.label].ok?"✓ ":"✗ ",n[i.label].msg]})]},i.label))})})}function me(){const l=o.useRef(!1),n=ne(),[a,r]=o.useState(()=>sessionStorage.getItem(E)??""),[s,t]=o.useState(!1),[i,u]=o.useState(null),[v,c]=o.useState([]),[d,f]=o.useState(!1),[p,F]=o.useState(null),[g,N]=o.useState([]),[w,y]=o.useState(!1),[m,h]=o.useState(null);o.useEffect(()=>{if(l.current)return;l.current=!0;const b=document.createElement("style");b.textContent=te,document.head.appendChild(b)},[]);const j=ae(a),x=o.useCallback(async(b,k,I)=>{const M=await j(b,k,I);return M.status===401&&(sessionStorage.removeItem(E),r(""),t(!0)),M},[j]);o.useEffect(()=>{if(!a){u(null);return}fetch(`${D}/health`).then(b=>b.json()).then(b=>u((b==null?void 0:b.status)==="ok")).catch(()=>u(!1))},[a]);const C=o.useCallback(async()=>{if(!a)return;f(!0),F(null);const{status:b,data:k}=await x("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(f(!1),b===200){const I=Array.isArray(k)?k:(k==null?void 0:k.items)??(k==null?void 0:k.cards)??[];c(I)}else F(`HTTP ${b}`)},[x,a]),S=o.useCallback(async()=>{if(!a)return;y(!0),h(null);const{status:b,data:k}=await x("GET","/brain/logs?limit=40").catch(()=>({status:0,data:null}));y(!1),b===200?N(Array.isArray(k)?k:(k==null?void 0:k.logs)??[]):h(`HTTP ${b}`)},[x,a]);o.useEffect(()=>{a&&(C(),S())},[a,C,S]),o.useEffect(()=>{if(!a)return;const b=setInterval(C,3e4);return()=>clearInterval(b)},[a,C]),o.useEffect(()=>{if(!a)return;const b=setInterval(S,3e4);return()=>clearInterval(b)},[a,S]);const K=b=>{sessionStorage.setItem(E,b),r(b),t(!1)},H=()=>{sessionStorage.removeItem(E),r(""),t(!1)},O=i===!0?"#00FF88":i===!1?"#FF2244":"#FFAA00",B=g.filter(b=>b.level==="error").length;return e.jsxs("div",{className:"kjle-root",children:[e.jsx("div",{className:"scanlines"}),!a&&e.jsx(se,{onLogin:K,wrongKey:s}),e.jsxs("div",{className:"topbar",children:[e.jsxs("div",{className:"topbar-inner",children:[e.jsx("div",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[e.jsx("span",{style:{fontSize:14,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:20,color:"#FFD700",letterSpacing:"0.1em",lineHeight:1},children:"BRAIN COCKPIT"}),e.jsx("span",{style:{width:1,height:12,background:"#002233",margin:"0 3px"}}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#004455",letterSpacing:"0.08em",lineHeight:1},children:"KJ EMPIRE · AI-GW v1.2"})]})}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(A,{color:O,pulse:!0,size:6}),e.jsxs("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:10,color:O,letterSpacing:"0.14em"},children:["GW ",i===!0?"ONLINE":i===!1?"OFFLINE":"CHECKING"]})]}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:13,color:"rgba(0,229,255,0.7)",letterSpacing:"0.06em"},children:n}),a&&e.jsx("button",{onClick:H,style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",background:"none",border:"1px solid #002233",padding:"2px 7px",cursor:"pointer",letterSpacing:"0.1em"},children:"LOGOUT"})]})]}),e.jsx("div",{className:"gold-rule"})]}),a&&e.jsx(oe,{gwOk:i,waitingCount:v.length,errorCount:B}),a&&e.jsxs("div",{className:"main-grid",children:[e.jsx(pe,{call:x,items:v,loading:d,onRefresh:C,err:p}),e.jsx(re,{call:x}),e.jsx(le,{call:x}),e.jsx(ie,{logs:g,loading:w,onRefresh:S,err:m}),e.jsx(ce,{call:x}),e.jsx(de,{call:x}),e.jsx(ge,{}),e.jsx(ue,{call:x})]}),e.jsxs("div",{className:"bbar",children:[e.jsx("div",{style:{display:"flex",alignItems:"center",gap:14},children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(A,{color:"#00FF88",size:4}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#00FF88",letterSpacing:"0.08em"},children:"kj-ai-gateway.onrender.com"})]})}),e.jsxs("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",letterSpacing:"0.08em"},children:["BRAIN COCKPIT · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]})]})}R.createRoot(document.getElementById("root")).render(e.jsx(G.StrictMode,{children:e.jsx(me,{})}));
