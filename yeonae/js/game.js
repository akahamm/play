/* 연애추리 첫 사건 문 1 — 하루(행동만큼 시계가 감 · 다 쓰면 컴퓨터 끄기) · 한메일 · MSN(도현이 먼저 말을 검) · 학교 포털 수강 정정 · 수업 카페 · 그녀 홈피 · 메모장 단서 · 다음 날 반응
   자료: DATA.사건1(03_자료/사건1.json) · 저장: 브라우저 yeonae_save · 맨 마지막에 부름 */
const G=DATA.사건1;
const SKEY='yeonae_save';
const fresh=()=>({day:0,acts:0,enrolled:null,notes:[],read:{},seen:{},mine:{},replies:{},last:null,tries:0,door:0,ended:false});
/* 저장에 판 번호 — 판이 바뀌면(설계 · 자료가 달라짐) 옛 저장으로 이어 가다 막히지 않게 처음부터 · 이름은 남김 */
let ST=(()=>{try{const o=JSON.parse(localStorage.getItem(SKEY)||'null');if(!o)return Object.assign(fresh(),{v:G.판});if(o.v!==G.판)return Object.assign(fresh(),{v:G.판,newVer:1});return Object.assign(fresh(),o)}catch(_){return Object.assign(fresh(),{v:G.판})}})();
const save=()=>{try{localStorage.setItem(SKEY,JSON.stringify(ST))}catch(_){}};
const D0=new Date(G.시작[0],G.시작[1],G.시작[2]);
const dayDate=d=>new Date(D0.getTime()+d*864e5);
const WD='일월화수목금토';
const dstr=d=>{const t=dayDate(d);return `${t.getMonth()+1}월 ${t.getDate()}일(${WD[t.getDay()]})`};
function gameNow(){const t=dayDate(ST.day);t.setHours(G.켜는시||21,0,0,0);return t.getTime()+ST.acts*G.행동분*60000}
const MAX=G.하루행동;
const left=()=>MAX-ST.acts;

/* 글 속 [[단서|보이는 글]] → 메모장에 적을 수 있는 글 */
const mk=t=>esc(t).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,(m,k,v)=>`<span class="nt" data-c="${k}">${v}</span>`).replace(/\n/g,'<br>');
const plain=t=>String(t).replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g,'$1');

/* 행동 하나 — 시계가 10분 감 · 다 쓰면(새벽 2시) 졸음으로 스스로 끔(대표님 12-22 '졸음으로 가자') */
function spend(what){if(ST.ended)return false;if(left()<=0){late();return false}ST.acts++;save();tick();if(left()===(G.졸음예고||3))setTimeout(()=>{drowsy(1);balloon('새벽 1시 반','눈이 슬슬 감긴다… 조금만 더 하고 자야겠다.')},600);if(left()<=0)setTimeout(late,900);return true}
function late(){drowsy(2);think('하암… 눈이 안 떠진다. 내일 1교시인데… 이제 진짜 자야겠다.');setTimeout(()=>{if(!scrn.className)document.getElementById('pw').click()},3200)}
/* 켤 때 시계 위 날짜 말풍선(XP 시계에 마우스를 올리면 나오던 꼴 · 대표님 12-22 '오늘이 몇일인지') */
function dateTip(){let c=document.getElementById('ctip');if(!c){c=document.createElement('div');c.id='ctip';st.appendChild(c)}const d=new Date(gameNow());const ts=document.querySelector('.toast.on');c.style.bottom=ts?(34+ts.offsetHeight+6)+'px':'';c.textContent=`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`;c.classList.add('on');const t0=Date.now(),iv=setInterval(()=>{if(document.querySelector('.toast.on')||Date.now()-t0>4500){c.classList.remove('on');clearInterval(iv)}},200)} /* 메신저 알림이 뜨면 비킴 */
/* 졸음 — 화면이 흐려지고 눈꺼풀이 내려옴(1 예고 · 2 잘 때) · 컴퓨터를 끄면 걷힘 */
function drowsy(n){st.classList.remove('drowsy1','drowsy2');if(n)st.classList.add('drowsy'+n)}
function think(t){let v=document.getElementById('voice');if(!v){v=document.createElement('div');v.id='voice';st.appendChild(v)}v.innerHTML=`<span>(혼잣말)</span> ${esc(t)}`;v.classList.add('on');setTimeout(()=>v.classList.remove('on'),4000)}
function balloon(t,b){bal.innerHTML=`<b>${img('warn')}${esc(t)}</b>${esc(b)}`;bal.classList.add('on');snd.balloon&&snd.balloon();setTimeout(()=>bal.classList.remove('on'),6000)}
/* 방 밖에서 들리는 목소리(컴퓨터 밖) — 화면 위에 잠깐 */
function voice(who,t){let v=document.getElementById('voice');if(!v){v=document.createElement('div');v.id='voice';st.appendChild(v)}v.innerHTML=`<span>(방 밖에서)</span> ${esc(who)}: “${esc(t)}”`;v.classList.add('on');try{snd.beep()}catch(_){}setTimeout(()=>v.classList.remove('on'),3500)}
function toastMsg(who,t){toast.innerHTML=`<div class="th">${img('msn')}<span style="flex:1">MSN Messenger</span><span>×</span></div><div class="tc">${img('msn')}<div><b>${esc(who)}</b> 님의 말:<br>${esc(t)}</div></div>`;toast.classList.add('on');snd.msg();setTimeout(()=>toast.classList.remove('on'),6500)}

/* 하루 끝 — 컴퓨터를 끄면 다음 날 */
function onPowerOff(k){if(k!=='o'&&k!=='r')return;if(ST.ended)return;const card=nightCard();
 drowsy(0);ST.day++;ST.acts=0;settle();save();window.NIGHT=k==='o'?card:''}
