import{r as a,a as A,R as I}from"./react-wGySg1uH.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function c(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=c(o);fetch(o.href,s)}})();var E={exports:{}},S={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z=a,R=Symbol.for("react.element"),_=Symbol.for("react.fragment"),O=Object.prototype.hasOwnProperty,M=z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,P={key:!0,ref:!0,__self:!0,__source:!0};function T(i,n,c){var r,o={},s=null,d=null;c!==void 0&&(s=""+c),n.key!==void 0&&(s=""+n.key),n.ref!==void 0&&(d=n.ref);for(r in n)O.call(n,r)&&!P.hasOwnProperty(r)&&(o[r]=n[r]);if(i&&i.defaultProps)for(r in n=i.defaultProps,n)o[r]===void 0&&(o[r]=n[r]);return{$$typeof:R,type:i,key:s,ref:d,props:o,_owner:M.current}}S.Fragment=_;S.jsx=T;S.jsxs=T;E.exports=S;var e=E.exports,F={},w=A;F.createRoot=w.createRoot,F.hydrateRoot=w.hydrateRoot;const C="https://kj-ai-gateway.onrender.com",j="gw_key",$=[{project:"kj-ai-gateway",key:"ANTHROPIC_API_KEY"},{project:"kj-ai-gateway",key:"GATEWAY_KEYS"},{project:"kj-ai-gateway",key:"BRAIN_KEY"},{project:"kj-ai-gateway",key:"KJE_COSTS_SERVICE_KEY"},{project:"kj-ai-gateway",key:"KJE_COSTS_SUPABASE_URL"},{project:"kje-mcp",key:"DISPATCH_KEY"},{project:"kje-mcp",key:"BRAIN_KEY"},{project:"empire",key:"GITHUB_PAT"},{project:"empire",key:"RENDER_API_KEY"},{project:"empire",key:"RAILWAY_TOKEN"}],L=`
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
`;function H(){const[i,n]=a.useState("");return a.useEffect(()=>{const c=()=>{const o=new Date;n(`${String(o.getUTCHours()).padStart(2,"0")}:${String(o.getUTCMinutes()).padStart(2,"0")}:${String(o.getUTCSeconds()).padStart(2,"0")}Z`)};c();const r=setInterval(c,1e3);return()=>clearInterval(r)},[]),i}function k({color:i,pulse:n=!1,size:c=5}){return e.jsx("span",{className:`sdot${n?" pulse":""}`,style:{width:c,height:c,background:i,boxShadow:`0 0 4px ${i}`,color:i}})}function b({label:i,badge:n,badgeClass:c="",cornerClass:r="",style:o={},children:s,refreshing:d}){return e.jsxs("div",{className:`panel ${r}`,style:o,children:[e.jsxs("div",{className:"panel-header",children:[e.jsx("span",{className:"panel-label",children:i}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6},children:[d&&e.jsx("span",{className:"spinner"}),n&&e.jsx("span",{className:`panel-badge ${c}`,children:n})]})]}),e.jsx("div",{className:"panel-body",children:s})]})}function N(i){if(!i)return"";const n=(Date.now()-new Date(i).getTime())/1e3;return n<60?`${Math.floor(n)}s ago`:n<3600?`${Math.floor(n/60)}m ago`:n<86400?`${Math.floor(n/3600)}h ago`:`${Math.floor(n/86400)}d ago`}function K(i){return a.useCallback(async(c,r,o=null)=>{const s={method:c,headers:{"x-api-key":i,"Content-Type":"application/json"}};o&&(s.body=JSON.stringify(o));const d=await fetch(`${C}${r}`,s);return{status:d.status,data:d.status!==204?await d.json().catch(()=>null):null}},[i])}function D({onLogin:i,wrongKey:n}){const[c,r]=a.useState(""),o=s=>{s.preventDefault(),c.trim()&&i(c.trim())};return e.jsx("div",{className:"login-overlay",children:e.jsxs("form",{className:"login-box",onSubmit:o,children:[e.jsx("div",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:20,color:"#FFD700",letterSpacing:"0.1em"},children:"👑 KJ BRAIN COCKPIT"}),e.jsx("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#004455",marginTop:6,letterSpacing:"0.1em"},children:"GATEWAY KEY REQUIRED"}),n&&e.jsx("div",{style:{marginTop:10,color:"#FF2244",fontFamily:"'Share Tech Mono',monospace",fontSize:10},children:"WRONG KEY — TRY AGAIN"}),e.jsx("input",{className:"login-input",type:"password",placeholder:"Enter gateway key…",value:c,onChange:s=>r(s.target.value),autoFocus:!0}),e.jsx("button",{type:"submit",className:"login-btn",children:"AUTHENTICATE"})]})})}function B({call:i}){const[n,c]=a.useState([]),[r,o]=a.useState(!1),[s,d]=a.useState(null),[p,u]=a.useState(""),t=a.useCallback(async()=>{o(!0),d(null);const l=`/brain/cards?limit=30${p?`&project=${encodeURIComponent(p)}`:""}`,{status:f,data:g}=await i("GET",l).catch(h=>({status:0,data:null}));o(!1),f===200?c(Array.isArray(g)?g:(g==null?void 0:g.cards)??[]):d(`HTTP ${f}`)},[i,p]);return a.useEffect(()=>{t()},[t]),a.useEffect(()=>{const l=setInterval(t,3e4);return()=>clearInterval(l)},[t]),e.jsxs(b,{label:"Mail · Brain Cards",badge:"30S",badgeClass:"amber",cornerClass:"amber-corners",style:{height:"100%"},refreshing:r,children:[e.jsxs("div",{style:{display:"flex",gap:4,marginBottom:6},children:[e.jsx("input",{className:"compose-input",style:{flex:1,fontSize:10,padding:"3px 6px"},placeholder:"filter project…",value:p,onChange:l=>u(l.target.value)}),e.jsx("button",{className:"btn-sm btn-cyan",onClick:t,children:"↻"})]}),s&&e.jsx("div",{className:"error-txt",children:s}),n.map((l,f)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:2},children:[l.project&&e.jsx("span",{className:"tag gold",children:l.project}),l.status&&e.jsx("span",{className:`tag ${l.status==="open"?"amber":"green"}`,children:l.status}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344"},children:N(l.created_at)})]}),e.jsx("div",{style:{fontWeight:700,fontSize:12,color:"#e0f4ff",lineHeight:1.3},children:l.title}),l.content&&e.jsx("div",{style:{fontSize:10,color:"#006677",marginTop:2,fontFamily:"'Share Tech Mono',monospace",whiteSpace:"pre-wrap",maxHeight:40,overflow:"hidden"},children:l.content})]},l.id??f)),!r&&!s&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no cards"})]})}function Y({call:i}){const[n,c]=a.useState([]),[r,o]=a.useState(!1),[s,d]=a.useState(null),p=a.useCallback(async()=>{o(!0),d(null);const{status:t,data:l}=await i("GET","/brain/logs?limit=40").catch(()=>({status:0,data:null}));o(!1),t===200?c(Array.isArray(l)?l:(l==null?void 0:l.logs)??[]):d(`HTTP ${t}`)},[i]);a.useEffect(()=>{p()},[p]),a.useEffect(()=>{const t=setInterval(p,3e4);return()=>clearInterval(t)},[p]);const u=t=>({error:"#FF2244",warn:"#FFAA00",info:"#00E5FF"})[t]??"#004455";return e.jsxs(b,{label:"Activity · Brain Logs",badge:"30S",badgeClass:"amber",cornerClass:"amber-corners",style:{height:"100%"},refreshing:r,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-cyan",onClick:p,children:"↻"})}),s&&e.jsx("div",{className:"error-txt",children:s}),n.map((t,l)=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginBottom:2},children:[t.level&&e.jsxs("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:u(t.level),letterSpacing:"0.08em"},children:["[",t.level.toUpperCase(),"]"]}),t.project&&e.jsx("span",{className:"tag",children:t.project}),t.source&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344"},children:t.source}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",marginLeft:"auto"},children:N(t.timestamp??t.created_at)})]}),e.jsx("div",{style:{fontSize:10,color:"#7ab",fontFamily:"'Share Tech Mono',monospace",lineHeight:1.4,whiteSpace:"pre-wrap",maxHeight:36,overflow:"hidden"},children:t.content??t.summary??""})]},t.id??l)),!r&&!s&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no logs"})]})}function G({call:i}){const[n,c]=a.useState([]),[r,o]=a.useState(!1),[s,d]=a.useState(null),p=a.useCallback(async()=>{o(!0),d(null);const{status:t,data:l}=await i("GET","/brain/projects").catch(()=>({status:0,data:null}));if(o(!1),t===200){const f=Array.isArray(l)?l:(l==null?void 0:l.projects)??[];c(f)}else d(`HTTP ${t}`)},[i]);a.useEffect(()=>{p()},[p]),a.useEffect(()=>{const t=setInterval(p,6e4);return()=>clearInterval(t)},[p]);const u=t=>t?(t=t.toLowerCase(),t==="active"||t==="launched"?"#00FF88":t==="building"?"#00E5FF":t==="parked"?"#FFAA00":"#004455"):"#004455";return e.jsxs(b,{label:"Lanes · Projects",badge:n.length?`${n.length}`:"–",badgeClass:"gold",cornerClass:"gold-corners",style:{height:"100%"},refreshing:r,children:[e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginBottom:6},children:e.jsx("button",{className:"btn-sm btn-cyan",onClick:p,children:"↻"})}),s&&e.jsx("div",{className:"error-txt",children:s}),n.map((t,l)=>e.jsxs("div",{className:"lane-row",children:[e.jsx(k,{color:u(t.status),size:5}),e.jsx("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:12,color:"#e0f4ff",flex:1},children:t.slug??t.name??t.project??"—"}),t.status&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:u(t.status),letterSpacing:"0.06em"},children:t.status.toUpperCase()}),t.next_action&&e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#FFAA00",maxWidth:120,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:t.next_action})]},t.slug??t.id??l)),!r&&!s&&n.length===0&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"no projects"})]})}function W({call:i}){const[n,c]=a.useState(""),[r,o]=a.useState(""),[s,d]=a.useState(""),[p,u]=a.useState(!1),[t,l]=a.useState(null),f=async g=>{if(!n.trim()||!r.trim()){l({ok:!1,msg:"slug + subject required"});return}u(!0),l(null);const x=`${g==="ask"?"HANDOFF":"FYI"} -> ${n.trim()}: ${r.trim()}`,{status:m}=await i("POST","/brain/cards",{title:x,project:n.trim(),content:s.trim()||x}).catch(()=>({status:0}));u(!1),m===200||m===201?(l({ok:!0,msg:"card sent"}),o(""),d("")):l({ok:!1,msg:`HTTP ${m}`})};return e.jsx(b,{label:"Send to SCs",badge:"COMPOSE",cornerClass:"green-corners",style:{height:"100%"},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:5,height:"100%"},children:[e.jsx("input",{className:"compose-input",placeholder:"slug (e.g. kjwidgetz-api)",value:n,onChange:g=>c(g.target.value)}),e.jsx("input",{className:"compose-input",placeholder:"subject…",value:r,onChange:g=>o(g.target.value)}),e.jsx("textarea",{className:"compose-input",placeholder:"body / context (optional)",value:s,onChange:g=>d(g.target.value),rows:3,style:{flex:1,minHeight:40}}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{className:"btn-sm btn-cyan",style:{flex:1},onClick:()=>f("ask"),disabled:p,children:p?"…":"ASK (HANDOFF →)"}),e.jsx("button",{className:"btn-sm btn-gold",style:{flex:1},onClick:()=>f("fyi"),disabled:p,children:p?"…":"BROADCAST (FYI →)"})]}),t&&e.jsxs("div",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:9,color:t.ok?"#00FF88":"#FF2244",letterSpacing:"0.08em"},children:[t.ok?"✓ ":"✗ ",t.msg]})]})})}function U({call:i}){const[n,c]=a.useState(""),[r,o]=a.useState([]),[s,d]=a.useState(!1),[p,u]=a.useState(null),t=a.useRef(null),l=async f=>{if(f.preventDefault(),!n.trim()||s)return;const g=n.trim();c("");const h=[...r,{role:"user",content:g}];o(h),d(!0),u(null);const{status:x,data:m}=await i("POST","/v1/messages",{model:"claude-haiku-5-5",max_tokens:1024,system:"You are the KJ Empire Brain assistant. Be concise and direct. Help Jim (jharriGH) manage empire operations.",messages:h}).catch(()=>({status:0,data:null}));if(d(!1),x===200&&(m!=null&&m.content)){const y=m.content.map(v=>v.text??"").join("");o(v=>[...v,{role:"assistant",content:y}])}else u(`HTTP ${x}`)};return a.useEffect(()=>{t.current&&(t.current.scrollTop=t.current.scrollHeight)},[r,s]),e.jsx(b,{label:"Ask the Brain · AI",badge:"HAIKU-5",badgeClass:"green",cornerClass:"green-corners",style:{height:"100%"},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",height:"100%",gap:5},children:[e.jsxs("div",{ref:t,style:{flex:1,overflowY:"auto",minHeight:0,scrollbarWidth:"thin"},children:[r.length===0&&!s&&e.jsx("div",{style:{color:"#003344",fontSize:10,fontFamily:"'Share Tech Mono',monospace"},children:"ask the empire brain…"}),r.map((f,g)=>e.jsxs("div",{className:"ai-bubble",children:[e.jsx("div",{className:`ai-label ${f.role==="user",""}`,style:{color:f.role==="user"?"#004455":"#003344"},children:f.role==="user"?"YOU":"BRAIN"}),e.jsx("div",{className:`ai-bubble ${f.role}`,style:{paddingTop:0},children:f.content})]},g)),s&&e.jsxs("div",{className:"ai-bubble",children:[e.jsx("div",{className:"ai-label",style:{color:"#003344"},children:"BRAIN"}),e.jsx("span",{className:"spinner"})]}),p&&e.jsx("div",{className:"error-txt",children:p})]}),e.jsxs("form",{onSubmit:l,style:{display:"flex",gap:5,flexShrink:0},children:[e.jsx("input",{className:"compose-input",placeholder:"message…",value:n,onChange:f=>c(f.target.value),style:{flex:1}}),e.jsx("button",{type:"submit",className:"btn-sm btn-green",disabled:s||!n.trim(),children:"SEND"})]}),r.length>0&&e.jsx("button",{className:"btn-sm btn-cyan",style:{alignSelf:"flex-end",fontSize:8},onClick:()=>{o([]),u(null)},children:"CLEAR"})]})})}function J(){return e.jsxs(b,{label:"Vault · Key Names",badge:"LOCAL",badgeClass:"gold",cornerClass:"gold-corners",style:{height:"100%"},children:[e.jsx("div",{style:{marginBottom:6,fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",lineHeight:1.5},children:"Reveal opens kjreveal:// on Jim's machine. No secrets transmitted."}),$.map(({project:i,key:n})=>e.jsxs("div",{className:"vault-row",children:[e.jsxs("div",{children:[e.jsx("span",{className:"tag gold",children:i}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#7ab"},children:n})]}),e.jsx("a",{href:`kjreveal://v/${i}/${n}`,style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:9,color:"#00E5FF",letterSpacing:"0.14em",textDecoration:"none",padding:"2px 7px",border:"1px solid rgba(0,229,255,0.3)"},children:"REVEAL"})]},`${i}/${n}`))]})}function V(){const i=a.useRef(!1),n=H(),[c,r]=a.useState(()=>sessionStorage.getItem(j)??""),[o,s]=a.useState(!1),[d,p]=a.useState(null);a.useEffect(()=>{if(i.current)return;i.current=!0;const h=document.createElement("style");h.textContent=L,document.head.appendChild(h)},[]);const u=K(c),t=a.useCallback(async(h,x,m)=>{const y=await u(h,x,m);return y.status===401&&(sessionStorage.removeItem(j),r(""),s(!0)),y},[u]);a.useEffect(()=>{if(!c){p(null);return}fetch(`${C}/health`).then(h=>h.json()).then(h=>p((h==null?void 0:h.status)==="ok")).catch(()=>p(!1))},[c]);const l=h=>{sessionStorage.setItem(j,h),r(h),s(!1)},f=()=>{sessionStorage.removeItem(j),r(""),s(!1)},g=d===!0?"#00FF88":d===!1?"#FF2244":"#FFAA00";return e.jsxs("div",{className:"kjle-root",children:[e.jsx("div",{className:"scanlines"}),!c&&e.jsx(D,{onLogin:l,wrongKey:o}),e.jsxs("div",{className:"topbar",children:[e.jsxs("div",{className:"topbar-inner",children:[e.jsx("div",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[e.jsx("span",{style:{fontSize:14,lineHeight:1},children:"👑"}),e.jsx("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:20,color:"#FFD700",letterSpacing:"0.1em",lineHeight:1},children:"BRAIN COCKPIT"}),e.jsx("span",{style:{width:1,height:12,background:"#002233",margin:"0 3px"}}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"#004455",letterSpacing:"0.08em",lineHeight:1},children:"KJ EMPIRE · AI-GW v1.2"})]})}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(k,{color:g,pulse:!0,size:6}),e.jsxs("span",{style:{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:10,color:g,letterSpacing:"0.14em"},children:["GW ",d===!0?"ONLINE":d===!1?"OFFLINE":"CHECKING"]})]}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:13,color:"rgba(0,229,255,0.7)",letterSpacing:"0.06em"},children:n}),c&&e.jsx("button",{onClick:f,style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",background:"none",border:"1px solid #002233",padding:"2px 7px",cursor:"pointer",letterSpacing:"0.1em"},children:"LOGOUT"})]})]}),e.jsx("div",{className:"gold-rule"})]}),c&&e.jsxs("div",{style:{position:"relative",zIndex:2,flex:1,overflow:"hidden",display:"grid",gridTemplateRows:"1fr 1fr",gap:8,padding:8},children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"35fr 35fr 30fr",gap:8,minHeight:0},children:[e.jsx(B,{call:t}),e.jsx(Y,{call:t}),e.jsx(G,{call:t})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"28fr 44fr 28fr",gap:8,minHeight:0},children:[e.jsx(W,{call:t}),e.jsx(U,{call:t}),e.jsx(J,{})]})]}),e.jsxs("div",{className:"bbar",children:[e.jsx("div",{style:{display:"flex",alignItems:"center",gap:14},children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx(k,{color:"#00FF88",size:4}),e.jsx("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#00FF88",letterSpacing:"0.08em"},children:"kj-ai-gateway.onrender.com"})]})}),e.jsxs("span",{style:{fontFamily:"'Share Tech Mono',monospace",fontSize:8,color:"#003344",letterSpacing:"0.08em"},children:["BRAIN COCKPIT · SC-KJEMCP · ",new Date().toISOString().slice(0,10)]})]})]})}F.createRoot(document.getElementById("root")).render(e.jsx(I.StrictMode,{children:e.jsx(V,{})}));
