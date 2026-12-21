/* 메신저 6.2 — 목업에서 그대로 옮김 · 차례대로 불러야 함(index.html) */
/* ---------- 메신저 (2004년 3월 = 6.1 · 6.2는 4월 22일에 나옴 · 진동과 윙크는 2005년 7.0부터라 뺌) ---------- */
let MYST='on';
const STN={on:'온라인',busy:'다른 용무 중',brb:'곧 돌아오겠음',away:'자리 비움',phone:'통화 중',lunch:'식사 중',off:'오프라인으로 표시'};
const BUD=[{n:'★도현★ 스타 한 판 하실 분~',m:'',s:'on',c:'#222',b:'#cde'},{n:'민수 [자료구조 망함]',m:'',s:'away',c:'#333',b:'#d8f5d0'},{n:'성훈 (입대 D-27)',m:'',s:'busy',c:'#40220f',b:'#cfe9ff'}];
const OFF=['엄마','누나','(구)짝꿍','고3 담임','과외 학생'];
const REP=['ㅋㅋㅋㅋㅋ','ㅇㅇ 나도','헐 진짜?','잠만 엄마가 부름','싸이 방명록 봤어?','내일 학교에서 얘기해','ㅎㅎ 그래서?','아 졸려...','너 미니홈피 배경음악 바꿨더라','ㄱㄱ','ㅠㅠ 나 레포트 다 못함','오늘 버디버디 들어가봄?'];
const EMO=['^^','^_^','ㅠㅠ','-_-;','*^^*','(하트)','(별)','ㅋㅋ','=_=','>_<','(꽃)','(-_-)zZ'];
const budList=()=>`<div class="grp">⊟ 온라인 (${BUD.length})</div>${BUD.map((b,i)=>`<div class="bud" data-i="${i}"><img src="${stat(b.s)}" alt=""><span>${esc(b.n)}${b.s!=='on'?` (${STN[b.s]})`:''}</span>${b.m?`<i>&nbsp;- ${esc(b.m)}</i>`:''}</div>`).join('')}<div class="grp">⊟ 오프라인 (${OFF.length})</div>${OFF.map(n=>`<div class="bud"><img src="${stat('off')}" alt=""><span style="color:#888">${esc(n)}</span></div>`).join('')}`;
const msnBody=()=>`<div class="msn"><div class="mtabs">${img('msn')}${img('ie16')}${img('mail')}${img('media')}${img('earth')}</div><div class="mmain">
 <div class="mh"><div class="st">내 상태: <b class="myst">${img16(stat(MYST))} ${userName()} (${STN[MYST]}) ▾</b></div><a>받은 편지함으로 이동 (3)</a></div>
 <div class="ml">${budList()}</div>
 <div class="mwant"><b>원하는 작업 ⌃</b><div>+ 대화 상대 추가</div><div>인스턴트 메시지 보내기</div><div>파일 또는 사진 보내기</div></div>
 <div class="mad">${img('msn')}MSN Messenger</div></div></div>`;
