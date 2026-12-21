/* 윈도우 기본 동작 — 바탕화면 고르기 상자 · 여러 개 고르기 · 끌어 옮기기 · 끌어다 놓기(휴지통 · 폴더) · 키보드 · 느린 두 번 누름 이름 바꾸기
   창 가장자리 크기 조절 · 최소화 · 복원 움직임 · 창 메뉴(제목 표시줄 아이콘 · 오른쪽 클릭 · 작업 표시줄) · 메뉴 막대 펼침 · 바쁨 커서
   desktop.js 다음에 부름 — 그 파일의 DESK · pos · drawIcons · rename · newItem · ctxMenu · open 을 이어 씀 */

/* ---------- 바탕화면 상태 ---------- */
const SEL=new Set();let anchor=-1,deskFocus=true;
const TRASH=[];                         // {d:DESK 항목, from:'바탕 화면', t:'삭제한 때'}
const DOCS_IN=[];                       // 내 문서에 끌어 넣은 것
const GX=80,GY=78,COLS=12,ROWS=9;
const cell=(c,r)=>[6+c*GX,6+r*GY];
const live=()=>DESK.map((d,i)=>d?i:-1).filter(i=>i>=0);
const isTrash=i=>DESK[i]&&DESK[i][2]==='trash';
const isSys=i=>DESK[i]&&(['comp','docs','net'].includes(DESK[i][0])||isTrash(i));
const isFolder=i=>DESK[i]&&(Array.isArray(DESK[i][3])||DESK[i][0]==='docs');
const nowStr=()=>{const d=new Date(typeof gameNow==='function'?gameNow():T0+(Date.now()-R0));const h=d.getHours();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')} ${h<12?'오전':'오후'} ${h%12||12}:${String(d.getMinutes()).padStart(2,'0')}`};
const KIND=k=>({txt:'텍스트 문서',hwp:'한글 문서',zip:'알집 파일',jpg:'JPEG 이미지',mp3:'MP3 형식 사운드',exe:'응용 프로그램',folder:'파일 폴더'}[k]||'바로 가기');

/* 휴지통 — 찬 모양(빈 휴지통 그림 위에 구겨진 종이를 그려 만듦) */
(()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.drawImage(im,0,0,32,32);
 x.fillStyle='#fff';x.strokeStyle='#7a8aa0';x.lineWidth=1;[[11,5,5],[18,4,6],[14,8,4],[21,8,4]].forEach(([a,b,r])=>{x.beginPath();x.moveTo(a-r,b);x.lineTo(a-1,b-r+1);x.lineTo(a+r,b-1);x.lineTo(a+1,b+r-1);x.closePath();x.fill();x.stroke()});
 SV.trashfull=c.toDataURL();if(TRASH.length)drawIcons()};im.src=A+P.trash32})();
const syncTrash=()=>{const i=DESK.findIndex(d=>d&&d[2]==='trash');if(i<0)return;DESK[i][0]=TRASH.length&&SV.trashfull?'trashfull':'trash32';if(W.trash){const b=W.trash.el.querySelector('.window-body');b.innerHTML=(W.trash.el.querySelector('.mb')?.outerHTML||'')+APPS.trash.body();bindTrash(W.trash.el)}};

drawIcons=function(){icons.innerHTML=live().map(i=>{const [k,n,o]=DESK[i];return `<div class="ic${SEL.has(i)?' sel':''}${i===anchor&&deskFocus?' fc':''}" data-i="${i}" data-o="${o||k}" style="left:${pos[i][0]}px;top:${pos[i][1]}px">${img(k)}<span>${esc(n)}</span></div>`}).join('')};
const paintSel=()=>icons.querySelectorAll('.ic').forEach(c=>{const i=+c.dataset.i;c.classList.toggle('sel',SEL.has(i));c.classList.toggle('fc',i===anchor&&deskFocus)});
const selOnly=i=>{SEL.clear();if(i>=0)SEL.add(i);anchor=i;paintSel()};
const freeCell=(taken,c0=0,r0=0)=>{let best=null,bd=1e9;for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++){const [x,y]=cell(c,r);if(taken.some(p=>p[0]===x&&p[1]===y))continue;const d=(c-c0)**2+(r-r0)**2;if(d<bd){bd=d;best=[x,y]}}return best||cell(0,0)};
newItem=function(ic,n){let name=n,k=2;while(DESK.some(d=>d&&d[1]===name))name=n.replace(/(\.txt)?$/,` (${k++})$1`);DESK.push(ic==='folder'?[ic,name,'fold',[]]:[ic,name,'note']);const i=DESK.length-1;
 pos[i]=freeCell(live().filter(j=>j!==i).map(j=>pos[j]));selOnly(i);drawIcons();rename(i)};