function hintKey(){if(ST.door>=1)return'끝';if(!ST.goal)return'없음';if(ST.enrolled!=='f1')return ST.day>=G.학교.정정마감?'정정끝':'정정';if(ST.last&&ST.last.day===ST.day)return'기다림';if(ST.tries>=1)return ST.notes.some(n=>n.k==='무임승차')?'다시':'다시홈피';if(!ST.notes.some(n=>n.k==='무임승차'))return'홈피';return'카페'}
function nightCard(){const n=ST.notes.filter(x=>x.k).length;return `<div class="night"><div class="nd">${dstr(ST.day)} 밤</div><div class="nl">오늘 알아낸 것 ${n?`— 단서 ${n}개`:'— 아직 없음'}</div><div class="nh">${esc(G.도움[hintKey()])}</div>${ST.goal?`<div class="nl">3월 31일까지 D-${Math.max(0,29-ST.day)}</div>`:''}<div class="nk">누르면 다음 날 밤, 다시 컴퓨터를 켭니다</div></div>`}
/* 밤사이 일어난 일 — 댓글 답 · 문 1 판정 */
function settle(){
 if(ST.last&&ST.last.day===ST.day-1){const c=G.카페.댓글.find(x=>x.k===ST.last.k);ST.replies[ST.last.pid]=c.r;ST.last=null;
  if(c.r==='good'){ST.door=1;ST.newDoor=true}else{ST.tries++;if(ST.tries>=2||ST.day>4)ST.failed=true}}
 if(!ST.door&&!ST.failed&&(ST.day>=6||(ST.enrolled!=='f1'&&ST.day>G.학교.정정마감)))ST.failed=true}

/* 날이 밝으면(로그온 뒤) — 새로 생긴 것 알리기 */
{const _s=snd.start;snd.start=function(){_s.call(snd);setTimeout(dayStart,3600)}}
function dayStart(){tick();setTimeout(dateTip,300);if(left()<=(G.졸음예고||3))drowsy(1);
 const newMail=G.메일.filter(m=>m.day<=ST.day&&ok(m)&&!ST.read[m.id]).length;
 const newMsg=G.쪽지.filter(o=>o.day<=ST.day&&!ST.read[o.id]&&!(ST.talked||{})[o.talk]);
 newMsg.forEach((o,k)=>setTimeout(()=>buddyArrive(o),5200+k*3500));
 if(newMail)setTimeout(()=>balloon('새 편지',`한메일에 읽지 않은 편지가 ${newMail}통 있습니다.`),newMsg.length?14500:600);
 if(ST.newDoor){ST.newDoor=false;save();setTimeout(door1Open,2500)}
 else if(ST.failed&&!ST.ended){setTimeout(failEnd,2500)}
 if(ST.ended){setTimeout(()=>balloon('첫 시제품은 여기까지',ST.door?'문 1까지 열었습니다. 다시 하려면 시작 › 모든 프로그램 › 게임 › 연애추리 처음부터':'다시 하려면 시작 › 모든 프로그램 › 게임 › 연애추리 처음부터'),1500);return}
 const nv=ST.newVer;if(nv){delete ST.newVer;save();setTimeout(()=>balloon('새 판','게임이 새 판으로 바뀌어 3월 2일부터 다시 시작합니다.'),600)}
 if(ST.day===0&&!ST.seen.tour){setTimeout(tourBalloon,nv?7000:1200)}}
const ok=m=>!m.need||(m.need==='enrolled'&&ST.enrolled==='f1');
/* MSN 대화 — 직접 치지 않고 고르는 말(대표님 12-21) · 고르면 입력칸에 한 자씩 쳐지고 보내짐 · 상대는 '입력하고 있습니다' 뒤 답 */
const TALK={};
function chatUI(id){const w=W[id];if(!w)return null;const el=w.el;let box=el.querySelector('.copts');if(!box){const cin=el.querySelector('.cin');const ta=cin.querySelector('textarea');ta.readOnly=true;cin.querySelector('.snd').disabled=true;box=document.createElement('div');box.className='copts';cin.parentNode.insertBefore(box,cin)}return{el,box,log:el.querySelector('.log'),ta:el.querySelector('.ta'),stt:el.querySelector('.stt')}}
function chatLine(u,who,html,me){const p=document.createElement('p');if(me)p.className='me';const h=document.createElement('b');h.textContent=`${who} 님의 말:`;const sp=document.createElement('span');sp.className='nt';sp.innerHTML=html;p.append(h,sp);u.log.appendChild(p);u.log.scrollTop=1e5}
function say(u,b,lines,i,done,instant){if(i>=lines.length)return done&&done();if(instant){chatLine(u,b.n,mk(lines[i]));return say(u,b,lines,i+1,done,true)}
 u.stt.textContent=`${b.n.split(' ')[0]} 님이 메시지를 입력하고 있습니다.`;setTimeout(()=>{chatLine(u,b.n,mk(lines[i]));snd.msg();u.stt.textContent='마지막 메시지를 받은 시간: 방금';setTimeout(()=>say(u,b,lines,i+1,done),600)},900+Math.min(1800,plain(lines[i]).length*40))}