function msnInit(el){
 el.querySelectorAll('.bud[data-i]').forEach(b=>b.ondblclick=()=>openChat(+b.dataset.i));
 el.querySelector('.myst').onclick=e=>{e.stopPropagation();popMenu(el,e,Object.keys(STN).map(k=>({t:STN[k],ic:stat(k),f:()=>{MYST=k;el.querySelector('.myst').innerHTML=`${img16(stat(k))} ${userName()} (${STN[k]}) ▾`;document.getElementById('trmsn').src=stat(k)}})))};
}
function popMenu(host,e,items){hidePops();const r=host.getBoundingClientRect();const p=document.createElement('div');p.className='pop';p.style.left=((e.clientX-r.left)/S)+'px';p.style.top=((e.clientY-r.top)/S+6)+'px';p.innerHTML=items.map((it,i)=>it==='-'?'<hr>':`<div data-i="${i}">${it.ic?`<img src="${it.ic}" alt="">`:''}${esc(it.t)}</div>`).join('');host.appendChild(p);p.onclick=ev=>{const d=ev.target.closest('[data-i]');if(d){items[+d.dataset.i].f();p.remove()}};setTimeout(()=>addEventListener('pointerdown',function h(ev){if(!p.contains(ev.target)){p.remove();removeEventListener('pointerdown',h,true)}},true),0)}
const hidePops=()=>$$('.pop').forEach(p=>p.remove());
function openChat(i){const b=BUD[i];open('chat'+i,{title:`${b.n} - 대화`,icon:'msn',w:480,h:410,minw:420,minh:360,task:b.n,menu:['파일(F)','편집(E)','작업(A)','도구(T)','도움말(H)'],
 body:()=>`<div class="tbar">${[['msn','초대(I)'],['folder','파일전송(L)'],['media','웹캠(W)'],['sound','음성대화(U)'],['earth','플러그인(V)'],['sol','게임(G)']].map(([k,t],j)=>`<span data-t="${j}">${img(k)}${t}</span>`).join('')}</div>
 <div class="chat"><div class="cm"><div style="color:#444">받는 사람: <b>${esc(b.n)}</b></div><div class="log"><p class="sys">${b.s==='away'?esc(b.n)+' 님이 자리 비움 상태이므로 응답하지 않을 수도 있습니다.':'암호나 신용 카드 번호를 인스턴트 메시지 대화에서 알려 주지 마십시오.'}</p></div>
 <div class="edb"><span>가 글꼴</span><span class="emob">☺ 이모티콘 ▾</span><span>배경 ▾</span></div>
 <div class="cin"><textarea class="ta"></textarea><button class="snd">보내기(S)</button></div></div>
 <div class="cside"><div class="dp">${face(b.c,b.b)}</div><div class="dp">${ME}</div></div></div><div class="sb stt">마지막 메시지를 받은 시간: 오후 7:02 (2004-03-02)</div>`,
 init(el){const log=el.querySelector('.log'),ta=el.querySelector('.ta'),stt=el.querySelector('.stt');
  const add=(who,t,cls)=>{const p=document.createElement('p');if(cls)p.className=cls;if(who){const h=document.createElement('b');h.textContent=`${who} 님의 말:`;p.append(h)}p.append(t);log.appendChild(p);log.scrollTop=1e5};
  const reply=t=>{setTimeout(()=>{stt.textContent=`${b.n} 님이 메시지를 입력하고 있습니다.`},700);setTimeout(()=>{stt.textContent='마지막 메시지를 받은 시간: 방금';add(b.n,t||REP[Math.random()*REP.length|0]);snd.msg()},2200+Math.random()*1500)};
  const send=()=>{const t=ta.value.trim();if(!t)return;ta.value='';add(userName(),t);if(b.s!=='away')reply()};
  el.querySelector('.snd').onclick=send;ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}};
  el.querySelector('.emob').onclick=e=>{e.stopPropagation();const old=el.querySelector('.emo');if(old){old.remove();return}const p=document.createElement('div');p.className='emo';p.innerHTML=EMO.map(x=>`<i>${esc(x)}</i>`).join('');el.querySelector('.edb').appendChild(p);p.onclick=ev=>{const it=ev.target.closest('i');if(it){ta.value+=it.textContent;ta.focus();p.remove()}}};
  el.querySelector('[data-t="1"]').onclick=()=>{const p=document.createElement('p');p.className='sys';p.innerHTML=`<b style="color:#333">${esc(b.n)} 님에게 "MT_단체사진.jpg"(688KB)를 보내고 있습니다.</b><div class="prog"><i></i></div>`;log.appendChild(p);log.scrollTop=1e5;let k=0;const bar=p.querySelector('i');const iv=setInterval(()=>{k+=7;bar.style.width=Math.min(100,k)+'%';if(k>=100){clearInterval(iv);add('','"MT_단체사진.jpg" 파일을 보냈습니다.','sys');snd.ding();if(b.s!=='away')reply('ㅋㅋㅋㅋ 이거 뭐야 너무 웃겨')}},200)};
  el.querySelector('[data-t="5"]').onclick=()=>add('','게임 초대를 보냈습니다. 상대방의 수락을 기다리는 중...','sys');
  if(b.s==='on'&&!b.quiet)setTimeout(()=>{add(b.n,i===0?'야 내일 1교시 대리출석 좀 ㅋㅋ':'ㅎㅇ');snd.msg()},1500);
 }})}