/* 휴지통으로 · 폴더로 */
function toTrash(list,from='바탕 화면'){list=list.filter(i=>DESK[i]&&!isSys(i));if(!list.length)return;list.forEach(i=>{TRASH.unshift({d:DESK[i],from,t:nowStr(),p:pos[i]});DESK[i]=null;SEL.delete(i)});anchor=-1;snd.recycle?snd.recycle():snd.click();syncTrash();drawIcons()}
function askDelete(list){list=list.filter(i=>DESK[i]&&!isSys(i));if(!list.length)return;const one=list.length===1?DESK[list[0]]:null;
 const fold=one&&Array.isArray(one[3]);
 dialog(null,{title:one?(fold?'폴더 삭제 확인':'파일 삭제 확인'):'여러 파일 삭제 확인',icon:'trash32',w:390,text:one?(fold?`'${esc(one[1])}'와(과) 그 내용을 모두 휴지통으로 보내시겠습니까?`:`'${esc(one[1])}'을(를) 휴지통으로 보내시겠습니까?`):`이 ${list.length}개 항목을 휴지통으로 보내시겠습니까?`,ok:'예(Y)',cancel:'아니요(N)',onok:()=>{toTrash(list);return true}})}
function intoFolder(list,t){list=list.filter(i=>DESK[i]&&i!==t&&!isSys(i));if(!list.length)return;list.forEach(i=>{const d=DESK[i];if(DESK[t][0]==='docs')DOCS_IN.push(d);else DESK[t][3].push(d);DESK[i]=null;SEL.delete(i)});anchor=t;SEL.add(t);snd.click();drawIcons();refreshFolder(t)}
function refreshFolder(t){const id=DESK[t]&&DESK[t][0]==='docs'?'docs':'fold'+t;const w=W[id];if(!w)return;const b=w.el.querySelector('.window-body');const mb=w.el.querySelector('.mb')?.outerHTML||'';b.innerHTML=mb+(id==='docs'?APPS.docs.body():folderBody(t));bindFolder(w.el,id==='docs'?'docs':t)}
function restore(k){const it=TRASH.splice(k,1)[0];if(!it)return;DESK.push(it.d);const i=DESK.length-1;const taken=live().filter(j=>j!==i).map(j=>pos[j]);pos[i]=it.p&&!taken.some(p=>p[0]===it.p[0]&&p[1]===it.p[1])?it.p:freeCell(taken);syncTrash();drawIcons()}
function emptyTrash(){if(!TRASH.length)return;dialog(null,{title:'여러 파일 삭제 확인',icon:'trash32',w:390,text:TRASH.length===1?`'${esc(TRASH[0].d[1])}'을(를) 삭제하시겠습니까?`:`이 ${TRASH.length}개 항목을 모두 삭제하시겠습니까?`,ok:'예(Y)',cancel:'아니요(N)',onok:()=>{TRASH.length=0;snd.recycle?snd.recycle():snd.click();syncTrash();drawIcons();return true}})}

/* 휴지통 창 — 지운 것을 위에 */
{const _tb=APPS.trash.body;APPS.trash.body=()=>{const s=_tb();const rows=TRASH.map((t,k)=>`<tr data-t="${k}"><td>${img(t.d[0]==='folder'?'folder16':t.d[0])}${esc(t.d[1])}</td><td>C:\\...\\${esc(t.from)}</td><td>${t.t}</td><td>${t.d[0]==='folder'?'0KB':'1KB'}</td></tr>`).join('');
 return s.replace('</th></tr>','</th></tr>'+rows).replace(/개체 (\d+)개/,(m,n)=>`개체 ${+n+TRASH.length}개`)};
 APPS.trash.init=el=>bindTrash(el)}
function bindTrash(el){el.querySelectorAll('tr[data-t]').forEach(r=>{r.onpointerdown=()=>{el.querySelectorAll('tr').forEach(o=>o.classList.remove('rs'));r.classList.add('rs')};r.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();const k=+r.dataset.t;const p=stPt(e);ctxMenu(p[0],p[1],[{t:'복원(E)',b:1,f:()=>restore(k)},'-',{t:'잘라내기(T)',dis:1},'-',{t:'삭제(D)',f:()=>{TRASH.splice(k,1);syncTrash();drawIcons()}},'-',{t:'속성(R)',dis:1}])}})}