function typeOut(u,t,done){let i=0;u.ta.value='';const iv=setInterval(()=>{u.ta.value=t.slice(0,++i);if(i>=t.length){clearInterval(iv);setTimeout(()=>{u.ta.value='';done()},300)}},55)}
function showOpts(u,opts,onpick){u.box.innerHTML=opts.map((o,k)=>`<div class="co" data-k="${k}">▸ ${esc(o[0])}</div>`).join('');u.box.onclick=e=>{const d=e.target.closest('.co');if(!d)return;const o=opts[+d.dataset.k];u.box.innerHTML='';u.box.onclick=null;typeOut(u,o[0],()=>{chatLine(u,userName(),esc(o[0]),true);onpick(o)})}}
const endBox=u=>{u.box.innerHTML='<div class="co-end">(대화가 끝났다)</div>'};
function runTalk(id,tid,node,instant){const T=G.대화[tid],n=T.nodes[node],b=BUD.find(x=>x.id===T.who),u=chatUI(id);if(!u||!b)return;TALK[id]={tid,node};
 say(u,b,n.say,0,()=>{if(n.goal&&!ST.goal){ST.goal=1;save();refreshMemo();setTimeout(()=>balloon('목표가 생겼다',G.목표),700)}
  if(n.end){ST.talked=ST.talked||{};ST.talked[tid]=1;save();endBox(u);if(tid==='door1_jieun')setTimeout(door1Done,1800);return}
  if(n.file){if((ST.files||{})[n.file]){runTalk(id,tid,n.after,instant);return}fileOffer(u,b,n.file,()=>runTalk(id,tid,n.after));return}
  showOpts(u,n.opts,o=>runTalk(id,tid,o[1]))},instant)}
/* 말 걸 거리가 없는 날 — 짧은 잡담 하나 */
function chatIdle(id,b){const u=chatUI(id);if(!u)return;TALK[id]={idle:1};const pool=G.잡담[b.id]||[];if(!pool.length){endBox(u);return}showOpts(u,pool,o=>say(u,b,[o[1]],0,()=>endBox(u)))}
/* 그 친구와 아직 끝내지 않은 대화 — 놓쳤거나 중간에 창을 닫았어도 다시 열면 처음부터 */
function talkFor(who){const T=G.대화,done=ST.talked||{};if(who==='dohyun'&&!done.d0_dohyun)return'd0_dohyun';if(who==='jieun'&&ST.door>=1&&!done.door1_jieun)return'door1_jieun';return null}
{const _oc=openChat;openChat=function(i){const b=BUD[i];if(b)b.quiet=true;_oc(i);const id='chat'+i;if(!W[id]||TALK[id])return;const tid=talkFor(b.id);const u=chatUI(id);if(tid){u.log.innerHTML='';u.box.innerHTML='';runTalk(id,tid,G.대화[tid].start)}else chatIdle(id,b)}}
{const _cl=close;close=function(id){delete TALK[id];_cl(id)}}
/* 친구가 먼저 말을 검(MSN 6.x) — 대화창이 최소화된 채 생기고 작업 표시줄 버튼이 주황색으로 깜빡이며 남음 · 열어 볼 때 행동 하나 */
function buddyArrive(o){const i=BUD.findIndex(b=>b.id===o.from);if(i<0)return;const b=BUD[i];const id='chat'+i;
 if(W[id]&&TALK[id]&&!TALK[id].idle){ST.read[o.id]=1;save();return}
 if(!W[id])openChat(i);const w=W[id];const u=chatUI(id);u.log.innerHTML='';u.box.innerHTML='';
 runTalk(id,o.talk,G.대화[o.talk].start,true);
 w.el.style.display='none';w.el.classList.remove('top');w.tk.classList.remove('on');w.tk.classList.remove('flash');void w.tk.offsetWidth;w.tk.classList.add('flash');w.pending=o.id;
 toast.innerHTML=`<div class="th">${img('msn')}<span style="flex:1">MSN Messenger</span><span>×</span></div><div class="tc">${img('msn')}<div><b>${esc(b.n.split(' ')[0])}</b> 님의 말:<br>${esc(plain(G.대화[o.talk].nodes[G.대화[o.talk].start].say[0]))}<br><u data-bm="${id}" style="color:#00c;cursor:pointer">대화하기</u></div></div>`;toast.classList.add('on');snd.msg();setTimeout(()=>toast.classList.remove('on'),7000)}
toast.addEventListener('click',e=>{const u=e.target.closest('[data-bm]');if(u){e.stopPropagation();toast.classList.remove('on');if(W[u.dataset.bm])unminimize(u.dataset.bm);return}
 if(e.target.tagName==='A'){const id=Object.keys(W).find(k=>W[k].pending);if(id){e.stopPropagation();toast.classList.remove('on');unminimize(id)}}},true);
{const _f=focus;focus=function(id){const w=W[id];if(w&&w.pending&&w.el.style.display!=='none'){if(!spend()){w.el.style.display='none';w.tk.classList.remove('on');return}ST.read[w.pending]=1;save();w.pending=null;w.tk.classList.remove('flash')}_f(id)}}

/* 메신저 친구 · 홈피 · 오프라인 목록을 사건 자료로 */
BUD.length=0;G.친구.forEach(b=>BUD.push({...b,m:''}));OFF.length=0;G.오프라인.forEach(n=>OFF.push(n));
const JIEUN={n:'지은 ♪ 영화의 이해 조 구함 완료!',m:'',s:'on',c:'#5a3a1a',b:'#ffe3ef',id:'jieun',quiet:true};
if(ST.door>=1)BUD.splice(1,0,JIEUN);
{const h=G.홈피.jieun0215;HOMPY.jieun0215={n:h.n,title:h.title,mood:h.mood,today:h.today,total:h.total,pf:mk(h.pf).replace(/&lt;br&gt;/g,'<br>'),pic:face('#5a3a1a','#ffe3ef'),
 prof:['학교: 한울대 신문방송학과 2학년','좋아하는 것: 영화, 홍대, 사진 찍기','싫어하는 것: 약속 안 지키는 사람'],
 diary:h.다이어리.map(x=>[x.d,mk(x.t)]),photos:h.사진첩.map(esc),gb:h.방명록.map(([a,b])=>[a,b,'2004.03.01']),ilc:h.일촌평.map(([a,b])=>[mk(a),b]),bgms:['델리스파이스 - 고백','롤러코스터 - 습관','이적 - 하늘을 달리다']};
 HOMPY.jieun0215.diary=HOMPY.jieun0215.diary.map(([d,t])=>[d,t])}
