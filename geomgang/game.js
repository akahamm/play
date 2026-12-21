// 검 강화 2판 — 놀이 코드. 숫자는 data.js 의 N(03_자료/숫자.json), 검은 SW(03_자료/검.json) — 값을 여기 박지 않음.
// 2판(12-17 대표님 '정보량 · 짜집기 · 이펙트 · 속도 · 타이틀'): 조각은 저절로 방지권 · 파티클 효과 · 빠른 연타.
// 3판(12-17 대표님 '검 · 가치가 중심 · 아이템 되살림 · 난잡'): 검 아래 가치 숫자 하나 · 확률 한 줄 · 방지권 · 축복권 칸 · 상점 단추 · 인물 뺌.
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const KEY='geomgang_v2';
const BR=['불','얼음','번개','어둠'],BRID={불:'f',얼음:'i',번개:'t',어둠:'d'};
const BRCOL={불:['#ff7a1a','#ffd84a'],얼음:['#5cc8ff','#e8fbff'],번개:['#ffe14a','#b98cff'],어둠:['#9b4dff','#ff4a6a']};
const SWB={};SW.forEach(s=>SWB[s.id]=s);
const idOf=(br,s)=>s<10?'c'+String(s).padStart(2,'0'):BRID[br||'불']+s;
const sw=(br,s)=>SWB[idOf(br,s)]||SWB.c00;
const img=id=>`res/검/${id}.webp`;
const cost=s=>Math.round(N.강화비.밑*N.강화비.배**s);
const sell=s=>s?Math.round(N.판매가.밑*N.판매가.배**s):0;
const base=s=>Math.max(N.성공확률.가장_낮음,N.성공확률.처음-N.성공확률.단계마다*s);
const grp=s=>N.무리.find(g=>s>=g.부터&&s<=g.까지)||N.무리[N.무리.length-1];
const need=s=>s<N.방지권.쓰는_수_시작?0:(1+Math.floor((s-N.방지권.쓰는_수_시작)/5))*(grp(s).방지권_배||1);
const fl=(v,d)=>Math.floor(v*10**d)/10**d;
const fmt=n=>{n=Math.floor(n);if(n<1e6)return n.toLocaleString('ko-KR');if(n>=1e12)return fl(n/1e12,n>=1e13?0:1)+'조';if(n>=1e8)return fl(n/1e8,n>=1e9?0:1)+'억';return fl(n/1e4,n>=1e7?0:1)+'만'};
const pick=a=>a[Math.floor(Math.random()*a.length)];

// ── 상태 ──
const fresh=()=>({v:2,m:N.시작_돈,s:0,br:null,best:0,bonus:0,hot:0,guard:0,frag:0,useGuard:true,bless:0,useBless:false,seen:{c00:1},press:0,ended:0,sound:1,t0:Date.now()});
let st;try{st=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){st=null}
if(!st||st.v!==2||typeof st.s!=='number'||st.s<0||st.s>N.끝_단계||typeof st.m!=='number'||!isFinite(st.m))st=null;
st=Object.assign(fresh(),st||{});
const save=()=>{try{st.gen=(st.gen||0)+1;localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
addEventListener('storage',e=>{if(e.key===KEY)location.reload()});

// ── 소리(합성) ──
let ac;const actx=()=>ac=ac||new(window.AudioContext||window.webkitAudioContext)();
const tone=(f,d,type='square',v=.07,slide)=>{if(!st.sound)return;try{const a=actx(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(slide,a.currentTime+d);g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}};
const noise=(d,v=.12)=>{if(!st.sound)return;try{const a=actx(),b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2;const s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(a.destination);s.start()}catch(e){}};
const sfx={
 hit:()=>{tone(180+Math.random()*30,.05,'square',.05);tone(1400,.06,'triangle',.03)},
 ok:n=>{const b=440*2**(Math.min(n,12)/12);tone(b,.08,'triangle',.07);setTimeout(()=>tone(b*1.5,.14,'triangle',.07),60)},
 gold:()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,.25,'triangle',.09),i*70));noise(.4,.05)},
 keep:()=>tone(300,.1,'sine',.06),down:()=>tone(330,.22,'sawtooth',.05,140),
 bad:()=>{noise(.5,.2);tone(140,.4,'sawtooth',.08,50)},
 coin:()=>{tone(988,.06,'square',.05);setTimeout(()=>tone(1480,.12,'square',.05),55)},
 beat:()=>{tone(70,.12,'sine',.2);setTimeout(()=>tone(60,.12,'sine',.16),180)},
 guard:()=>{tone(660,.08,'square',.05);setTimeout(()=>tone(880,.18,'triangle',.06),70)}};
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