/* 내 문서 · 새 폴더 창 */
{const _db=APPS.docs.body;APPS.docs.body=()=>{let s=_db();const add=DOCS_IN.map((d,k)=>`<div class="fi" data-dk="${k}">${img(d[0]==='folder'?'folder':d[0])}<span>${esc(d[1])}<small>${KIND(d[0])}</small></span></div>`).join('');
 const at=s.indexOf('class="exg">');if(at>=0){const end=s.indexOf('</div><div class="sb">');s=s.slice(0,end).replace(/<\/div>$/,add+'</div>')+s.slice(end)}
 return s.replace(/개체 (\d+)개/,(m,n)=>`개체 ${+n+DOCS_IN.length}개`)};
 const _di=APPS.docs.init;APPS.docs.init=(el,id)=>{_di&&_di(el,id);bindFolder(el,'docs')}}
const folderBody=t=>{const d=DESK[t];return `${exBar('folder16',`C:\\Documents and Settings\\${esc(userName())}\\바탕 화면\\${esc(d[1])}`)}${exPane([['파일 및 폴더 작업',['새 폴더 만들기','이 폴더를 웹에 게시','이 폴더 공유']],['기타 위치',['바탕 화면','내 문서','내 컴퓨터','내 네트워크 환경']]],d[3].length?`<div class="exg">${d[3].map((c,k)=>`<div class="fi" data-fk="${k}">${img(c[0]==='folder'?'folder':c[0])}<span>${esc(c[1])}<small>${KIND(c[0])}</small></span></div>`).join('')}</div>`:'<div style="color:#888;padding:8px">이 폴더는 비어 있습니다.</div>')}<div class="sb">개체 ${d[3].length}개</div>`};
function openFolder(t){const d=DESK[t];open('fold'+t,{title:d[1],icon:'folder',i16:'folder16',w:560,h:380,menu:['파일(F)','편집(E)','보기(V)','즐겨찾기(A)','도구(T)','도움말(H)'],body:()=>folderBody(t),init:el=>bindFolder(el,t)})}
const openItem=d=>{if(!d)return;if(Array.isArray(d[3])){const i=DESK.indexOf(d);if(i>=0)return openFolder(i)}const o=d[2]||d[0];launch(o)};
function bindFolder(el,t){const list=t==='docs'?DOCS_IN:DESK[t][3];
 el.querySelectorAll('[data-fk],[data-dk]').forEach(f=>{const k=+(f.dataset.fk??f.dataset.dk);f.ondblclick=()=>openItem(list[k]);
  f.onpointerdown=e=>{if(e.button!==0)return;el.querySelectorAll('.fi').forEach(o=>o.classList.remove('fs'));f.classList.add('fs');dragOut(e,f,list,k,t)}})}

/* 폴더 창 안 파일을 끌어 바탕화면 · 휴지통으로 */
function dragOut(e,f,list,k,t){const sx=e.clientX,sy=e.clientY;let g=null;
 const mv=ev=>{if(!g&&Math.abs(ev.clientX-sx)+Math.abs(ev.clientY-sy)<5)return;if(!g){g=document.createElement('div');g.className='ghost';g.innerHTML=`<div class="ic" style="left:0;top:0">${f.querySelector('img').outerHTML}<span>${esc(list[k][1])}</span></div>`;st.appendChild(g)}
  const p=stPt(ev);g.style.left=(p[0]-37)+'px';g.style.top=(p[1]-20)+'px';hover(ev,[])};
 const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);if(!g)return;g.remove();const tgt=dropTarget(ev,[]);clearHover();
  const onDesk=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('#icons');
  if(tgt>=0&&isTrash(tgt)){const d=list.splice(k,1)[0];TRASH.unshift({d,from:t==='docs'?'My Documents':DESK[t][1],t:nowStr()});snd.recycle?snd.recycle():snd.click();syncTrash()}
  else if(tgt>=0&&isFolder(tgt)&&!(t!=='docs'&&tgt===t)&&!(t==='docs'&&DESK[tgt][0]==='docs')){const d=list.splice(k,1)[0];if(DESK[tgt][0]==='docs')DOCS_IN.push(d);else DESK[tgt][3].push(d);refreshFolder(tgt)}
  else if(onDesk&&tgt<0){const d=list.splice(k,1)[0];DESK.push(d);const i=DESK.length-1;const p=stPt(ev);const c=Math.max(0,Math.min(COLS-1,Math.round((p[0]-37-6)/GX))),r=Math.max(0,Math.min(ROWS-1,Math.round((p[1]-20-6)/GY)));pos[i]=freeCell(live().filter(j=>j!==i).map(j=>pos[j]),c,r);selOnly(i)}
  else return;
  drawIcons();if(t==='docs'){refreshFolder(DESK.findIndex(d=>d&&d[0]==='docs'))}else refreshFolder(t)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up,{once:true})}