/* 홈피 탭을 그날 처음 볼 때 행동 하나 */
function onHompyTab(k,i){if(k!=='jieun0215'&&k!=='dohyun')return true;const key=`hp_${k}_${i}_${ST.day}`;if(ST.seen[key])return true;if(!spend())return false;ST.seen[key]=1;save();return true}

/* 한메일 */
PAGES['www.hanmail.net']=()=>{const L=G.메일.filter(m=>m.day<=ST.day&&ok(m)).slice().reverse();return{t:'Daum 한메일 - 받은편지함',h:`<div class="w hm"><div class="hm-top"><span class="dm-logo"><i style="color:#2a5fc7">D</i><i style="color:#e8341a">a</i><i style="color:#f6b600">u</i><i style="color:#2a5fc7">m</i></span> <b>한메일</b> <span style="color:#666">· ${esc(userName())}님</span></div><div class="hm-in"><div class="hm-l"><b>받은편지함 (${L.filter(m=>!ST.read[m.id]).length})</b><div>보낸편지함</div><div>스팸편지함</div><div>휴지통</div></div><table class="hm-t"><tr><th>보낸 사람</th><th>제목</th><th>날짜</th></tr>${L.map(m=>`<tr class="${ST.read[m.id]?'':'ur'}"><td>${esc(m.from)}</td><td><a data-go="mail.hanmail.net/${m.id}">${esc(m.t)}</a></td><td>${dayDate(m.day).getMonth()+1}/${dayDate(m.day).getDate()}</td></tr>`).join('')||'<tr><td colspan=3>편지가 없습니다.</td></tr>'}</table></div></div>`}};
PAGES['mail.hanmail.net']=(q,id)=>{const m=G.메일.find(x=>x.id===id&&x.day<=ST.day&&ok(x));if(!m)return PAGES['www.hanmail.net']();if(!ST.read[m.id]){if(!spend())return{t:'Daum 한메일',h:'<div class="w" style="padding:30px;color:#888">너무 늦었다. 내일 읽자.</div>'};ST.read[m.id]=1;save()}
 return{t:`${m.t} - Daum 한메일`,h:`<div class="w hm"><div class="hm-top"><a data-go="www.hanmail.net">◀ 받은편지함</a></div><div class="hm-v"><h3>${esc(m.t)}</h3><div class="hm-f">보낸 사람: ${esc(m.from)} · ${dstr(m.day)}</div><div class="hm-b nt">${mk(m.b)}</div></div></div>`}};

/* 학교 포털 — 수강 정정 */
PAGES[G.학교.포털]=(q,path)=>{const cl=ST.day>G.학교.정정마감;const mine=G.수강.find(c=>c.id===ST.enrolled);
 return{t:`${G.학교.이름} 학사 포털 - 수강 정정`,h:`<div class="w pt2"><div class="pt2-h"><b>${G.학교.이름}</b> 학사 포털 <span>컴퓨터공학과 2학년 ${esc(userName())} 님 · 로그아웃</span></div><div class="pt2-m">학사 › <b>수강 정정</b> · 기간: 3월 2일(화) ~ 3월 6일(토) ${cl?'<b style="color:#c00">(마감)</b>':''}</div>
  <table class="pt2-t"><tr><th>교과목</th><th>분반</th><th>시간</th><th>담당</th><th>강의실</th><th></th></tr>${G.수강.map(c=>`<tr><td>${esc(c.n)}</td><td>${c.p}</td><td>${esc(c.w)}</td><td>${esc(c.prof)}</td><td>${esc(c.room)}</td><td>${ST.enrolled===c.id?'<b>신청됨</b>':cl?'-':`<button data-enroll="${c.id}">신청</button>`}</td></tr>`).join('')}</table>
  <p style="color:#666">※ 교양은 한 과목만 더 신청할 수 있습니다. ${mine?`지금 신청: <b>${esc(mine.n)} ${mine.p}분반 (${esc(mine.w)})</b> — 다른 과목을 신청하면 바뀝니다.`:''}</p></div>`}};
st.addEventListener('click',e=>{const b=e.target.closest('[data-enroll]');if(!b)return;if(ST.day>G.학교.정정마감)return;if(!spend())return;const c=G.수강.find(x=>x.id===b.dataset.enroll);ST.enrolled=c.id;save();busy(900);
 setTimeout(()=>{dialog(null,{title:'수강 정정',icon:'defprog',text:`<b>${esc(c.n)} ${c.p}분반</b>(${esc(c.w)})을 신청했습니다.`});const w=b.closest('.pt2');if(w)w.querySelectorAll('[data-enroll]').forEach(x=>{x.closest('td').innerHTML=x===b?'<b>신청됨</b>':`<button data-enroll="${x.dataset.enroll}">신청</button>`})},900)});