// ── 파티클(캔버스 하나) ──
const cv=$('fx'),cx=cv.getContext('2d');let P=[],raf=0;
const fit=()=>{const r=$('app').getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;cx.setTransform(d,0,0,d,0,0)};
addEventListener('resize',fit);
const center=()=>{const a=$('app').getBoundingClientRect(),s=$('sword').getBoundingClientRect();return[s.left-a.left+s.width/2,s.top-a.top+s.height/2,s.width]};
function emit(n,o){const[x,y,w]=o.at||center();for(let i=0;i<n;i++){const a=o.dir!=null?o.dir+(Math.random()-.5)*(o.spread||1):Math.random()*Math.PI*2,sp=(o.speed||6)*(.4+Math.random());P.push({x:x+(Math.random()-.5)*(o.jx??w*.5),y:y+(Math.random()-.5)*(o.jy??w*.3),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-(o.up||0),g:o.g??.25,life:1,dec:o.dec||(.012+Math.random()*.02),r:(o.r||3)*(.5+Math.random()),c:pick(o.col),kind:o.kind||'dot',rot:Math.random()*6,vr:(Math.random()-.5)*.4,tx:o.tx,ty:o.ty})}if(P.length>500)P=P.slice(-500);if(!raf)raf=requestAnimationFrame(tick)}
function tick(){const r=$('app').getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);P=P.filter(p=>p.life>0);for(const p of P){if(p.tx!=null){p.vx+=(p.tx-p.x)*.012;p.vy+=(p.ty-p.y)*.012;p.vx*=.9;p.vy*=.9;if(Math.abs(p.tx-p.x)<12&&Math.abs(p.ty-p.y)<12)p.life=0}else{p.vy+=p.g;p.vx*=.985}p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.life-=p.dec;cx.globalAlpha=Math.max(0,Math.min(1,p.life*1.4));cx.fillStyle=p.c;
 if(p.kind==='spark'){cx.strokeStyle=p.c;cx.lineWidth=p.r*.8;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*2.2,p.y-p.vy*2.2);cx.stroke()}
 else if(p.kind==='star'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.beginPath();for(let i=0;i<4;i++){cx.lineTo(0,-p.r*2.2);cx.rotate(Math.PI/4);cx.lineTo(0,-p.r*.6);cx.rotate(Math.PI/4)}cx.fill();cx.restore()}
 else if(p.kind==='coin'){cx.save();cx.translate(p.x,p.y);cx.scale(Math.max(.15,Math.abs(Math.cos(p.rot))),1);cx.beginPath();cx.arc(0,0,p.r*2,0,7);cx.fill();cx.strokeStyle='#2b1d12';cx.lineWidth=2;cx.stroke();cx.restore()}
 else if(p.kind==='smoke'){cx.beginPath();cx.arc(p.x,p.y,Math.max(.5,p.r*(3-p.life*2)),0,7);cx.fill()}
 else{cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}}
 cx.globalAlpha=1;raf=P.length?requestAnimationFrame(tick):0}