/* ---------- 끌기 도움 ---------- */
// 그림 · 글자의 브라우저 끌기(사진 끌어 옮기기)가 끼어들면 누르기가 끊김 — 무대 안에서는 막음
st.addEventListener('dragstart',e=>e.preventDefault());
// 입력칸에 초점이 가면 브라우저가 무대 자체를 밀어 올림 — 무대는 늘 제자리
const unscroll=()=>{if(st.scrollTop||st.scrollLeft){st.scrollTop=0;st.scrollLeft=0}};st.addEventListener('scroll',unscroll);st.addEventListener('focusin',()=>{unscroll();setTimeout(unscroll,0)});
const stPt=ev=>{const r=st.getBoundingClientRect();return [(ev.clientX-r.left)/S,(ev.clientY-r.top)/S]};
function dropTarget(ev,moving){const els=document.elementsFromPoint(ev.clientX,ev.clientY);if(els.find(x=>x.closest&&x.closest('.window,.rw,#bar')&&!x.closest('.ghost')))return -1;const c=els.find(x=>x.classList&&x.classList.contains('ic')&&!x.closest('.ghost'));if(!c)return -1;const i=+c.dataset.i;if(moving.includes(i))return -1;return (isTrash(i)&&moving.some(j=>!isSys(j)))||isTrash(i)&&!moving.length||isFolder(i)?i:-1}
function hover(ev,moving){const t=dropTarget(ev,moving);icons.querySelectorAll('.ic').forEach(c=>c.classList.toggle('drop',+c.dataset.i===t))}
const clearHover=()=>icons.querySelectorAll('.drop').forEach(c=>c.classList.remove('drop'));

/* ---------- 바탕화면 누르기 · 끌기 · 고르기 상자 ---------- */
let slowT=null,selAt=0;
icons.addEventListener('pointerdown',e=>{if(e.target.tagName==='INPUT')return;deskFocus=true;hideCtx();closeSM();clearTimeout(slowT);
 const c=e.target.closest('.ic');const multi=e.ctrlKey||e.metaKey;
 if(e.button===2){if(c&&!SEL.has(+c.dataset.i))selOnly(+c.dataset.i);return}
 if(e.button!==0)return;
 if(!c){if(!multi&&!e.shiftKey){SEL.clear();anchor=-1;paintSel()}return band(e,multi)}
 const i=+c.dataset.i,was=SEL.has(i)&&SEL.size===1;
 if(e.shiftKey&&anchor>=0){const L=live();const a=L.indexOf(anchor),b=L.indexOf(i);if(!multi)SEL.clear();L.slice(Math.min(a,b),Math.max(a,b)+1).forEach(j=>SEL.add(j));paintSel()}
 else if(multi){SEL.has(i)?SEL.delete(i):SEL.add(i);anchor=i;paintSel();return}
 else if(!SEL.has(i)){selOnly(i);selAt=Date.now()}
 else{anchor=i;paintSel()}
 const moving=[...SEL],sx=e.clientX,sy=e.clientY;let g=null;
 const mv=ev=>{const dx=(ev.clientX-sx)/S,dy=(ev.clientY-sy)/S;if(!g&&Math.abs(dx)+Math.abs(dy)<5)return;
  if(!g){g=document.createElement('div');g.className='ghost';g.innerHTML=moving.map(j=>{const o=icons.querySelector(`[data-i="${j}"]`);return o?`<div class="ic sel" style="left:${pos[j][0]}px;top:${pos[j][1]}px">${o.innerHTML}</div>`:''}).join('');st.insertBefore(g,document.getElementById('sm'))}
  g.style.transform=`translate(${dx}px,${dy}px)`;hover(ev,moving)};
 const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
  if(!g){if(was&&e.target.tagName==='SPAN'&&Date.now()-selAt>500&&!e.shiftKey)slowT=setTimeout(()=>rename(i),520);return}
  g.remove();const t=dropTarget(ev,moving);clearHover();
  if(t>=0&&isTrash(t))return toTrash(moving);
  if(t>=0&&isFolder(t))return intoFolder(moving,t);
  if(dropTarget(ev,[])===-1&&document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.window,.rw,#bar'))return;
  const dx=(ev.clientX-sx)/S,dy=(ev.clientY-sy)/S;const others=live().filter(j=>!moving.includes(j)).map(j=>pos[j]);const placed=[];
  moving.sort((a,b)=>pos[a][0]-pos[b][0]||pos[a][1]-pos[b][1]).forEach(j=>{const c=Math.max(0,Math.min(COLS-1,Math.round((pos[j][0]+dx-6)/GX))),r=Math.max(0,Math.min(ROWS-1,Math.round((pos[j][1]+dy-6)/GY)));const p=freeCell(others.concat(placed),c,r);placed.push(p);pos[j]=p});
  drawIcons()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up,{once:true})});