/* 수업 카페 */
function cafePage(path){const C=G.카페;if(path!=='film0401')return{t:'Daum 카페',h:'<div class="w" style="padding:30px">카페를 찾을 수 없습니다.</div>'};
 const head=`<div style="background:#eaf3e2;border:1px solid #a9c99a;padding:10px"><b style="font-size:18px;color:#3a7a2a">${esc(C.이름)}</b><div style="color:#666">회원 38명 · 매니저: 조교</div></div>`;
 if(ST.enrolled!=='f1')return{t:`${C.이름} - Daum 카페`,h:`<div class="w">${head}<p style="padding:20px">이 카페는 <b>영화의 이해 01분반 수강생</b>만 가입할 수 있습니다.<br><span style="color:#888">(학교 포털에서 수강 신청한 학번으로 확인)</span></p></div>`};
 const posts=C.글.filter(p=>p.day<=ST.day&&(!p.need||(p.need==='retry'&&ST.tries>=1&&!ST.door)));
 return{t:`${C.이름} - Daum 카페`,h:`<div class="w">${head}<div class="res"><h3>조원 모집</h3>${posts.length?posts.slice().reverse().map(p=>`<p><a data-go="cafe.daum.net/film0401/${p.id}">${esc(p.t)}</a> <span style="color:#999">${esc(p.by)} · ${dayDate(p.day).getMonth()+1}/${dayDate(p.day).getDate()}</span></p>`).join(''):'<p style="color:#888">아직 글이 없습니다.</p>'}</div></div>`}}
const _cafe=cafePage;cafePage=function(path){const [cid,pid]=String(path).split('/');if(!pid)return _cafe(cid);return postPage(pid)};
function postPage(pid){const C=G.카페,p=C.글.find(x=>x.id===pid);if(!p||ST.enrolled!=='f1')return _cafe('film0401');
 const key='post_'+pid+'_'+ST.day;if(!ST.seen[key]){if(!spend())return{t:'Daum 카페',h:'<div class="w" style="padding:30px;color:#888">너무 늦었다. 내일 보자.</div>'};ST.seen[key]=1;save()}
 const mk2=ST.mine[pid];const mineHere=!!mk2;const rep=ST.replies[pid]?C.답[ST.replies[pid]]:null;
 const res=p.re.map(([a,b])=>`<div class="cf-r"><b>${esc(a)}</b> ${esc(b)}</div>`).join('')+(mineHere?`<div class="cf-r me"><b>${esc(userName())}(컴공03)</b> ${esc(C.댓글.find(x=>x.k===mk2).t)}</div>`:'')+(rep?`<div class="cf-r nt"><b>${esc(p.by)}</b> ${esc(rep)}</div>`:'');
 const can=!ST.door&&!ST.failed&&!mineHere&&!(ST.last&&ST.last.day===ST.day);
 const opts=C.댓글.filter(o=>!o.need||ST.notes.some(n=>n.k===o.need));
 return{t:`${p.t} - ${C.이름}`,h:`<div class="w"><div style="color:#3a7a2a;font-weight:bold;margin-bottom:6px"><a data-go="cafe.daum.net/film0401">${esc(C.이름)}</a> › 조원 모집</div><div class="cf"><h3>${esc(p.t)}</h3><div style="color:#888">${esc(p.by)} · ${dstr(p.day)}</div><div class="cf-b nt">${mk(p.b)}</div><div class="cf-rs"><b>댓글 ${p.re.length+(mineHere?1:0)+(rep?1:0)}</b>${res}</div>
  ${can?`<div class="cf-w"><b>댓글 쓰기</b> <span style="color:#888">— 무슨 말을 할까? (메모장에 적어 둔 것이 많을수록 떠오르는 말이 많다)</span>${opts.map((o,k)=>`<div><input type="radio" name="cmt" id="cmt_${pid}_${k}" value="${o.k}"><label for="cmt_${pid}_${k}">${esc(o.t)}</label></div>`).join('')}<button data-cmt="${pid}">등록</button></div>`:''}</div></div>`}}
st.addEventListener('click',e=>{const b=e.target.closest('[data-cmt]');if(!b)return;const r=b.closest('.cf-w').querySelector('input[name=cmt]:checked');if(!r){snd.beep();return}if(!spend())return;
 ST.mine[b.dataset.cmt]=r.value;ST.last={k:r.value,pid:b.dataset.cmt,day:ST.day};save();busy(800);
 setTimeout(()=>{const box=b.closest('.cf-w');const d=document.createElement('div');d.className='cf-r me';d.innerHTML=`<b>${esc(userName())}(컴공03)</b> ${esc(G.카페.댓글.find(x=>x.k===r.value).t)}`;box.before(d);box.remove();balloon('댓글을 달았다','답은 내일 확인할 수 있을 것 같다.')},800)});

/* 메모장 — 단서 모으기(오른쪽 클릭 '메모장에 적기') */
DESK.push(['txt','알아낸 것.txt','memo']);pos[DESK.length-1]=freeCell(live().filter(j=>j!==DESK.length-1).map(j=>pos[j]),1,0);
APPS.memo={title:'알아낸 것.txt - 메모장',task:'알아낸 것.txt - 메모장',icon:'note',i16:'note16',w:460,h:360,x:330,y:110,menu:['파일(F)','편집(E)','서식(O)','보기(V)','도움말(H)'],
 body:()=>`<textarea class="np" spellcheck="false" readonly>${esc(memoText())}</textarea>`};
OPEN.memo=()=>open('memo');
function memoText(){const n=ST.notes.filter(x=>x.k),f=ST.notes.filter(x=>!x.k);const dl=Math.max(0,29-ST.day);
 return `${ST.goal?`목표: ${G.목표}\r\n왜: ${G.왜}\r\n남은 날: D-${dl}  (오늘 ${dstr(ST.day)})`:'목표: (아직 없음 — 메신저를 확인해 보자)'}\r\n\r\n[문]\r\n${G.문이름.map((t,k)=>`${ST.door>k?'■':'□'} ${k+1}. ${ST.door>=k||k<2?t:'???'}`).join('\r\n')}\r\n\r\n[지은에 대해 알아낸 것]  단서 ${n.length}개\r\n${n.map(x=>`- ${x.t}  (${x.src})`).join('\r\n')||'(아직 없음 — 글에서 오른쪽 클릭 › 메모장에 적기)'}${f.length?`\r\n\r\n[그 밖에 적어 둔 것]\r\n${f.map(x=>`- ${x.t}`).join('\r\n')}`:''}\r\n\r\n[지은의 이상형]\r\n??? / ??? / ???\r\n`}
