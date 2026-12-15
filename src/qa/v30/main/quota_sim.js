// 模擬 iPad（WebKit）的 localStorage 上限：5 MiB，用 sizeInBytes 算（只有 Latin-1 的字串 1 字 1 byte，其他 2 byte）
(()=>{const P=Storage.prototype,ns=P.setItem,nr=P.removeItem,ng=P.getItem,nc=P.clear,QUOTA=5*1024*1024;
 if(window.__qsim)return;window.__qsim={hits:0};
 const sz=s=>{s=String(s);return s.length*(/[^\x00-\xff]/.test(s)?2:1)};
 let M=null;const init=()=>{if(M)return;M=new Map();for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);M.set(k,sz(k)+sz(ng.call(localStorage,k)))}};
 const tot=()=>{let t=0;M.forEach(v=>t+=v);return t};
 P.setItem=function(k,v){if(this!==localStorage)return ns.apply(this,arguments);init();k=String(k);v=String(v);const nb=sz(k)+sz(v);const t=tot()-(M.get(k)||0)+nb;
  if(t>QUOTA){window.__qsim.hits++;throw new DOMException('The quota has been exceeded.','QuotaExceededError')}ns.call(this,k,v);M.set(k,nb)};
 P.removeItem=function(k){if(this===localStorage){init();M.delete(String(k))}return nr.apply(this,arguments)};
 P.clear=function(){if(this===localStorage){M=new Map()}return nc.apply(this,arguments)};
 window.__qsim.used=()=>{init();return tot()};window.__qsim.quota=QUOTA})();