icons.addEventListener('dblclick',e=>{clearTimeout(slowT);const c=e.target.closest('.ic');if(!c||e.target.tagName==='INPUT')return;const i=+c.dataset.i;if(Array.isArray(DESK[i][3]))return launchFolder(i);launch(c.dataset.o)});
function band(e,multi){const [x0,y0]=stPt(e);const keep=new Set(multi?SEL:[]);const b=document.createElement('div');b.className='band';icons.appendChild(b);let on=false;
 const mv=ev=>{const [x,y]=stPt(ev);if(!on&&Math.abs(x-x0)+Math.abs(y-y0)<3)return;on=true;const l=Math.min(x,x0),t=Math.min(y,y0),w=Math.abs(x-x0),h=Math.abs(y-y0);Object.assign(b.style,{left:l+'px',top:t+'px',width:w+'px',height:h+'px',display:'block'});
  SEL.clear();keep.forEach(j=>SEL.add(j));icons.querySelectorAll('.ic').forEach(c=>{const j=+c.dataset.i;const ic=c.querySelector('img'),sp=c.querySelector('span');const hit=[ic,sp].some(n=>{const L=pos[j][0]+n.offsetLeft,T=pos[j][1]+n.offsetTop;return L<l+w&&L+n.offsetWidth>l&&T<t+h&&T+n.offsetHeight>t});if(hit)multi&&keep.has(j)?SEL.delete(j):SEL.add(j)});paintSel()};
 const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);b.remove();if(SEL.size)anchor=[...SEL].pop();paintSel()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up,{once:true})}

/* 오른쪽 클릭 — 고른 것 그대로 두고, 휴지통 · 여러 개 메뉴 */
st.addEventListener('contextmenu',e=>{const ic=e.target.closest('#icons .ic');if(!ic)return;const i=+ic.dataset.i;
 if(isTrash(i)){e.stopImmediatePropagation();e.preventDefault();const p=stPt(e);ctxMenu(Math.min(830,p[0]),Math.min(520,p[1]),[{t:'열기(O)',b:1,f:()=>open('trash')},{t:'탐색(X)',dis:1},'-',{t:'휴지통 비우기(B)',dis:!TRASH.length,f:emptyTrash},'-',{t:'바로 가기 만들기(S)',dis:1},'-',{t:'속성(R)',dis:1}]);return}
 if(SEL.size>1&&SEL.has(i)){e.stopImmediatePropagation();e.preventDefault();const p=stPt(e);const L=[...SEL];ctxMenu(Math.min(830,p[0]),Math.min(520,p[1]),[{t:'열기(O)',b:1,f:()=>L.forEach(j=>openItem(DESK[j]))},'-',{t:'보내기(N)',sub:1,dis:1},'-',{t:'잘라내기(T)',dis:1},{t:'복사(C)',dis:1},'-',{t:'바로 가기 만들기(S)',dis:1},{t:'삭제(D)',dis:L.every(isSys),f:()=>askDelete(L)},'-',{t:'속성(R)',dis:1}])}},true);

