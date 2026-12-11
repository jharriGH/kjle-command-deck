import{r as s,a as _,R as $}from"./react-wGySg1uH.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const d of a.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function c(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=c(o);fetch(o.href,a)}})();var R={exports:{}},E={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var D=s,H=Symbol.for("react.element"),B=Symbol.for("react.fragment"),L=Object.prototype.hasOwnProperty,K=D.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Y={key:!0,ref:!0,__self:!0,__source:!0};function O(i,n,c){var r,o={},a=null,d=null;c!==void 0&&(a=""+c),n.key!==void 0&&(a=""+n.key),n.ref!==void 0&&(d=n.ref);for(r in n)L.call(n,r)&&!Y.hasOwnProperty(r)&&(o[r]=n[r]);if(i&&i.defaultProps)for(r in n=i.defaultProps,n)o[r]===void 0&&(o[r]=n[r]);return{$$typeof:H,type:i,key:a,ref:d,props:o,_owner:K.current}}E.Fragment=B;E.jsx=O;E.jsxs=O;R.exports=E;var e=R.exports,N={},I=_;N.createRoot=I.createRoot,N.hydrateRoot=I.hydrateRoot;const P="https://kj-ai-gateway.onrender.com",C="gw_key",W=[{project:"kj-ai-gateway",key:"ANTHROPIC_API_KEY"},{project:"kj-ai-gateway",key:"GATEWAY_KEYS"},{project:"kj-ai-gateway",key:"BRAIN_KEY"},{project:"kj-ai-gateway",key:"KJE_COSTS_SERVICE_KEY"},{project:"kj-ai-gateway",key:"KJE_COSTS_SUPABASE_URL"},{project:"kje-mcp",key:"DISPATCH_KEY"},{project:"kje-mcp",key:"BRAIN_KEY"},{project:"empire",key:"GITHUB_PAT"},{project:"empire",key:"RENDER_API_KEY"},{project:"empire",key:"RAILWAY_TOKEN"}],G=`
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
.btn-cyan  { border-color: #00E5FF; color: #00E5FF; background: rgba(0,229,255,0.07); }
.btn-cyan:hover  { background: rgba(0,229,255,0.16); }
.btn-gold  { border-color: #FFD700; color: #FFD700; background: rgba(255,215,0,0.07); }
.btn-gold:hover  { background: rgba(255,215,0,0.16); }
.btn-green { border-color: #00FF88; color: #00FF88; background: rgba(0,255,136,0.07); }
.btn-green:hover { background: rgba(0,255,136,0.16); }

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
`;function U(){const[i,n]=s.useState("");return s.useEffect(()=>{const c=()=>{const o=new Date;n(`${String(o.getUTCHours()).padStart(2,"0")}:${String(o.getUTCMinutes()).padStart(2,"0")}:${String(o.getUTCSeconds()).padStart(2,"0")}Z`)};c();const r=setInterval(c,1e3);return()=>clearInterval(r)},[]),i}function A({color:i,pulse:n=!1,size:c=5}){return e.jsx("span",{className:`sdot${n?" pulse":""}`,style:{width:c,height:c,background:i,boxShadow:`0 0 4px ${i}`,color:i}})}function T({label:i,badge:n,badgeClass:c="",cornerClass:r="",style:o={},children:a,refreshing:d}){return e.jsxs("div",{className:`panel ${r}`,style:o,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:i}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6},children:[d&&e.jsx("span",{className:"spinner"}),n&&e.jsx("span",{className:`panel-badge ${c}`,children:n})]})]}),e.jsx("div",{className:"panel-body",children:a})]})}function M(i){if(!i)return"";const n=(Date.now()-new Date(i).getTime())/1e3;return n<60?`${Math.floor(n)}s ago`:n<3600?`${Math.floor(n/60)}m ago`:n<86400?`${Math.floor(n/3600)}h ago`:`${Math.floor(n/86400)}d ago`}function J(i){return s.useCallback(async(c,r,o=null)=>{const a={method:c,headers:{"x-api-key":i,"Content-Type":"application/json"}};o&&(a.body=JSON.stringify(o));const d=await fetch(`${P}${r}`,a);return{status:d.status,data:d.status!==204?await d.json().catch(()=>null):null}},[i])}function V({onLogin:i,wrongKey:n}){const[c,r]=s.useState(""),o=a=>{a.preventDefault(),c.trim()&&i(c.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:o,children:[e.jsx("div",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:20,color:"#FFD700",letterSpacing:"0.1em"},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#004455",marginTop:6,letterSpacing:"0.1em"},children:"GATEWAY KEY REQUIRED"}),n&&e.jsx("div",{style:{marginTop:10,color:"#FF2244",fontFamily:"'Share Tech Mono',monospace",fontSize:10},children:"WRONG KEY — TRY AGAIN"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:c,onChange:a=>r(a.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"AUTHENTICATE"})]})})}function q({call:i}){const[n,c]=s.useState([]),[r,o]=s.useState(!1),[a,d]=s.useState(null),[p,j]=s.useState(""),t=s.useCallback(async()=>{o(!0),d(null);const l=`/brain/cards?limit=30${p?`&project=${encodeURIComponent(p)}`:""}`,{status:h,data:m}=await i("GET",l).catch(x=>({status:0,data:null}));o(!1),h===200?c(Array.isArray(m)?m:(m==null?void 0:m.cards)??[]):d(`HTTP ${h}`)},[i,p]);return s.useEffect(()=>{t()},[t]),s.useEffect(()=>{const l=setInterval(t,3e4);return()=>clearInterval(l)},[t]),e.jsxs(T,{label:"Mail · Brain Cards",badge:"30S",badgeClass:"amber",cornerClass:"amber-corners",style:{height:"100%"},refreshing:r,children:[e.jsxs("div",{style:{display:"flex",gap:4,marginBottom:6},children:[e.jsx("input",{className:"compose-input",style:{flex:1,fontSize:10,padding:"3px 6px"},placeholder:"filter project…",value:p,onChange:l=>j(l.target.value)}),e.jsx("button",{className:"btn-sm btn-cyan",onClick:t,children:"↻"})]}),a&&e.jsx("div",{className:"error-txt",children:a}),n.map((l,h)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:2},children:[l.project&&e.jsx("span",{className:"tag gold",children:l.project}),l.status&&e.jsx("span",{className:`tag ${l.status==="open"?"amber":"green"}`,children:l.status}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344"},children:M(l.created_at)})]}),e.jsx("div",{style:{fontWeight:700,fontSize:12,color:"#e0f4ff",lineHeight:1.3},children:l.title}),l.content&&e.jsx("div",{style:{fontSize:10,color:"#006677",marginTop:2,fontFamily:"'Share Tech Mono',monospace",whiteSpace:"pre-wrap",maxHeight:40,overflow:"hidden"},children:l.content})]},l.id??h)),!r&&!a&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no cards"})]})}function Q({call:i}){const[n,c]=s.useState([]),[r,o]=s.useState(!1),[a,d]=s.useState(null),p=s.useCallback(async()=>{o(!0),d(null);const{status:t,data:l}=await i("GET","/brain/logs?limit=40").catch(()=>({status:0,data:null}));o(!1),t===200?c(Array.isArray(l)?l:(l==null?void 0:l.logs)??[]):d(`HTTP ${t}`)},[i]);s.useEffect(()=>{p()},[p]),s.useEffect(()=>{const t=setInterval(p,3e4);return()=>clearInterval(t)},[p]);const j=t=>({error:"#FF2244",warn:"#FFAA00",info:"#00E5FF"})[t]??"#004455";return e.jsxs(T,{label:"Activity · Brain Logs",badge:"30S",badgeClass:"amber",cornerClass:"amber-corners",style:{height:"100%"},refreshing:r,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-cyan",onClick:p,children:"↻"})}),a&&e.jsx("div",{className:"error-txt",children:a}),n.map((t,l)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:2},children:[t.level&&e.jsxs("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:j(t.level),letterSpacing:"0.08em"},children:["[",t.level.toUpperCase(),"]"]}),t.project&&e.jsx("span",{className:"tag",children:t.project}),t.source&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344"},children:t.source}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",marginLeft:"auto"},children:M(t.timestamp??t.created_at)})]}),e.jsx("div",{style:{fontSize:10,color:"#7ab",fontFamily:"'Share Tech Mono',monospace",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:36,overflow:"hidden"},children:t.content??t.summary??""})]},t.id??l)),!r&&!a&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no logs"})]})}function Z({call:i}){const[n,c]=s.useState([]),[r,o]=s.useState(!1),[a,d]=s.useState(null),p=s.useCallback(async()=>{o(!0),d(null);const{status:t,data:l}=await i("GET","/brain/projects").catch(()=>({status:0,data:null}));if(o(!1),t===200){const h=Array.isArray(l)?l:(l==null?void 0:l.projects)??[];c(h)}else d(`HTTP ${t}`)},[i]);s.useEffect(()=>{p()},[p]),s.useEffect(()=>{const t=setInterval(p,6e4);return()=>clearInterval(t)},[p]);const j=t=>t?(t=t.toLowerCase(),t==="active"||t==="launched"?"#00FF88":t==="building"?"#00E5FF":t==="parked"?"#FFAA00":"#004455"):"#004455";return e.jsxs(T,{label:"Lanes · Projects",badge:n.length?`${n.length}`:"–",badgeClass:"gold",cornerClass:"gold-corners",style:{height:"100%"},refreshing:r,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-cyan",onClick:p,children:"↻"})}),a&&e.jsx("div",{className:"error-txt",children:a}),n.map((t,l)=>e.jsxs("div",{className:"lane-row",children:[e.jsx(A,{color:j(t.status),size:5}),e.jsx("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:12,color:"#e0f4ff",flex:1},children:t.slug??t.name??t.project??"—"}),t.status&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:j(t.status),letterSpacing:"0.06em"},children:t.status.toUpperCase()}),t.next_action&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#FFAA00",maxWidth:120,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:t.next_action})]},t.slug??t.id??l)),!r&&!a&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no projects"})]})}function X({call:i}){const[n,c]=s.useState(""),[r,o]=s.useState(""),[a,d]=s.useState(""),[p,j]=s.useState(!1),[t,l]=s.useState(null),h=async m=>{if(!n.trim()||!r.trim()){l({ok:!1,msg:"slug + subject required"});return}j(!0),l(null);const F=`${m==="ask"?"HANDOFF":"FYI"} -> ${n.trim()}: ${r.trim()}`,{status:f}=await i("POST","/brain/cards",{title:F,project:n.trim(),content:a.trim()||F}).catch(()=>({status:0}));j(!1),f===200||f===201?(l({ok:!0,msg:"card sent"}),o(""),d("")):l({ok:!1,msg:`HTTP ${f}`})};return e.jsx(T,{label:"Send to SCs",badge:"COMPOSE",cornerClass:"green-corners",style:{height:"100%"},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:5,height:"100%"},children:[e.jsx("input",{className:"compose-input",placeholder:"slug (e.g. kjwidgetz-api)",value:n,onChange:m=>c(m.target.value)}),e.jsx("input",{className:"compose-input",placeholder:"subject…",value:r,onChange:m=>o(m.target.value)}),e.jsx("textarea",{className:"compose-input",placeholder:"body / context (optional)",value:a,onChange:m=>d(m.target.value),rows:3,style:{flex:1,minHeight:40}}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{className:"btn-sm btn-cyan",style:{flex:1},onClick:()=>h("ask"),disabled:p,children:p?"…":"ASK (HANDOFF →)"}),e.jsx("button",{className:"btn-sm btn-gold",style:{flex:1},onClick:()=>h("fyi"),disabled:p,children:p?"…":"BROADCAST (FYI →)"})]}),t&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:t.ok?"#00FF88":"#FF2244",letterSpacing:"0.08em"},children:[t.ok?"✓ ":"✗ ",t.msg]})]})})}function ee({call:i}){const[n,c]=s.useState(""),[r,o]=s.useState([]),[a,d]=s.useState(!1),[p,j]=s.useState(null),t=s.useRef(null),l=async h=>{if(h.preventDefault(),!n.trim()||a)return;const m=n.trim();c("");const x=[...r,{role:"user",content:m}];o(x),d(!0),j(null);const{status:F,data:f}=await i("POST","/v1/messages",{model:"claude-haiku-5-5",max_tokens:1024,system:"You are the KJ Empire Brain assistant. Be concise and direct. Help Jim (jharriGH) manage empire operations.",messages:x}).catch(()=>({status:0,data:null}));if(d(!1),F===200&&(f!=null&&f.content)){const S=f.content.map(y=>y.text??"").join("");o(y=>[...y,{role:"assistant",content:S}])}else j(`HTTP ${F}`)};return s.useEffect(()=>{t.current&&(t.current.scrollTop=t.current.scrollHeight)},[r,a]),e.jsx(T,{label:"Ask the Brain · AI",badge:"HAIKU-5",badgeClass:"green",cornerClass:"green-corners",style:{height:"100%"},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",height:"100%",gap:5},children:[e.jsxs("div",{ref:t,style:{flex:1,overflowY:"auto",minHeight:0,scrollbarWidth:"thin"},children:[r.length===0&&!a&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"ask the empire brain…"}),r.map((h,m)=>e.jsxs("div",{className:"ai-bubble",children:[e.jsx("div",{className:`ai-label ${h.role==="user",""}`,style:{color:h.role==="user"?"#004455":"#003344"},children:h.role==="user"?"YOU":"BRAIN"}),e.jsx("div",{className:`ai-bubble ${h.role}`,style:{paddingTop:0},children:h.content})]},m)),a&&e.jsxs("div",{className:"ai-bubble",children:[e.jsx("div",{className:"ai-label",style:{color:"#003344"},children:"BRAIN"}),e.jsx("span",{className:"spinner"})]}),p&&e.jsx("div",{className:"error-txt",children:p})]}),e.jsxs("form",{onSubmit:l,style:{display:"flex",gap:5,flexShrink:0},children:[e.jsx("input",{className:"compose-input",placeholder:"message…",value:n,onChange:h=>c(h.target.value),style:{flex:1}}),e.jsx("button",{type:"submit",className:"btn-sm btn-green",disabled:a||!n.trim(),children:"SEND"})]}),r.length>0&&e.jsx("button",{className:"btn-sm btn-cyan",style:{alignSelf:"flex-end",fontSize:8},onClick:()=>{o([]),j(null)},children:"CLEAR"})]})})}function te({call:i}){const[n,c]=s.useState({}),[r,o]=s.useState({}),[a,d]=s.useState({}),[p,j]=s.useState(!1),[t,l]=s.useState({project:"",service:"",key:"",value:""}),[h,m]=s.useState(null),x=(b,u)=>`${b}/${u}`,F=async(b,u)=>{const g=x(b,u);o(k=>({...k,[g]:!0})),d(k=>({...k,[g]:null}));const{status:v,data:w}=await i("GET",`/brain/vault/${encodeURIComponent(b)}/${encodeURIComponent(u)}/reveal`).catch(()=>({status:0,data:null}));o(k=>({...k,[g]:!1})),v===200&&(w==null?void 0:w.value)!==void 0?c(k=>({...k,[g]:{value:w.value,visible:!0}})):d(k=>({...k,[g]:`HTTP ${v}`}))},f=(b,u)=>{const g=x(b,u);c(v=>({...v,[g]:{...v[g],visible:!1}}))},S=b=>{var u;return(u=navigator.clipboard)==null?void 0:u.writeText(b).catch(()=>{})},y=async b=>{b.preventDefault(),m("loading");const{status:u}=await i("POST","/brain/vault",t).catch(()=>({status:0}));u===200||u===201?(m({ok:!0,msg:`${t.key} saved`}),l({project:"",service:"",key:"",value:""}),setTimeout(()=>{m(null),j(!1)},2500)):m({ok:!1,msg:`HTTP ${u}`})};return e.jsxs(T,{label:"Vault · Keys",badge:"GATEWAY",badgeClass:"gold",cornerClass:"gold-corners",style:{height:"100%"},children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-gold",onClick:()=>{j(b=>!b),m(null)},children:p?"CANCEL":"+ ADD"})}),p&&e.jsxs("form",{onSubmit:y,style:{marginBottom:8,display:"flex",flexDirection:"column",gap:4,borderBottom:"1px solid #002233",paddingBottom:8},children:[["project","service","key"].map(b=>e.jsx("input",{className:"compose-input",placeholder:b,value:t[b],onChange:u=>l(g=>({...g,[b]:u.target.value}))},b)),e.jsx("input",{className:"compose-input",type:"password",placeholder:"value",value:t.value,onChange:b=>l(u=>({...u,value:b.target.value}))}),e.jsx("button",{type:"submit",className:"btn-sm btn-gold",disabled:h==="loading",children:h==="loading"?"…":"SAVE TO VAULT"}),h&&h!=="loading"&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:h.ok?"#00FF88":"#FF2244"},children:[h.ok?"✓ ":"✗ ",h.msg]})]}),W.map(({project:b,key:u})=>{const g=x(b,u),v=n[g],w=r[g],k=a[g];return e.jsxs("div",{className:"vault-row",style:{flexDirection:"column",alignItems:"flex-start",gap:3},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%"},children:[e.jsxs("div",{children:[e.jsx("span",{className:"tag gold",children:b}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#7ab"},children:u})]}),!(v!=null&&v.visible)&&e.jsx("button",{className:"btn-sm btn-gold",style:{fontSize:8},onClick:()=>F(b,u),disabled:w,children:w?e.jsx("span",{className:"spinner"}):"REVEAL"})]}),(v==null?void 0:v.visible)&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%",flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:"#00FF88",wordBreak:"break-all",flex:1},children:v.value}),e.jsx("button",{className:"btn-sm btn-green",style:{fontSize:7,padding:"1px 5px"},onClick:()=>S(v.value),children:"COPY"}),e.jsx("button",{className:"btn-sm btn-cyan",style:{fontSize:7,padding:"1px 5px"},onClick:()=>f(b,u),children:"HIDE"})]}),k&&e.jsx("div",{className:"error-txt",style:{fontSize:9},children:k})]},g)})]})}function z({call:i}){const[n,c]=s.useState([]),[r,o]=s.useState(!1),[a,d]=s.useState(null),[p,j]=s.useState({}),[t,l]=s.useState({}),[h,m]=s.useState({}),x=s.useCallback(async()=>{o(!0),d(null);const{status:f,data:S}=await i("GET","/brain/waiting").catch(()=>({status:0,data:null}));if(o(!1),f===200){const y=Array.isArray(S)?S:(S==null?void 0:S.items)??(S==null?void 0:S.cards)??[];c(y)}else d(`HTTP ${f}`)},[i]);s.useEffect(()=>{x()},[x]),s.useEffect(()=>{const f=setInterval(x,3e4);return()=>clearInterval(f)},[x]);const F=async(f,S,y)=>{l(g=>({...g,[f]:!0})),m(g=>({...g,[f]:null}));const b={title:f,action:S};y!=null&&y.trim()&&(b.text=y.trim());const{status:u}=await i("POST","/brain/respond",b).catch(()=>({status:0}));l(g=>({...g,[f]:!1})),u===200?(m(g=>({...g,[f]:{ok:!0,msg:`${S} sent`}})),j(g=>({...g,[f]:""})),await x()):m(g=>({...g,[f]:{ok:!1,msg:`HTTP ${u}`}}))};return e.jsxs(T,{label:"Waiting On You",badge:n.length?`${n.length}`:"0",badgeClass:"amber",cornerClass:"amber-corners",style:{height:"100%"},refreshing:r,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-cyan",onClick:x,children:"↻"})}),a&&e.jsx("div",{className:"error-txt",children:a}),!r&&!a&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"nothing waiting"}),n.map((f,S)=>{var v;const y=f.title??f.id??String(S),b=f.action_type==="approve"||f.type==="approve",u=t[y],g=h[y];return e.jsxs("div",{className:"row-item",children:[e.jsx("div",{style:{fontWeight:700,fontSize:11,color:"#e0f4ff",marginBottom:3,lineHeight:1.3},children:y}),f.content&&e.jsx("div",{style:{fontSize:9,color:"#006677",fontFamily:"'Share Tech Mono',monospace",marginBottom:4,whiteSpace:"pre-wrap",maxHeight:28,overflow:"hidden"},children:f.content}),b?e.jsxs("div",{style:{display:"flex",gap:4},children:[e.jsx("button",{className:"btn-sm btn-green",disabled:u,onClick:()=>F(y,"approve",""),children:u?"…":"APPROVE"}),e.jsx("button",{className:"btn-sm",style:{borderColor:"#FF2244",color:"#FF2244",background:"rgba(255,34,68,0.07)",fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:10,letterSpacing:"0.16em",textTransform:"uppercase",padding:"4px 10px",border:"1px solid",cursor:"pointer"},disabled:u,onClick:()=>F(y,"deny",""),children:u?"…":"DENY"})]}):e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:3},children:[e.jsx("textarea",{className:"compose-input",placeholder:"reply…",rows:2,value:p[y]??"",onChange:w=>j(k=>({...k,[y]:w.target.value}))}),e.jsxs("div",{style:{display:"flex",gap:4},children:[e.jsx("button",{className:"btn-sm btn-cyan",style:{flex:1},disabled:u||!((v=p[y])!=null&&v.trim()),onClick:()=>F(y,"answer",p[y]),children:u?"…":"SEND"}),e.jsx("button",{className:"btn-sm btn-green",disabled:u,title:"Approve",onClick:()=>F(y,"approve",p[y]),children:"✓"}),e.jsx("button",{className:"btn-sm",style:{borderColor:"#FF2244",color:"#FF2244",background:"rgba(255,34,68,0.07)",fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:10,padding:"4px 8px",border:"1px solid",cursor:"pointer"},disabled:u,title:"Deny",onClick:()=>F(y,"deny",""),children:"✗"})]})]}),g&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:g.ok?"#00FF88":"#FF2244",marginTop:2},children:[g.ok?"✓ ":"✗ ",g.msg]})]},y)})]})}function ne(){const i=s.useRef(!1),n=U(),[c,r]=s.useState(()=>sessionStorage.getItem(C)??""),[o,a]=s.useState(!1),[d,p]=s.useState(null);s.useEffect(()=>{if(i.current)return;i.current=!0;const x=document.createElement("style");x.textContent=G,document.head.appendChild(x)},[]);const j=J(c),t=s.useCallback(async(x,F,f)=>{const S=await j(x,F,f);return S.status===401&&(sessionStorage.removeItem(C),r(""),a(!0)),S},[j]);s.useEffect(()=>{if(!c){p(null);return}fetch(`${P}/health`).then(x=>x.json()).then(x=>p((x==null?void 0:x.status)==="ok")).catch(()=>p(!1))},[c]);const l=x=>{sessionStorage.setItem(C,x),r(x),a(!1)},h=()=>{sessionStorage.removeItem(C),r(""),a(!1)},m=d===!0?"#00FF88":d===!1?"#FF2244":"#FFAA00";return e.jsxs("div",{className:"kjle-root",children:[e.jsx("div",{className:"scanlines"}),!c&&e.jsx(V,{onLogin:l,wrongKey:o}),e.jsxs("div",{className:"topbar",children:[e.jsxs("div",{className:"topbar-inner",children:[e.jsx("div",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[e.jsx("span",{style:{fontSize:14,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:20,color:"#FFD700",letterSpacing:"0.1em",lineHeight:1},children:"BRAIN COCKPIT"}),e.jsx("span",{style:{width:1,height:12,background:"#002233",margin:"0 3px"}}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#004455",letterSpacing:"0.08em",lineHeight:1},children:"KJ EMPIRE · AI-GW v1.2"})]})}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(A,{color:m,pulse:!0,size:6}),e.jsxs("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:10,color:m,letterSpacing:"0.14em"},children:["GW ",d===!0?"ONLINE":d===!1?"OFFLINE":"CHECKING"]})]}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:13,color:"rgba(0,229,255,0.7)",letterSpacing:"0.06em"},children:n}),c&&e.jsx("button",{onClick:h,style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",background:"none",border:"1px solid #002233",padding:"2px 7px",cursor:"pointer",letterSpacing:"0.1em"},children:"LOGOUT"})]})]}),e.jsx("div",{className:"gold-rule"})]}),c&&e.jsx(z,{call:t}),c&&e.jsxs("div",{style:{position:"relative",zIndex:2,flex:1,overflow:"hidden",display:"grid",gridTemplateRows:"1fr 1fr",gap:8,padding:8},children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"35fr 35fr 30fr",gap:8,minHeight:0},children:[e.jsx(q,{call:t}),e.jsx(Q,{call:t}),e.jsx(Z,{call:t})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"24fr 34fr 21fr 21fr",gap:8,minHeight:0},children:[e.jsx(X,{call:t}),e.jsx(ee,{call:t}),e.jsx(te,{call:t}),e.jsx(z,{call:t})]})]}),e.jsxs("div",{className:"bbar",children:[e.jsx("div",{style:{display:"flex",alignItems:"center",gap:14},children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(A,{color:"#00FF88",size:4}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#00FF88",letterSpacing:"0.08em"},children:"kj-ai-gateway.onrender.com"})]})}),e.jsxs("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",letterSpacing:"0.08em"},children:["BRAIN COCKPIT · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]})]})}N.createRoot(document.getElementById("root")).render(e.jsx($.StrictMode,{children:e.jsx(ne,{})}));
