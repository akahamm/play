/* 무대 · 도움 함수 · 그림 · 소리 · 창 관리 — 목업에서 그대로 옮김 · 차례대로 불러야 함(index.html) */
/* 자가 시험용 — 주소에 ?fast 가 있으면 게임 속 기다림(타자 · 로딩 · 부팅)을 모두 짧게(플레이어 판에는 영향 없음) */
if(/[?&]fast/.test(location.search)){const _t=window.setTimeout,_i=window.setInterval;window.setTimeout=(f,t,...a)=>_t(f,Math.min(+t||0,20),...a);window.setInterval=(f,t,...a)=>_i(f,Math.min(+t||0,10),...a)}
const st=document.getElementById('st');
/* 사용자 이름 — 첫 부팅 XP 설정 화면(oobe.js)에서 정함 */
let USER=(()=>{try{return localStorage.getItem('yeonae_user')||''}catch(_){return ''}})();const userName=()=>USER||'사용자';
let S=1;
function fit(){S=Math.min(innerWidth/1024,innerHeight/768);st.style.transform=`scale(${S})`}
addEventListener('resize',fit);fit();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=st)=>r.querySelector(s),$$=(s,r=st)=>[...r.querySelectorAll(s)];

/* ---------- 그림 ---------- */
const A='자료/아이콘/';
const P={comp:'676(32x32).png',comp16:'676(16x16).png',docs:'308(32x32).png',docs16:'folder.png',trash:'302(16x16).png',trash32:'360(32x32).png',net:'309(32x32).png',ie:'ie.png',ie16:'ie-paper.png',msn:'msn.png',amp:'winamp.png',note:'327(32x32).png',note16:'327(16x16).png',paint:'680(32x32).png',paint16:'680(16x16).png',calc:'74(32x32).png',calc16:'74(16x16).png',help:'747(32x32).png',search:'299(32x32).png',ctrl:'300(32x32).png',printer:'17(32x32).png',run:'743(32x32).png',logoff:'546(32x32).png',power:'310(32x32).png',err:'897(32x32).png',folder:'318(32x32).png',folder16:'folder.png',pics:'289(32x32).png',music:'550(32x32).png',recent:'301(32x32).png',drive:'334(32x32).png',cd:'111(32x32).png',media:'846(32x32).png',mail:'mail.png',sol:'solitaire.png',free:'freecell.png',spider:'spider.png',pin:'pinball.png',hearts:'heart.png',user:'user.png',flag:'windows.png',back:'back.png',fwd:'forward.png',stop:'stop.png',refresh:'refresh.png',home:'home.png',fav:'744(32x32).png',hist:'history.png',go:'forward.png',up:'up.png',sound:'690(16x16).png',usb:'394(16x16).png',warn:'229(16x16).png',earth:'earth.png',defprog:'227(32x32).png'};
const svg=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${s}</svg>`);
const SV={
 nate:svg('<rect x="3" y="3" width="26" height="26" rx="7" fill="#fff" stroke="#3aa64a" stroke-width="2"/><path d="M10 23V9l12 14V9" fill="none" stroke="#3aa64a" stroke-width="3.2" stroke-linejoin="round"/>'),
 zip:svg('<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe9a6"/><stop offset="1" stop-color="#e2b93f"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7b52c9"/><stop offset="1" stop-color="#4d2c99"/></linearGradient></defs><path d="M3 9.5 7 5h18l4 4.5V28H3z" fill="url(#a)" stroke="#8a6a14"/><path d="M3 9.5h26" stroke="#b98d22"/><rect x="13" y="5" width="6" height="23" fill="url(#b)" stroke="#3a1f73" stroke-width=".8"/><g fill="#e9e0ff"><rect x="14.5" y="7" width="3" height="1.6"/><rect x="14.5" y="10" width="3" height="1.6"/><rect x="14.5" y="13" width="3" height="1.6"/><rect x="14.5" y="16" width="3" height="1.6"/></g><rect x="13.6" y="19" width="4.8" height="5.5" rx="1" fill="#f4f4f4" stroke="#555" stroke-width=".8"/><path d="M3.5 27.5h25" stroke="#fff" stroke-opacity=".4"/>'),
 hwp:svg('<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe6f2"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8fe6"/><stop offset="1" stop-color="#1f4fb0"/></linearGradient></defs><path d="M6 2h14l7 7v21H6z" fill="url(#a)" stroke="#6a7a96"/><path d="M20 2v7h7" fill="#c7d3e8" stroke="#6a7a96"/><rect x="8" y="13" width="17" height="13" rx="2" fill="url(#b)" stroke="#173c8a" stroke-width=".8"/><text x="16.5" y="23.6" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#fff" font-family="Gulim,sans-serif">한</text>'),
 gom:svg('<defs><radialGradient id="a" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#c98c4e"/><stop offset="1" stop-color="#6e4220"/></radialGradient></defs><circle cx="7.5" cy="8" r="4.6" fill="url(#a)" stroke="#3e2410"/><circle cx="24.5" cy="8" r="4.6" fill="url(#a)" stroke="#3e2410"/><circle cx="16" cy="17.5" r="12" fill="url(#a)" stroke="#3e2410"/><ellipse cx="16" cy="21.5" rx="6.5" ry="5" fill="#f2d7b0" stroke="#8a5a2b" stroke-width=".7"/><path d="M14 18.5v6.2l5.2-3.1z" fill="#e8472b" stroke="#8c1d0c" stroke-width=".6"/><circle cx="11.3" cy="14" r="1.6" fill="#1b0f05"/><circle cx="20.7" cy="14" r="1.6" fill="#1b0f05"/><ellipse cx="12" cy="10.5" rx="5" ry="2.4" fill="#fff" opacity=".18"/>'),
 type:svg('<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6fa"/><stop offset="1" stop-color="#b9c3d6"/></linearGradient><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfd6e3"/></linearGradient></defs><path d="M2 12h28l-1.5 13h-25z" fill="url(#a)" stroke="#4d5a73"/><g fill="url(#k)" stroke="#6b778f" stroke-width=".5"><rect x="5" y="14" width="3" height="2.6"/><rect x="9" y="14" width="3" height="2.6"/><rect x="13" y="14" width="3" height="2.6"/><rect x="17" y="14" width="3" height="2.6"/><rect x="21" y="14" width="3" height="2.6"/><rect x="25" y="14" width="2.5" height="2.6"/><rect x="5.5" y="17.6" width="3" height="2.6"/><rect x="9.5" y="17.6" width="3" height="2.6"/><rect x="13.5" y="17.6" width="3" height="2.6"/><rect x="17.5" y="17.6" width="3" height="2.6"/><rect x="21.5" y="17.6" width="3" height="2.6"/><rect x="9" y="21.2" width="14" height="2.4"/></g><path d="M8 9c3-5 13-5 16 0" fill="none" stroke="#2f6fd6" stroke-width="1.6"/><circle cx="24" cy="9" r="1.4" fill="#2f6fd6"/>'),
 v3:svg('<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ea6ff"/><stop offset=".55" stop-color="#1c5fd0"/><stop offset="1" stop-color="#0b2f7a"/></linearGradient></defs><path d="M16 2 4 6.8V15c0 7.4 5 12.6 12 15 7-2.4 12-7.6 12-15V6.8z" fill="url(#a)" stroke="#06235e" stroke-width="1.1"/><path d="M16 4 6 8v7c0 2 .4 3.8 1.2 5.4C11 12 20 9 26 9.4V8z" fill="#fff" opacity=".22"/><text x="16" y="20.5" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#fff" font-family="Tahoma,sans-serif" stroke="#0b2f7a" stroke-width=".4">V3</text>'),
 cmd:svg('<defs><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb3ee"/><stop offset="1" stop-color="#2a5bbf"/></linearGradient></defs><rect x="2" y="5" width="28" height="22" rx="1.5" fill="#000" stroke="#3a3a3a"/><rect x="2" y="5" width="28" height="5" rx="1.5" fill="url(#t)"/><text x="4.5" y="20" font-size="7.5" fill="#d8d8d8" font-family="Courier New,monospace" font-weight="bold">C:\\&gt;_</text>'),
 jpg:svg('<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa0f0"/><stop offset="1" stop-color="#c7e2ff"/></linearGradient></defs><path d="M5 2h15l7 7v21H5z" fill="#fff" stroke="#7a8496"/><path d="M20 2v7h7" fill="#dde3ec" stroke="#7a8496"/><rect x="7.5" y="11" width="17" height="14" fill="url(#s)" stroke="#5a6a85" stroke-width=".7"/><circle cx="20.5" cy="14.5" r="2" fill="#ffe25a"/><path d="M7.5 25l5-6 3.5 3.5 3-3 5.5 5.5z" fill="#3f9a3a"/><path d="M7.5 25l5-6 3.5 3.5" fill="none" stroke="#2c7a28" stroke-width=".6"/>'),
 mp3:svg('<path d="M7 3h13l6 6v20H7z" fill="#fff" stroke="#888"/><path d="M14 23V13l8-2v10" fill="none" stroke="#e67a00" stroke-width="2"/><circle cx="12.5" cy="23" r="2.3" fill="#e67a00"/><circle cx="20.5" cy="21" r="2.3" fill="#e67a00"/>'),
 exe:svg('<defs><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d8cf4"/><stop offset="1" stop-color="#0a49c1"/></linearGradient></defs><rect x="3" y="6" width="26" height="20" rx="1.5" fill="#fff" stroke="#4a5568"/><rect x="3" y="6" width="26" height="5.5" rx="1.5" fill="url(#t)"/><rect x="24.5" y="7.2" width="3" height="3" rx=".6" fill="#e2563b" stroke="#fff" stroke-width=".5"/><rect x="5.5" y="14" width="9" height="9" fill="#e8eef9" stroke="#9aa8c2" stroke-width=".6"/><path d="M17 15h9M17 18h9M17 21h6" stroke="#9aa8c2"/>'),
 txt:svg('<path d="M7 3h13l6 6v20H7z" fill="#fff" stroke="#888"/><path d="M10 13h12M10 16h12M10 19h12M10 22h8" stroke="#999"/>'),
 lock:svg('<rect x="6" y="14" width="20" height="15" rx="2" fill="#f4c84a" stroke="#8a6a12"/><path d="M10 14V10a6 6 0 0 1 12 0v4" stroke="#777" stroke-width="3" fill="none"/>'),
 mine:'자료/지뢰/mine-icon.png'
};
const img=(k,c='')=>`<img src="${P[k]?A+P[k]:(SV[k]||'')}" alt="" ${c}>`;
const stat=s=>svg(`<g transform="scale(2)"><circle cx="7" cy="4.5" r="3" fill="${s==='off'?'#9aa':'#2bb34a'}"/><path d="M2 15c0-5 2-7 5-7s5 2 5 7z" fill="${s==='off'?'#9aa':'#2bb34a'}"/>${['away','brb','lunch'].includes(s)?'<circle cx="12" cy="12" r="3.6" fill="#f5a623" stroke="#fff"/><path d="M12 10v2h1.5" stroke="#fff"/>':['busy','phone'].includes(s)?'<circle cx="12" cy="12" r="3.6" fill="#e33" stroke="#fff"/><path d="M10.2 12h3.6" stroke="#fff"/>':''}</g>`);
const face=(c1,c2)=>`<svg viewBox="0 0 60 60" width="100%" height="100%"><rect width="60" height="60" fill="${c2}"/><circle cx="30" cy="24" r="12" fill="#ffd9b8"/><path d="M17 22c0-10 26-12 26 2-2-5-8-7-13-7s-11 1-13 5z" fill="${c1}"/><path d="M10 60c2-14 10-20 20-20s18 6 20 20z" fill="${c1}"/><circle cx="25" cy="25" r="1.5"/><circle cx="35" cy="25" r="1.5"/><path d="M26 31q4 3 8 0" stroke="#c55" fill="none"/></svg>`;
const ME=face('#3b2a1a','#ffd1e6');
const img16=u=>`<img src="${u}" style="width:16px;height:16px;vertical-align:-3px" alt="">`;

/* ---------- 소리 (직접 만든 소리) ---------- */
let AC=null;
const ac=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();return AC}catch(e){return null}};
function tone(fr,t0,d,type='sine',v=.12,dest){const a=AC;if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=fr;g.gain.setValueAtTime(0,a.currentTime+t0);g.gain.linearRampToValueAtTime(v,a.currentTime+t0+.01);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+t0+d);o.connect(g).connect(dest||a.destination);o.start(a.currentTime+t0);o.stop(a.currentTime+t0+d+.05)}
const snd={ding(){tone(880,0,.25);tone(1320,.12,.35)},msg(){tone(660,0,.12);tone(990,.1,.2)},err(){tone(300,0,.25,'triangle',.18);tone(220,.18,.35,'triangle',.18)},click(){tone(1800,0,.03,'square',.03)},boom(){tone(90,0,.6,'sawtooth',.2);tone(60,.05,.7,'square',.15)},
 start(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.16,.9,'sine',.07));tone(392,0,1.6,'triangle',.05)},bye(){[784,659,523,392].forEach((f,i)=>tone(f,i*.18,.8,'sine',.07))}};

/* ---------- 창 관리 ---------- */
let Z=10,seq=0;const W={};
/* 창은 늘 화면(작업 표시줄 위) 안에 — 열 때 · 끌 때 · 크기 바꿀 때 */
const DW=1024,DH=738;
function fitWin(el,l,t){if(!el.offsetParent||!el.offsetWidth)return;let w=el.offsetWidth,h=el.offsetHeight;if(w>DW){el.style.width=DW+'px';w=DW}if(h>DH){el.style.height=DH+'px';h=DH}el.style.left=Math.max(0,Math.min(DW-w,l))+'px';el.style.top=Math.max(0,Math.min(DH-h,t))+'px'}
const tasks=document.getElementById('tasks');
function frame(a){
 if(a.raw)return a.body();
 const ctl=a.nomax?'<button aria-label="Close" data-a="x"></button>':'<button aria-label="Minimize" data-a="min"></button><button aria-label="Maximize" data-a="max"></button><button aria-label="Close" data-a="x"></button>';
 return `<div class="title-bar"><div class="title-bar-text">${img(a.i16||a.icon)}<span>${esc(a.title)}</span></div><div class="title-bar-controls">${ctl}</div></div><div class="window-body">${a.menu?`<div class="mb">${a.menu.map(m=>`<span>${m}</span>`).join('')}</div>`:''}${a.body()}</div>`;
}
function open(id,def){
 const a=def||APPS[id];if(!a)return;
 if(W[id]){const w=W[id];w.el.style.display='';focus(id);return w.el}
 const el=document.createElement('div');el.className=a.raw?'rw':'window';el.style.position='absolute';
 const n=seq++%8;const x=a.x??(130+n*26),y=a.y??(50+n*22);
 el.style.left=x+'px';el.style.top=y+'px';el.style.width=a.w+'px';if(a.h)el.style.height=a.h+'px';
 el.innerHTML=frame(a);
 st.insertBefore(el,document.getElementById('sm'));
 const tk=document.createElement('button');tk.className='tk bare';tk.innerHTML=`${img(a.i16||a.icon)}<span>${esc(a.task||a.title)}</span>`;
 tk.onclick=()=>{const w=W[id];if(w.el.style.display==='none'){w.el.style.display='';focus(id)}else if(w.el.classList.contains('top')){w.el.style.display='none';tk.classList.remove('on')}else focus(id)};
 tasks.appendChild(tk);
 W[id]={el,tk,a,max:null};
 el.addEventListener('pointerdown',()=>focus(id));
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.a;if(k==='x')close(id);else if(k==='min'){el.style.display='none';tk.classList.remove('on')}else if(k==='max'){const w=W[id];if(w.max){Object.assign(el.style,w.max);w.max=null;b.setAttribute('aria-label','Maximize')}else{w.max={left:el.style.left,top:el.style.top,width:el.style.width,height:el.style.height};Object.assign(el.style,{left:'0px',top:'0px',width:'1024px',height:DH+'px'});b.setAttribute('aria-label','Restore')}}});
 const tb=el.querySelector('.title-bar');
 if(tb){tb.addEventListener('pointerdown',e=>{if(e.target.closest('button,[data-a]'))return;const sx=e.clientX,sy=e.clientY,l=el.offsetLeft,t=el.offsetTop;tb.setPointerCapture(e.pointerId);const mv=ev=>{if(W[id]&&W[id].max)return;fitWin(el,l+(ev.clientX-sx)/S,t+(ev.clientY-sy)/S)};const up=()=>{tb.removeEventListener('pointermove',mv);tb.removeEventListener('pointerup',up)};tb.addEventListener('pointermove',mv);tb.addEventListener('pointerup',up)});
  tb.addEventListener('dblclick',e=>{if(!e.target.closest('button')){const m=el.querySelector('[data-a=max]');m&&m.click()}})}
 focus(id);
 a.init&&a.init(el,id);
 fitWin(el,el.offsetLeft,el.offsetTop);requestAnimationFrame(()=>fitWin(el,el.offsetLeft,el.offsetTop));
 return el;
}
function focus(id){Z++;for(const k in W){const w=W[k];const on=k===id;w.el.classList.toggle('top',on);if(!w.a.raw)w.el.classList.toggle('off',!on);w.tk.classList.toggle('on',on&&w.el.style.display!=='none')}if(W[id])W[id].el.style.zIndex=Z;closeSM();hideCtx()}
function close(id){const w=W[id];if(!w)return;w.a.close&&w.a.close(w.el);w.el.remove();w.tk.remove();delete W[id]}
function dialog(host,{title='알림',icon='err',text,input,ok='확인',cancel,onok,w=330,extra=''}){
 const d=document.createElement('div');d.className='dlg';
 d.innerHTML=`<div class="window" style="width:${w}px"><div class="title-bar"><div class="title-bar-text"><span>${title}</span></div><div class="title-bar-controls"><button aria-label="Close" data-c></button></div></div><div class="window-body"><div class="dlgc"><div class="row">${img(icon)}<div>${text}</div></div>${extra}${input?`<input class="in" type="${input.t||'text'}" placeholder="${input.p||''}" value="${input.v||''}">`:''}<div class="btns"><button data-ok>${ok}</button>${cancel?`<button data-c>${cancel}</button>`:''}</div></div></div></div>`;
 (host||st).appendChild(d);if(!host)d.style.zIndex=9400;
 const inp=d.querySelector('input');if(inp){setTimeout(()=>inp.focus(),30);inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)d.querySelector('[data-ok]').click()}}
 d.querySelector('[data-ok]').onclick=()=>{if(onok&&onok(inp&&inp.value,d)===false)return;d.remove()};
 d.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>d.remove());
 return d;
}
const crash=(name)=>{snd.err();dialog(null,{title:name,icon:'err',w:430,text:`<b>${esc(name)}에 문제가 있어 프로그램을 종료해야 합니다. 불편을 드려 죄송합니다.</b><br><br>작업 중이었다면 작업하던 정보를 잃어버렸을 수 있습니다.<br><br>이 문제를 Microsoft에 알려 주십시오.<br>오류 보고서가 작성되었습니다. 오류 보고서를 보내 주시면 이 문제를 해결하는 데 도움이 됩니다.`,ok:'오류 보고 보내기(S)',cancel:'보내지 않음(D)'})};