/* 키보드 — 바탕화면이 앞에 있을 때 */
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,[contenteditable]'))return;
 if(e.altKey&&e.key==='F4'){e.preventDefault();const top=Object.keys(W).find(k=>W[k].el.classList.contains('top')&&W[k].el.style.display!=='none');if(top&&!deskFocus)return close(top);if(scrn.className==='')document.getElementById('pw').click();return}
 if(e.key==='Escape'){hideCtx();closeSM();menuOff();return}
 if(!deskFocus||scrn.className)return;
 const L=live();
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='a'){e.preventDefault();L.forEach(j=>SEL.add(j));paintSel();return}
 if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();if(SEL.size)askDelete([...SEL]);return}
 if(e.key==='F2'){e.preventDefault();if(anchor>=0)rename(anchor);return}
 if(e.key==='Enter'){if(SEL.size){busy();[...SEL].forEach(j=>openItem(DESK[j]))}return}
 const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!dir)return;e.preventDefault();
 if(anchor<0){selOnly(L[0]);return}
 const [ax,ay]=pos[anchor];let best=-1,bd=1e9;L.forEach(j=>{if(j===anchor)return;const dx=pos[j][0]-ax,dy=pos[j][1]-ay;const along=dx*dir[0]+dy*dir[1];if(along<=0)return;const side=Math.abs(dir[0]?dy:dx);const d=along+side*3;if(d<bd){bd=d;best=j}});
 if(best>=0){if(e.shiftKey){SEL.add(best);anchor=best;paintSel()}else selOnly(best)}});

/* 창을 누르면 바탕화면 초점이 빠짐 */
st.addEventListener('pointerdown',e=>{if(e.target.closest('.window,.rw,#bar,#sm,.dlg')){deskFocus=false;paintSel()}if(!e.target.closest('.mb,#ctx'))menuOff()},true);

/* ---------- 바쁨 커서 ---------- */
let busyT=null;function busy(ms=700){st.classList.add('busy');clearTimeout(busyT);busyT=setTimeout(()=>st.classList.remove('busy'),ms)}
/* 프로그램 켜는 데 걸리는 시간 — 2004년 컴퓨터 느낌(한글 · 인터넷은 오래, 메모장은 금방) · 이미 열린 창은 바로 */
const LOAD={ie:1500,msn:1000,hwp:2400,amp:800,gom:1400,zip:1000,note:300,paint:700,mine:450,calc:350,cmd:550,comp:900,docs:800,trash:600,type:1100,v3:700,disp:600,memo:300};
function launch(o){const id=o==='ie'?null:o;if(id&&W[id]&&W[id].el.style.display!=='none'){(OPEN[o]||(()=>open(o)))();return}const d=Math.round((LOAD[o]||700)*(.7+Math.random()*.6));busy(d+150);setTimeout(()=>(OPEN[o]||(()=>open(o)))(),d)}
function launchFolder(i){const d=500+Math.random()*400;busy(d+150);setTimeout(()=>openFolder(i),d)}