function refreshMemo(){const w=W.memo;if(w)w.el.querySelector('textarea').value=memoText()}
function addNote(k,txt,src){if(k&&ST.notes.some(n=>n.k===k)){balloon('메모장','이미 적어 둔 것이다.');return}if(!k&&ST.notes.some(n=>n.t===txt))return;ST.notes.push({k:k||null,t:k&&G.단서[k]?G.단서[k]:txt,src:src||dstr(ST.day)});save();refreshMemo();snd.menu&&snd.menu();balloon(k&&G.단서[k]?`단서 ${ST.notes.filter(x=>x.k).length}개째 — 알아낸 것.txt`:'알아낸 것.txt 에 적었다',(k&&G.단서[k])||txt)}
st.addEventListener('contextmenu',e=>{const n=e.target.closest('.nt,[data-c]');if(!n)return;e.preventDefault();e.stopImmediatePropagation();const c=e.target.closest('[data-c]');const p=stPt(e);
 const txt=(c||n).innerText.trim().slice(0,80);ctxMenu(Math.min(830,p[0]),Math.min(520,p[1]),[{t:'복사(C)',dis:1},{t:'모두 선택(A)',dis:1},'-',{t:'메모장에 적기(M)',b:1,f:()=>addNote(c?c.dataset.c:null,txt)}])},true);

/* 문 1 열림 · 실패 */
function door1Open(){busy(1200);setTimeout(()=>{snd.notify&&snd.notify();
 dialog(null,{title:'MSN Messenger',icon:'msn',w:420,text:`<b>윤지은</b>(jieun_0215@hotmail.com) 님이 대화 상대 목록에 회원님을 추가했습니다.<br><br>이 사람이 회원님의 온라인 상태를 보고 메시지를 보낼 수 있도록 허용하시겠습니까?<br><br>◉ 이 사람이 회원님의 상태를 보고 연락할 수 있도록 허용(A)<br>○ 차단(B)<br><br><input type="checkbox" id="msnadd" checked disabled><label for="msnadd">이 사람을 내 대화 상대 목록에 추가(D)</label>`,ok:'확인',onok:()=>{if(!BUD.some(b=>b.id==='jieun'))BUD.splice(1,0,JIEUN); /* 가짜 */
  if(W.msn){close('msn')}setTimeout(()=>{open('msn');const i=BUD.findIndex(b=>b.id==='jieun');setTimeout(()=>{openChat(i);const id='chat'+i;const u=chatUI(id);u.log.innerHTML='';u.box.innerHTML='';runTalk(id,'door1_jieun','a')},1500)},400);return true}})},1200)}
function door1Done(){try{play('tada.wav')}catch(_){}refreshMemo();dialog(null,{title:'첫 번째 문이 열렸다',icon:'msn',w:430,text:`<b>문 1 — 말 걸 명분</b><br><br>지은의 메신저 친구가 되었다. 이제 대화명 · 상태 · 접속 시간을 볼 수 있다.<br>알아낸 것.txt 에 문 1이 체크되었다.<br><br><span style="color:#666">${esc(G.문1.준비중)}</span>`,ok:'확인',onok:()=>{ST.ended=true;save();return true}})}
function failEnd(){ST.ended=true;save();dialog(null,{title:'MSN Messenger',icon:'msn',w:400,text:`<b>${esc(G.친구[0].n.split(' ')[0])}</b> 님의 말:<br>야 지은이 조 다 찼대 ㅋㅋ 너 늦었다<br><br><span style="color:#666">이번 학기엔 인연이 아니었나 보다… (실패)</span>`,ok:'처음부터(R)',cancel:'닫기',onok:()=>{resetGame();return true}})}
function resetGame(){try{localStorage.setItem('yeonae_save_prev',localStorage.getItem(SKEY)||'');localStorage.removeItem(SKEY);sessionStorage.setItem('yeonae_fresh','1')}catch(_){}location.reload()}

/* 명령 프롬프트 날짜 · 시각도 게임 시계로 */
CMDS.date=()=>{const t=new Date(gameNow());return `현재 날짜: ${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')} (${WD[t.getDay()]})`};
CMDS.time=()=>{const t=new Date(gameNow());return `현재 시간: ${t.getHours()}:${String(t.getMinutes()).padStart(2,'0')}:00.00`};
Object.assign(P,{txt:'327(32x32).png',mp3:'846(32x32).png'}); /* 텍스트 문서 · 음악 파일은 XP 아이콘 그대로 */
drawIcons();tick();