const cls=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};
const flash=gold=>{const f=$('flash');f.className='flash'+(gold?' gold':'');void f.offsetWidth;f.classList.add('on')};
function shatter(){
 const s=$('sword'),a=$('area'),ar=a.getBoundingClientRect(),r=s.getBoundingClientRect();
 const cuts=[[0,0,55,0,40,45,0,35],[55,0,100,0,100,40,40,45],[0,35,40,45,30,100,0,100],[40,45,100,40,100,100,30,100]];
 cuts.forEach(c=>{const e=document.createElement('img');e.src=s.src;e.className='shard';const poly=[];for(let j=0;j<c.length;j+=2)poly.push(c[j]+'% '+c[j+1]+'%');e.style.cssText=`left:${r.left-ar.left}px;top:${r.top-ar.top}px;width:${r.width}px;height:${r.height}px;clip-path:polygon(${poly.join(',')})`;a.appendChild(e);
  const mx=(c[0]+c[2]+c[4]+c[6])/4-50,my=(c[1]+c[3]+c[5]+c[7])/4-50;e.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${mx*4+(Math.random()-.5)*40}px,${my*3+140}px) rotate(${(Math.random()-.5)*140}deg)`,opacity:0}],{duration:850,easing:'cubic-bezier(.25,.6,.4,1)'}).onfinish=()=>e.remove()});
 s.classList.add('gone');setTimeout(()=>s.classList.remove('gone'),700)}

// ── 그리기 ──
let shown=-1;
function draw(){
 const s=st.s,cur=sw(st.br,s),g=grp(s),end=s>=N.끝_단계;
 $('stage').textContent='+'+s;$('name').textContent=cur.이름;
 if($('sword').dataset.id!==cur.id){$('sword').src=img(cur.id);$('sword').dataset.id=cur.id}
 const col=st.br?BRCOL[st.br]:['#fff3c0','#fff'];$('halo').style.setProperty('--hc',col[0]+'aa');
 $('best').textContent='최고 +'+st.best;
 if(!valAnim)$('val').textContent=fmt(sell(s));
 const p=end?0:pNow(s),risk=(1-p)*g.실패.파괴;
 $('pOk').textContent=end?'끝 검!':`성공 ${Math.round(p*100)}%`;
 const safe=guardOn(s)&&st.guard>=need(s),r=$('pRisk');
 const short=risk>0&&!end&&!safe&&grp(s).방지권&&st.useGuard&&st.guard>0;
 r.innerHTML=risk>0&&!end?(safe?'파괴 막음':`파괴 ${Math.max(1,Math.round(risk*100))}%`+(short?` <small>방지권 ${need(s)}장 필요</small>`:'')):'';r.classList.toggle('safe',safe);
 $('bShield').classList.toggle('on',st.useGuard&&st.guard>0&&!short);
 $('shield').textContent=st.guard;$('bless').textContent=st.bless;
$('bShield').classList.toggle('no',!g.방지권&&s>=N.방지권.쓰는_수_시작);
 $('bBless').classList.toggle('on',blessOn());
 $('flame').classList.toggle('on',st.hot>0);
 $('cost').textContent=end?'끝 검':fmt(cost(s));$('bGo').disabled=end;
 $('bSell').disabled=s===0;
 if(shown!==st.m&&!counting){$('money').textContent=fmt(st.m);shown=st.m}
}
const blessOn=()=>st.useBless&&st.bless>0;
const pNow=s=>Math.min(.99,base(s)+st.bonus+(st.hot>0?N.불타는쇠.더함:0)+(blessOn()?N.축복권.더함:0));
let toastT;const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1600)};
const pop=(t,c)=>{const e=$('result');e.textContent=t;e.className='result '+c;void e.offsetWidth;e.classList.add('on')};
let valAnim=false;
const valTo=(from,to)=>{valAnim=true;const t0=performance.now(),D=700,e=$('val');cls($('valBox'),'up');const step=t=>{const k=Math.min(1,(t-t0)/D);e.textContent=fmt(from+(to-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(step);else{valAnim=false;draw()}};requestAnimationFrame(step)};
const countTo=(from,to)=>{const t0=performance.now(),D=420;const step=t=>{const k=Math.min(1,(t-t0)/D);$('money').textContent=fmt(from+(to-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(step);else{counting=false;shown=-1;draw()}};requestAnimationFrame(step);cls($('money').parentElement,'bump')};

// ── 강화 — 결과는 누를 때 바로 정해 저장(나갔다 와도 안 빠짐) · 연출은 뒤에 ──
let busy=false,queued=false;
const sheetOpen=()=>!$('sheet').hidden;
const guardOn=s=>grp(s).방지권&&st.useGuard&&need(s)>0;
const swordAnim=c=>{const e=$('sword');e.classList.remove('hit','charge','rise');void e.offsetWidth;e.classList.add(c)};
function reach(ns){ // 단계에 닿을 때 공통 — 성공과 갈래 고르기가 같은 길
 st.s=ns;st.bonus=0;
 if(N.불타는쇠.들어갈_때.includes(ns))st.hot=N.불타는쇠.횟수;
 const big=ns>st.best;if(big)st.best=ns;
 if(ns>=N.끝_단계){st.hot=0;st.bonus=0;if(!st.ended)st.pendEnd=idOf(st.br,ns)}
 if(ns<10||st.br)st.seen[idOf(st.br,ns)]=1;
 return big}
function fragIn(n){st.frag+=n;let got=0;while(st.frag>=N.조각.방지권_하나에){st.frag-=N.조각.방지권_하나에;st.guard++;got++}return got}
function press(){
 if(sheetOpen()||st.pendEnd)return;
 if(busy){if(st.s<15)queued=true;return}
 const s=st.s;if(s>=N.끝_단계)return;
 if(s>=10&&!st.br)return askBranch(false);
 if(st.m<cost(s)){
  if(s===0){st.m+=N.빈털터리_구제;toast('빈털터리라 1,000 받았어요');sfx.coin();shown=-1;draw();save();return}
  cls($('game'),'shake');toast('돈이 모자라요 — 팔아서 다시');return}
 busy=true;
 const g=grp(s),ok=Math.random()<pNow(s);
 st.m-=cost(s);st.press++;if(st.hot>0)st.hot--;if(blessOn()){st.bless--;if(!st.bless)st.useBless=false}
 let ev;
 if(ok){const ns=s+1;const big=reach(ns);ev={k:'ok',ns,big,from:sell(s),branch:ns===10&&!st.br}}
 else{
  st.bonus=Math.min(N.실패보정.가장_큼,st.bonus+N.실패보정.한번);
  let fr=s>=N.조각.실패_부터_단계?N.조각.실패_한번:0;const f=g.실패,x=Math.random();
  if(x<f.유지)ev={k:'keep'};
  else if(x<f.유지+f.하락){st.s=s-1;if(st.s<10)st.br=null;ev={k:'down'}}
  else{const nd=need(s);
   if(guardOn(s)&&st.guard>=nd){st.guard-=nd;ev={k:'guard',nd}}
   else{if(g.조각)fr+=N.조각.파괴_가장_적음+Math.floor(Math.random()*(N.조각.파괴_가장_많음-N.조각.파괴_가장_적음+1));ev={k:'break',s};st.s=0;st.br=null;st.bonus=0;queued=false}}
  ev.got=fragIn(fr)}
 save();
 if(s>=20){swordAnim('charge');cls($('halo'),'charge');sfx.beat();emit(10,{col:['#ffd84a','#fff'],kind:'spark',speed:2,g:-.05,dec:.03});
  setTimeout(()=>{sfx.hit();emit(12,{col:['#ffb02e','#ffe9a0','#fff'],kind:'spark',speed:7,dec:.04});play(ev,s)},560)}
 else{swordAnim('hit');sfx.hit();emit(8+Math.min(s,10),{col:['#ffb02e','#ffe9a0','#fff'],kind:'spark',speed:5+s*.2,dec:.05,jx:20,jy:20});setTimeout(()=>play(ev,s),140)}
}
function done(){busy=false;draw();if(queued&&!sheetOpen()&&!st.pendEnd&&st.s<15){queued=false;setTimeout(press,40)}else queued=false}
function gotGuard(n){if(!n)return;sfx.guard();cls($('bShield'),'get');toast(`조각이 모여 방지권 +${n}`);const b=$('bShield').getBoundingClientRect(),a=$('app').getBoundingClientRect();emit(10,{at:[b.left-a.left+20,b.top-a.top+10,10],col:['#7cc9f2','#fff'],kind:'star',speed:3,g:.02})}
function play(ev,s){
 if(ev.k==='ok'){if(ev.branch){busy=false;queued=false;draw();return askBranch(true)}return cheer(ev.ns,ev.big,ev.from)}
 if(ev.k==='keep'){pop('유지','keep');sfx.keep();emit(5,{col:['#bbb','#ddd'],kind:'smoke',speed:1,g:-.05,r:5,dec:.03})}
 else if(ev.k==='down'){pop('하락','down');sfx.down();cls($('game'),'shake');emit(8,{col:['#8a7a6a','#bbb'],kind:'smoke',speed:1.5,g:-.04,r:6,dec:.025})}
 else if(ev.k==='guard'){pop('지켰다!','keep');sfx.guard();emit(20,{col:['#7cc9f2','#e8fbff','#fff'],kind:'star',speed:5,g:.05,r:3})}
 else{pop('파괴!','bad');sfx.bad();buzz([70,40,120]);flash();cls($('game'),'shake2');shatter();
  emit(20,{col:['#9a8a7a','#6a5a4a','#cfc4b6'],kind:'dot',speed:8,r:4,g:.35});emit(6,{col:['#5a4a3a88','#9a8a7a88'],kind:'smoke',speed:1.2,g:-.06,r:9,dec:.02});
  setTimeout(()=>{gotGuard(ev.got);done()},650);return}
 gotGuard(ev.got);done()
}
function cheer(ns,big,from){
 draw();swordAnim('rise');cls($('stage'),'up');valTo(from??sell(ns-1),sell(ns));
 if(N.불타는쇠.들어갈_때.includes(ns))toast(`🔥 불타는 쇠 — 다음 ${N.불타는쇠.횟수}번 성공률이 올라요`);
 const col=st.br?BRCOL[st.br]:['#ffe9a0','#fff'];
 if(ns>=20||(big&&ns>=10)){sfx.gold();flash(true);cls($('burst'),'on');cls($('game'),'shake');buzz([30,30,30,30,60]);
  emit(40,{col:[...col,'#fff','#ffd84a'],kind:'star',speed:9,r:3.5,g:.12});emit(18,{col:col,kind:'spark',speed:11,dec:.03})}
 else{sfx.ok(ns);emit(14+ns,{col:[...col,'#fff'],kind:'star',speed:5+ns*.15,r:2.4,g:.1})}
 if(st.pendEnd){busy=false;queued=false;return setTimeout(ending,1000)}
 done()
}

// ── 갈래 고르기 — 성공 뒤든 다시 열었을 때든 같은 길 ──
function askBranch(fromSuccess){
 sfx.gold();flash(true);
 sheet('갈래를 고르세요',`<div class="picks">${BR.map(b=>{const x=sw(b,10);return `<button class="pick" data-b="${b}"><img src="${img(x.id)}" alt=""><span style="color:${BRCOL[b][0]};-webkit-text-stroke:3px #2b1d12;paint-order:stroke fill">${b}</span></button>`}).join('')}</div>`,false);
 $('sBody').querySelectorAll('.pick').forEach(el=>el.onclick=()=>{st.br=el.dataset.b;st.seen[idOf(st.br,st.s)]=1;save();closeSheet(true);busy=true;cheer(st.s,st.s===st.best,sell(st.s-1))});
}

// ── 판매 ──
let counting=false;
function doSell(){if(busy||st.s===0||sheetOpen()||st.pendEnd)return;queued=false;const v=sell(st.s),from=st.m;st.m+=v;st.seen[idOf(st.br,st.s)]=1;sfx.coin();
 const m=$('money').getBoundingClientRect(),a=$('app').getBoundingClientRect();emit(Math.min(30,8+st.s*2),{col:['#ffd84a','#ffc12e'],kind:'coin',speed:6,r:4,g:0,dec:.004,tx:m.left-a.left+20,ty:m.top-a.top+18});
 counting=true;
 st.s=0;st.br=null;st.bonus=0;save();draw();setTimeout(()=>countTo(from,st.m),300)}

// ── 상점 ──
const guardPrice=()=>Math.round(N.상점.방지권_값*N.상점.최고단계마다_배**st.best);
const blessPrice=()=>guardPrice()*N.상점.축복권_배;
function shop(){
 queued=false;const gp=guardPrice(),bp=blessPrice();
 const row=(ic,nm,d,id,pr)=>`<div class="srow"><img src="res/아이콘/${ic}.webp" alt=""><span>${nm}<br><small style="font-size:14px;color:#7a6550">${d}</small></span><button id="${id}" ${st.m<pr?'disabled':''}>${fmt(pr)}</button></div>`;
 sheet('상점',row('방지권','방지권','파괴를 막아요','buyG',gp)+row('축복권','축복권',`한 번 성공률 +${Math.round(N.축복권.더함*100)}%`,'buyB',bp));
 $('buyG').onclick=()=>{if(st.m<gp)return;st.m-=gp;st.guard++;st.useGuard=true;sfx.coin();shown=-1;save();draw();shop()};
 $('buyB').onclick=()=>{if(st.m<bp)return;st.m-=bp;st.bless++;st.useBless=true;sfx.coin();shown=-1;save();draw();shop()};
}

// ── 시트 · 메뉴 · 도감 · 엔딩 ──
function sheet(title,html,closable=true){$('sTitle').textContent=title;$('sBody').innerHTML=html;$('sClose').style.display=closable?'':'none';$('sBody').scrollTop=0;$('sheet').hidden=false;$('sheet').dataset.lock=closable?'':'1'}
function closeSheet(force){if($('sheet').dataset.lock&&!force)return;$('sheet').hidden=true;$('sheet').dataset.lock=''}
$('sClose').onclick=()=>closeSheet();$('sheet').onclick=e=>{if(e.target.id==='sheet')closeSheet()};
function menu(){
 queued=false;
 sheet('메뉴',`<button class="mrow" id="mDex">📖 도감 ${Object.keys(st.seen).length}/${SW.length}</button><button class="mrow" id="mSnd">${st.sound?'🔊 소리 켬':'🔇 소리 끔'}</button><button class="mrow" id="mTitle">🏠 처음 화면</button><button class="mrow warn" id="mReset">처음부터 다시</button><p style="font-size:14px;color:#7a6550;margin:4px 2px">방지권은 파괴를 막고 축복권은 성공률을 올려요 · 실패하면 조각이 생기고 ${N.조각.방지권_하나에}개면 방지권 1장 · 누른 수 ${st.press.toLocaleString('ko-KR')}</p>`);
 $('mDex').onclick=dex;$('mSnd').onclick=()=>{st.sound^=1;save();menu()};
 $('mTitle').onclick=()=>{closeSheet();toTitle()};
 $('mReset').onclick=()=>{$('mReset').textContent='정말요? 한 번 더 누르면 모두 지움';$('mReset').onclick=()=>{st=fresh();save();closeSheet();shown=-1;draw();toTitle()}};
}
function dex(){
 const grid=list=>`<div class="dexg">${list.map(x=>`<div class="${st.seen[x.id]?'':'no'}"><img src="${img(x.id)}" alt="" loading="lazy">+${x.단계}</div>`).join('')}</div>`;
 sheet(`도감 ${Object.keys(st.seen).length}/${SW.length}`,`<div class="dexh">공통</div>`+grid(SW.filter(x=>x.갈래==='공통'))+BR.map(b=>`<div class="dexh" style="color:${BRCOL[b][0]}">${b}</div>`+grid(SW.filter(x=>x.갈래===b))).join(''));
}
function ending(){
 const x=SWB[st.pendEnd]||sw(st.br,st.s),min=Math.round((Date.now()-st.t0)/60000),bc=BRCOL[x.갈래]||BRCOL.불;
 flash(true);sfx.gold();emit(70,{col:[...bc,'#fff','#ffd84a'],kind:'star',speed:12,r:4,g:.1,dec:.008});
 sheet('전설 완성!',`<div class="end"><div class="eb"><img src="${img(x.id)}" alt=""></div><p><b>${x.이름}</b>!<br>누른 수 ${st.press.toLocaleString('ko-KR')}번 · ${min>=60?Math.floor(min/60)+'시간 ':''}${min%60}분</p><p style="font-size:15px;color:#7a6550">다른 갈래의 끝 검도 벼려 보세요</p><button class="big" id="eGo" style="animation:none;padding:8px 40px;font-size:26px">이어 하기</button></div>`,false);
 $('eGo').onclick=()=>{st.ended=1;st.pendEnd=null;save();closeSheet(true);draw()};
}

// ── 화면 오가기 ──
let tfx=0;
function titleFx(){clearInterval(tfx);tfx=setInterval(()=>{if(!$('title').classList.contains('on'))return clearInterval(tfx);const r=$('app').getBoundingClientRect();emit(2,{at:[r.width/2,r.height*.62,r.width*.5],col:['#ffb02e','#ffd84a','#fff3c0'],kind:'dot',speed:1.6,g:-.03,dir:-Math.PI/2,spread:1.2,r:2.5,dec:.008,jx:r.width*.6,jy:40})},120)}
function toTitle(){queued=false;$('game').classList.remove('on');$('title').classList.add('on');$('tStart').textContent=st.press>0?'이어 하기':'시작';const n=$('tNew');n.hidden=!(st.press>0);n.textContent='처음부터 새로';n.onclick=newClick;titleFx()}
function newClick(){$('tNew').textContent='정말요? 한 번 더 누르면 처음부터';$('tNew').onclick=()=>{st=fresh();save();toGame()}}
function toGame(){$('title').classList.remove('on');$('game').classList.add('on');fit();shown=-1;draw();if(st.pendEnd)setTimeout(ending,300);else if(st.s>=10&&!st.br)askBranch(false);else if(st.press===0)setTimeout(()=>toast('강화를 눌러 검을 벼리세요'),300)}
$('tStart').onclick=()=>{toGame();setTimeout(sfx.coin,30)};

// ── 단추 · 키 ──
$('bGo').onclick=press;$('bSell').onclick=doSell;$('bMenu').onclick=()=>{if(!busy)menu()};
$('bShield').onclick=()=>{if(busy)return;if(!st.guard)return shop();st.useGuard=!st.useGuard;toast(st.useGuard?'방지권 켬 — 파괴를 막아요':'방지권 끔');draw();save()};
$('bBless').onclick=()=>{if(busy)return;if(!st.bless)return shop();st.useBless=!st.useBless;toast(st.useBless?`축복권 켬 — 성공률 +${Math.round(N.축복권.더함*100)}%`:'축복권 끔');draw();save()};
$('bShop').onclick=()=>{if(!busy&&!st.pendEnd)shop()};
document.addEventListener('keydown',e=>{if(e.repeat||sheetOpen()||!$('game').classList.contains('on'))return;const f=document.activeElement;if(f&&f.tagName==='BUTTON'&&(e.code==='Enter'||e.code==='Space'))return;if(e.code==='Space'||e.code==='Enter'){e.preventDefault();press()}else if(e.code==='KeyS')doSell()});
document.addEventListener('visibilitychange',save);
// 미리 불러오기 — 다음 두 단계(갈래 앞이면 넷 다)
const pre=new Set();setInterval(()=>{const s=st.s;[s+1,s+2].forEach(k=>{if(k>N.끝_단계)return;(k>=10&&!st.br?BR:[st.br]).forEach(b=>{const id=idOf(b,k);if(!pre.has(id)){pre.add(id);const im=new Image();im.src=img(id);im.decode&&im.decode().catch(()=>{})}})})},1200);
fit();toTitle();
})();