/* ---------- 창: 크기 조절 · 최소화 움직임 · 창 메뉴 · 메뉴 막대 ---------- */
const rectOf=el=>{const r=el.getBoundingClientRect(),s=st.getBoundingClientRect();return {left:(r.left-s.left)/S,top:(r.top-s.top)/S,width:r.width/S,height:r.height/S}};
function zoom(from,to,cb){const g=document.createElement('div');g.className='zoomg';Object.assign(g.style,{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px'});st.appendChild(g);
 requestAnimationFrame(()=>requestAnimationFrame(()=>Object.assign(g.style,{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px'})));setTimeout(()=>{g.remove();cb&&cb()},210)}
const capRect=el=>{const r=rectOf(el);return {...r,height:Math.min(30,r.height)}};
function minimize(id){const w=W[id];if(!w||w.el.style.display==='none')return;const from=capRect(w.el);snd.min&&snd.min();w.el.style.display='none';w.tk.classList.remove('on');w.el.classList.remove('top');zoom(from,rectOf(w.tk));const nx=Object.keys(W).filter(k=>W[k].el.style.display!=='none').sort((a,b)=>(+W[b].el.style.zIndex||0)-(+W[a].el.style.zIndex||0))[0];if(nx)focus(nx)}
function unminimize(id){const w=W[id];snd.restore&&snd.restore();w.el.style.display='';const to=capRect(w.el);w.el.style.visibility='hidden';zoom(rectOf(w.tk),to,()=>{w.el.style.visibility='';focus(id)})}
function toggleMax(id){const m=W[id]&&W[id].el.querySelector('[data-a=max]');m&&m.click()}
function sysMenu(id,x,y){const w=W[id];if(!w)return;const max=!!w.max,min=w.el.style.display==='none',fixed=!!w.a.nomax;
 ctxMenu(Math.min(860,x),Math.min(560,y),[{t:'복원(R)',dis:!(max||min),f:()=>min?unminimize(id):toggleMax(id)},{t:'이동(M)',dis:1},{t:'크기 조정(S)',dis:1},{t:'최소화(N)',dis:min||fixed&&w.a.raw,f:()=>minimize(id)},{t:'최대화(X)',dis:max||fixed,f:()=>{if(min)unminimize(id);toggleMax(id)}},'-',{t:'닫기(C)',k:'Alt+F4',b:1,f:()=>close(id)}])}
ctxMenu=function(x,y,items){ctx.innerHTML=`<div class="pop" style="left:${x}px;top:${y}px;min-width:180px">${items.map((it,i)=>it==='-'?'<hr>':`<div data-i="${i}" ${it.dis?'class="dis"':''}>${it.b?`<b>${esc(it.t)}</b>`:esc(it.t)}${it.sub?'<span style="margin-left:auto">▶</span>':it.k?`<span style="margin-left:auto;padding-left:24px">${it.k}</span>`:''}</div>`).join('')}</div>`;
 ctx.firstChild.onclick=e=>{const d=e.target.closest('[data-i]');if(!d)return;const it=items[+d.dataset.i];if(it.dis)return;hideCtx();menuOff();it.f&&it.f()}};

/* 메뉴 막대 — 눌러 펼치고, 펼친 채로 옆 메뉴에 올리면 바뀜 */
let menuOn=null;
function menuOff(){if(menuOn){menuOn.s.classList.remove('on');menuOn=null;hideCtx()}}
const MENUS={
 '파일':id=>[String(id).startsWith('ie')?{t:'새 창(W)',k:'Ctrl+N',f:()=>openIE(W[id]?.cur||'www.naver.com')}:{t:'새로 만들기(N)',k:'Ctrl+N',dis:1},{t:'열기(O)...',k:'Ctrl+O',dis:1},{t:'저장(S)',k:'Ctrl+S',dis:1},{t:'다른 이름으로 저장(A)...',dis:1},'-',{t:'인쇄(P)...',k:'Ctrl+P',dis:1},'-',{t:W[id]&&W[id].a.raw?'끝내기(X)':'닫기(C)',f:()=>close(id)}],
 '편집':()=>[{t:'실행 취소(U)',k:'Ctrl+Z',dis:1},'-',{t:'잘라내기(T)',k:'Ctrl+X',dis:1},{t:'복사(C)',k:'Ctrl+C',dis:1},{t:'붙여넣기(P)',k:'Ctrl+V',dis:1},'-',{t:'모두 선택(A)',k:'Ctrl+A',dis:1}],
 '보기':id=>[{t:'도구 모음(T)',sub:1,dis:1},{t:'상태 표시줄(B)',dis:1},'-',{t:'새로 고침(R)',f:()=>{const b=W[id]&&W[id].el.querySelector('.window-body');if(b){b.style.opacity=0;setTimeout(()=>b.style.opacity=1,120)}}}],
 '즐겨찾기':()=>[{t:'즐겨찾기에 추가(A)...',dis:1},{t:'즐겨찾기 구성(O)...',dis:1},'-',{t:'네이버',f:()=>openIE('www.naver.com')},{t:'싸이월드',f:()=>openIE('www.cyworld.com')},{t:'다음',f:()=>openIE('www.daum.net')}],
 '도구':()=>[{t:'네트워크 드라이브 연결(N)...',dis:1},{t:'폴더 옵션(O)...',dis:1}],
 '도움말':id=>[{t:'도움말 항목(H)',dis:1},'-',{t:`${(W[id]?.a.task||W[id]?.a.title||'').replace(/ - .*$/,'')} 정보(A)`,f:()=>dialog(null,{title:'정보',icon:W[id]?.a.icon||'flag',w:360,text:`<b>${esc(W[id]?.a.title||'')}</b><br><br>Microsoft® Windows<br>버전 5.1 (빌드 2600.xpsp1.020828-1920)<br>Copyright © 1981-2001 Microsoft Corporation<br><br>이 제품은 다음 사용자에게 사용이 허가되었습니다:<br>${esc(userName())}`})}],
 '게임':id=>[{t:'새 게임(N)',k:'F2',f:()=>W[id]?.el.querySelector('.face,.smile,[data-new]')?.click()},'-',{t:'초급(B)',dis:1},{t:'중급(I)',dis:1},{t:'고급(E)',dis:1},'-',{t:'끝내기(X)',f:()=>close(id)}]};
const menuItems=(lab,id)=>{const k=lab.replace(/\(.\)$/,'').trim();return (MENUS[k]||(()=>[{t:'옵션(O)...',dis:1},{t:'설정(S)...',dis:1}]))(id)};
function menuShow(s,id){menuOff();s.classList.add('on');menuOn={s,id};const r=rectOf(s);ctxMenu(r.left,r.top+r.height,menuItems(s.textContent,id));menuOn.s=s}
st.addEventListener('click',e=>{const s=e.target.closest('.mb span');if(!s)return;const wEl=s.closest('.window,.rw');const id=Object.keys(W).find(k=>W[k].el===wEl);if(!id)return;if(menuOn&&menuOn.s===s){menuOff();return}menuShow(s,id)});
st.addEventListener('mouseover',e=>{if(!menuOn)return;const s=e.target.closest('.mb span');if(s&&s!==menuOn.s&&s.parentNode===menuOn.s.parentNode)menuShow(s,menuOn.id)});

/* 창 열 때 덧붙이기 — 크기 조절 손잡이 · 최소화 · 작업 표시줄 · 창 메뉴 */
{const _open=open;open=function(id,def){const had=!!W[id];if(!had)busy(450);const wasHidden=had&&W[id].el.style.display==='none';if(wasHidden){unminimize(id);return W[id].el}const el=_open(id,def);if(el&&!had&&W[id])enhance(id);return el}}
function enhance(id){const w=W[id],el=w.el,a=w.a;
 const mn=el.querySelector('[data-a=min]');if(mn)mn.onclick=e=>{e.stopPropagation();minimize(id)};
 w.tk.onclick=()=>{if(el.style.display==='none')unminimize(id);else if(el.classList.contains('top'))minimize(id);else focus(id)};
 w.tk.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();const p=stPt(e);sysMenu(id,p[0],p[1]-150)};
 const mx=el.querySelector('[data-a=max]');if(mx){const f=mx.onclick;mx.onclick=e=>{f(e);el.classList.toggle('max',!!W[id].max)}}
 const tb=el.querySelector('.title-bar');
 if(tb&&!a.raw){const ic=tb.querySelector('.title-bar-text img');let icT=0;
  if(ic){ic.addEventListener('pointerdown',e=>e.stopPropagation());ic.onclick=e=>{e.stopPropagation();const now=Date.now();if(now-icT<400)return close(id);icT=now;focus(id);const r=rectOf(ic);sysMenu(id,r.left,r.top+r.height+4)}}
  tb.addEventListener('contextmenu',e=>{e.preventDefault();e.stopPropagation();focus(id);const p=stPt(e);sysMenu(id,p[0],p[1])})}
 if(a.raw||a.nomax)return;
 ['n','s','e','w','ne','nw','se','sw'].forEach(d=>{const h=document.createElement('i');h.className='rz rz-'+d;el.appendChild(h);
  h.addEventListener('pointerdown',e=>{if(W[id].max)return;e.stopPropagation();e.preventDefault();focus(id);try{h.setPointerCapture(e.pointerId)}catch(_){}const sx=e.clientX,sy=e.clientY,L=el.offsetLeft,T=el.offsetTop,Wd=el.offsetWidth,Ht=el.offsetHeight;const minW=Math.max(180,a.minw||Math.round((a.w||Wd)*.7)),minH=Math.max(120,a.minh||Math.round((a.h||Ht)*.6));
   const mv=ev=>{const dx=(ev.clientX-sx)/S,dy=(ev.clientY-sy)/S;let l=L,t=T,wd=Wd,ht=Ht;
    if(d.includes('e'))wd=Math.max(minW,Wd+dx);if(d.includes('s'))ht=Math.max(minH,Ht+dy);
    if(d.includes('w')){wd=Math.max(minW,Wd-dx);l=L+Wd-wd;if(l<0){l=0;wd=L+Wd}}if(d.includes('n')){ht=Math.max(minH,Ht-dy);t=Math.max(0,T+Ht-ht);ht=T+Ht-t}
    wd=Math.min(wd,DW-l);ht=Math.min(ht,DH-t);
    Object.assign(el.style,{left:l+'px',top:t+'px',width:wd+'px',height:ht+'px'})};
   const up=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up)};h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up)})})}