/* XP 둘러보기 — 처음 켠 날 알림 영역 풍선 · 누르면 둘러보기 창(이 게임 하는 법) */
function tourBalloon(){bal.innerHTML=`<b>${img('flag')}Windows XP 둘러보기</b>새 컴퓨터를 처음 쓰십니까? 여기를 눌러 둘러보기를 시작하십시오.`;bal.classList.add('on');bal.dataset.tour=1;snd.balloon&&snd.balloon();setTimeout(()=>{if(bal.dataset.tour){bal.classList.remove('on');delete bal.dataset.tour}},12000)}
bal.addEventListener('click',e=>{if(bal.dataset.tour){delete bal.dataset.tour;ST.seen.tour=1;save();launch('tour')}},true);
const TOUR=[['밤 9시, 컴퓨터를 켰습니다','하루는 밤 몇 시간뿐입니다. 메일 한 통, 홈피 한 쪽, 메신저 대화 하나마다 오른쪽 아래 시계가 10분씩 갑니다.<br><br>새벽 2시가 되면 졸음을 못 이기고 컴퓨터를 끕니다. 오늘 무엇을 볼지 고르세요.'],['누가 말을 걸었다면','메시지가 오면 작업 표시줄의 대화창이 <b style="color:#f5a53a">주황색</b>으로 깜빡입니다. 눌러서 열어 보세요.<br><br>대화는 직접 치지 않고, 아래에 나오는 말 가운데 하나를 고릅니다.'],['중요해 보이는 글은 적어 두세요','메일 · 홈피 · 대화 · 카페 글을 <b>오른쪽 클릭 › 메모장에 적기</b>를 하면 바탕화면 <b>알아낸 것.txt</b>에 모입니다.<br><br>적어 둔 것이 있어야 떠오르는 말이 있습니다.'],['오늘 한 일의 답은 내일 옵니다','컴퓨터를 끄면 하루가 끝나고, 다음 날 켜면 어제 한 일의 반응이 와 있습니다.<br><br>3월 31일까지 그녀와 가까워지세요.']];
let tourP=0;
APPS.tour={title:'Windows XP 둘러보기',icon:'flag',w:560,h:380,x:232,y:150,nomax:true,body:()=>`<div class="tour"><div class="tour-l">${TOUR.map((t,k)=>`<div class="${k===tourP?'on':''}">${k+1}. ${esc(t[0])}</div>`).join('')}</div><div class="tour-r"><h2>${esc(TOUR[tourP][0])}</h2><p>${TOUR[tourP][1]}</p><div class="tour-b">${tourP?'<span data-tp="-1">◀ 뒤로</span>':''}<span data-tp="1">${tourP<TOUR.length-1?'다음 ▶':'마침'}</span></div></div></div>`,
 init:el=>el.addEventListener('click',e=>{const d=e.target.closest('[data-tp]');if(!d)return;const n=tourP+(+d.dataset.tp);if(n>=TOUR.length){tourP=0;close('tour');return}tourP=n;el.querySelector('.window-body').innerHTML=APPS.tour.body()})};
OPEN.tour=()=>open('tour');
/* 압축 풀기 — 비번은 내 홈피 사진첩(새터 간 날) · 안에 도현이 준 사진(보상 단서) */
function onUnzip(){if(!ST.unzipped){ST.unzipped=1;save()}setTimeout(()=>open('zipdir'),600)}
APPS.zipdir={title:'03_새터_MT_사진',icon:'folder',i16:'folder16',w:560,h:380,x:210,y:120,menu:['파일(F)','편집(E)','보기(V)','즐겨찾기(A)','도구(T)','도움말(H)'],
 body:()=>{const F=G.파일[G.압축.보상.file];return `${exBar('folder16','C:\\Documents and Settings\\'+userName()+'\\My Documents\\03_새터_MT_사진')}${exPane([['사진 작업',['슬라이드 쇼로 보기','사진 인쇄']]],`<div class="exg">${ZIPF.map(([n,z])=>`<div class="fi">${img(n.endsWith('.avi')?'media':n.endsWith('.txt')?'txt':'jpg')}<span>${esc(n)}<small>${z}</small></span></div>`).join('')}<div class="fi" data-reward>${img('jpg')}<span>${esc(F.n)}<small>JPEG 이미지 · ${F.size}</small></span></div></div>`)}<div class="sb">개체 ${ZIPF.length+1}개</div>`},
 init:el=>el.querySelector('[data-reward]').ondblclick=()=>showPhoto(G.압축.보상.file)};
/* MSN 파일 받기(6.x) — "보내려고 합니다 · 받기/거부" → 받는 중 막대 → 받음 · 열기 */
function fileOffer(u,b,key,done){const F=G.파일[key];const p=document.createElement('p');p.className='sys';
 p.innerHTML=`<b style="color:#333">${esc(b.n.split(' ')[0])} 님이 "${esc(F.n)}"(${F.size}) 파일을 보내려고 합니다.</b><br><u class="fa" style="color:#00c;cursor:pointer">받기(Alt+T)</u> &nbsp; <u class="fr" style="color:#00c;cursor:pointer">거부(Alt+D)</u>`;u.log.appendChild(p);u.log.scrollTop=1e5;snd.notify&&snd.notify();
 u.box.innerHTML='<div class="co-end">(파일을 받을지 고르세요)</div>';
 const take=()=>{p.innerHTML=`<b style="color:#333">"${esc(F.n)}" 받는 중...</b><div class="prog"><i></i></div>`;const bar=p.querySelector('.prog i');let v=0;const iv=setInterval(()=>{v+=7+Math.random()*9;bar.style.width=Math.min(100,v)+'%';if(v>=100){clearInterval(iv);ST.files=ST.files||{};ST.files[key]=1;save();p.innerHTML=`<b style="color:#333">"${esc(F.n)}" 파일을 받았습니다.</b> <u class="fo" style="color:#00c;cursor:pointer">열기</u>`;p.querySelector('.fo').onclick=()=>showPhoto(key);snd.ding&&snd.ding();setTimeout(()=>{showPhoto(key);done()},500)}},120)};
 p.querySelector('.fa').onclick=take;p.querySelector('.fr').onclick=()=>{p.innerHTML=`<b style="color:#888">"${esc(F.n)}" 받기를 거부했습니다.</b>`;setTimeout(()=>{chatLine(u,b.n,mk('아 왜 ㅋㅋ 그냥 받아라'));fileOffer(u,b,key,done)},900)}}
