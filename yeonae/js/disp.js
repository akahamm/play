/* 디스플레이 등록 정보 · 화면 보호기 — 목업에서 그대로 옮김 · 차례대로 불러야 함(index.html) */
/* ---------- 디스플레이 등록 정보 · 화면 보호기 ---------- */
let SAVER=90;
const WALLS={bliss:['Bliss','#3a6ea5 url("자료/bliss_big.jpg") center/cover'],none:['(없음)','#3a6ea5'],teal:['청록','#008080'],pink:['분홍','#e8a0c0']};
let WALL='bliss';
function openDisp(){open('disp',{title:'디스플레이 등록 정보',icon:'ctrl',w:410,h:460,nomax:true,x:300,y:110,body:()=>`<div class="tabw"><menu role="tablist"><li role="tab"><a>테마</a></li><li role="tab" aria-selected="true"><a>바탕 화면</a></li><li role="tab"><a>화면 보호기</a></li><li role="tab"><a>모양</a></li><li role="tab"><a>설정</a></li></menu><div class="window" role="tabpanel" style="position:relative;height:330px"><div class="window-body" style="padding:8px"><div class="pane"></div></div></div><div style="display:flex;justify-content:flex-end;gap:6px;margin-top:8px"><button class="ok">확인</button><button class="cc">취소</button><button class="ap">적용(A)</button></div></div>`,
 init(el){let w=WALL,sv=SAVER;const pane=el.querySelector('.pane');const prev=()=>{const p=pane.querySelector('.dp-prev:not(.blk)');if(p)p.style.background=WALLS[w][1]};
  const R=[()=>`<p>테마는 바탕 화면 배경, 소리, 아이콘 등을 하나로 묶은 것입니다.</p><select style="width:100%"><option>Windows XP</option><option>Windows 클래식</option></select><div class="dp-prev"></div>`,
   ()=>`<div class="dp-prev"></div><div>배경(K):</div><select class="wl" size="5" style="width:100%;height:90px">${Object.entries(WALLS).map(([k,v])=>`<option value="${k}" ${k===w?'selected':''}>${v[0]}</option>`).join('')}</select>`,
   ()=>`<div class="dp-prev blk" style="background:#000;display:grid;place-items:center;color:#fff;font:bold italic 14px var(--title)">Windows XP</div><div>화면 보호기(S):</div><select style="width:100%"><option>Windows XP</option></select><div style="margin-top:8px">대기(W): <input class="sv" type="number" min="10" max="600" value="${sv}" style="width:60px"> 초</div><button class="pv" style="margin-top:8px">미리 보기(V)</button>`,
   ()=>`<p>창 및 단추(W):</p><select style="width:100%"><option>Windows XP 스타일</option></select><p>색 구성표(C):</p><select style="width:100%"><option>기본값(파랑)</option><option>올리브 녹색</option><option>은색</option></select>`,
   ()=>`<div class="dp-prev"></div><p>화면 해상도: 1024 × 768 픽셀</p><p>색 품질: 최고(32비트)</p>`];
  const go=i=>{pane.innerHTML=R[i]();prev();el.querySelectorAll('[role=tab]').forEach((t,j)=>t.setAttribute('aria-selected',j===i));const s=pane.querySelector('.wl');if(s)s.onchange=()=>{w=s.value;prev()};const v=pane.querySelector('.sv');if(v)v.oninput=()=>{sv=Math.max(10,+v.value||90)};const p=pane.querySelector('.pv');if(p)p.onclick=()=>saver()};
  el.querySelectorAll('[role=tab]').forEach((t,j)=>t.onclick=()=>go(j));
  const apply=()=>{WALL=w;SAVER=sv;st.style.background=WALLS[w][1]};
  el.querySelector('.ok').onclick=()=>{apply();close('disp')};el.querySelector('.cc').onclick=()=>close('disp');el.querySelector('.ap').onclick=apply;go(1)}})}
const scrn=document.getElementById('scrn');let idle=0,saving=false;
function saver(){saving=true;scrn.className='on saver';scrn.innerHTML=`<div class="svr">${img('flag')}Windows XP</div>`;const s=scrn.firstChild;let x=100,y=100,dx=1.3,dy=1;const iv=setInterval(()=>{x+=dx;y+=dy;if(x<0||x>1024-320)dx*=-1;if(y<0||y>768-70)dy*=-1;s.style.left=x+'px';s.style.top=y+'px'},16);
 const end=()=>{clearInterval(iv);saving=false;idle=0;scrn.className='';scrn.innerHTML='';['pointermove','keydown','pointerdown'].forEach(ev=>removeEventListener(ev,end,true))};
 setTimeout(()=>['pointermove','keydown','pointerdown'].forEach(ev=>addEventListener(ev,end,true)),500)}
['pointermove','keydown','pointerdown'].forEach(ev=>addEventListener(ev,()=>{idle=0},true));
setInterval(()=>{if(saving||scrn.classList.contains('on'))return;idle++;if(idle>=SAVER)saver()},1000);