/* 그림 및 팩스 뷰어 — 사진 장면(OT 단체 · 축제 무대) */
function scene(key){const F=G.파일[key];const hair=['#222','#5a3a1a','#40220f','#333','#4a2a10','#222','#3b2a1a'];
 if(F.scene==='fest')return `<div class="pv-img fest"><div class="pv-stage"></div><div class="pv-p" style="left:180px;top:70px">${face('#222','#eee')}</div><div class="pv-p" style="left:250px;top:70px">${face('#5a3a1a','#ffe3ef')}</div><div class="pv-rose" style="left:228px;top:110px">✿✿</div>${[0,1,2,3,4,5,6,7].map(k=>`<div class="pv-crowd" style="left:${20+k*56}px"></div>`).join('')}<div class="pv-cap">${esc(F.t)}</div></div>`;
 return `<div class="pv-img">${[0,1,2,3,4,5,6].map(k=>`<div class="pv-p" style="left:${30+k*60}px;top:${k%2?120:90}px">${face(hair[k],k===F.mark?'#ffe3ef':'#eee')}</div>`).join('')}<div class="pv-ring" style="left:${30+F.mark*60-6}px;top:${(F.mark%2?120:90)-6}px"></div><div class="pv-cap">${esc(F.t)}</div></div>`}
function photoHtml(key){const F=G.파일[key];if(!F.img)return scene(key);return `<div class="pv-photo"><img src="자료/${F.img}" alt="">${F.ring?`<i class="ring" style="left:${F.ring[0]}%;top:${F.ring[1]}%;width:${F.ring[2]}%;padding-top:${F.ring[2]}%"></i>`:''}</div>`}
function showPhoto(key){const F=G.파일[key];const id='photo_'+key;APPS[id]={title:F.n+' - Windows 그림 및 팩스 뷰어',task:F.n,icon:'jpg',w:520,h:F.img?470:430,x:270,y:60,body:()=>`<div class="pv">${photoHtml(key)}<p class="nt">${mk(F.line)}</p></div>`};launch(id)}

/* 처음부터 다시 — 시작 › 모든 프로그램 › 게임 */
{const a=document.getElementById('sub2');if(a)a.insertAdjacentHTML('afterbegin',`<div class="mi" data-o="tour">${img('flag')}<span>Windows XP 둘러보기</span></div>`)}
{const g=document.getElementById('sub3');if(g)g.insertAdjacentHTML('beforeend',`<div class="sep"></div><div class="mi" data-o="newgame">${img('exe')}<span>연애추리 처음부터</span></div>`)}
OPEN.newgame=()=>dialog(null,{title:'연애추리',icon:'exe',w:380,text:'지금까지 한 것을 지우고 3월 2일부터 다시 시작할까요?<br><span style="color:#666">(이름 정하기부터 다시 합니다)</span>',ok:'예(Y)',cancel:'아니요(N)',onok:()=>{resetGame();return true}});

/* 그날 낮 — 처음 켜기 전, 주인공의 사연(대표님 12-21 '지은이가 누군데 갑자기 친해지는겨 — 맥락이 없어') */
function prologue(){const P=G.사연;const d=document.createElement('div');d.id='prologue';d.innerHTML=`<div class="pr-t">${esc(P.제목)}</div>${P.줄.map(t=>`<p>${esc(t)}</p>`).join('')}<div class="pr-k">${esc(P.끝)}</div>`;st.appendChild(d);[...d.querySelectorAll('p,.pr-k')].forEach((x,k)=>setTimeout(()=>x.classList.add('on'),600+k*1600));
 d.onclick=()=>{ST.seen.prologue=1;save();d.classList.add('out');setTimeout(()=>d.remove(),600)}}
if(ST.day===0&&!ST.seen.prologue)prologue();

/* 받은 그림 잇기 — 자료(사건1.json '그림')에 있으면 홈피 사진 · 사진첩 · 미니룸 · 대화창 그림 · 그날 낮 배경을 그림으로 */
{const I=G.그림||{};const im=f=>f?`<img src="자료/${f}" alt="">`:'';
 const H={jieun0215:'jieun',me:'me',dohyun:'dohyun'};
 for(const [k,key] of Object.entries(H)){const h=HOMPY[k],g=I[key];if(!h||!g)continue;if(g.pic)h.pic=im(g.pic);if(g.room)h.room='자료/'+g.room;if(g.photos)h.photos=g.photos.map(([t,f])=>[t,'자료/'+f])}
 const DP=I.대화창||{};
 const _oc2=openChat;openChat=function(i){_oc2(i);const b=BUD[i],w=W['chat'+i];if(!w||!b)return;const d=w.el.querySelectorAll('.cside .dp');if(DP[b.id]&&d[0])d[0].innerHTML=im(DP[b.id]);if(DP.me&&d[1])d[1].innerHTML=im(DP.me)};
 if(I.사연배경){const d=document.getElementById('prologue');if(d){d.classList.add('has-bg');d.style.backgroundImage=`linear-gradient(rgba(11,15,30,.8),rgba(11,15,30,.88)),url("자료/${I.사연배경}")`}}
}
st.addEventListener('dblclick',e=>{const p=e.target.closest('.ph[data-ph]');if(!p)return;const src=p.dataset.ph,cap=p.querySelector('span').textContent;const id='ph_'+src.replace(/\W/g,'');APPS[id]={title:cap+' - Windows 그림 및 팩스 뷰어',task:cap,icon:'jpg',w:520,h:420,x:280,y:70,body:()=>`<div class="pv"><div class="pv-photo"><img src="${src}" alt=""></div><p class="nt">${esc(cap)}</p></div>`};launch(id)});
