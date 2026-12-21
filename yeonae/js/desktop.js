/* 프로그램 표 · 바탕화면 아이콘 · 오른쪽 클릭 · 시작 메뉴 · 부팅 — 목업에서 그대로 옮김 · 차례대로 불러야 함(index.html) */
/* ---------- 프로그램 ---------- */
const APPS={
 comp:{title:'내 컴퓨터',icon:'comp',i16:'comp16',w:660,h:460,x:150,y:40,menu:['파일(F)','편집(E)','보기(V)','즐겨찾기(A)','도구(T)','도움말(H)'],body:()=>`${exBar('comp16','내 컴퓨터')}${exPane([['시스템 작업',['시스템 정보 보기','프로그램 추가/제거','설정 변경']],['기타 위치',['내 네트워크 환경','내 문서','공유 문서','제어판']],['자세히',['<b style="color:#000">내 컴퓨터</b>','시스템 폴더']]],`<h5>이 컴퓨터에 저장된 파일</h5><div class="exg">${fi('folder','공유 문서')}${fi('folder',userName()+'의 문서','','docs')}</div><h5>하드 디스크 드라이브</h5><div class="exg">${fi('drive','로컬 디스크 (C:)','사용 가능 공간: 3.12GB / 37.2GB')}${fi('drive','자료 (D:)','사용 가능 공간: 1.04GB / 39.1GB')}</div><h5>이동식 저장소가 있는 장치</h5><div class="exg">${fi('cd','DVD-RW 드라이브 (E:)')}${fi('drive','이동식 디스크 (F:)','128MB')}</div>`)}<div class="sb">개체 6개</div>`,init:bindOpen},
 docs:{title:'내 문서',icon:'docs',i16:'docs16',w:620,h:420,x:200,y:80,menu:['파일(F)','편집(E)','보기(V)','즐겨찾기(A)','도구(T)','도움말(H)'],body:()=>`${exBar('docs16','C:\\Documents and Settings\\'+userName()+'\\My Documents')}${exPane([['파일 및 폴더 작업',['새 폴더 만들기','이 폴더를 웹에 게시','이 폴더 공유']],['기타 위치',['바탕 화면','공유 문서','내 컴퓨터','내 네트워크 환경']]],`<div class="exg">${fi('pics','내 그림')}${fi('music','내 음악')}${fi('folder','레포트')}${fi('zip','03_새터_MT_사진.zip','알집 파일 · 2.31MB','zip')}${fi('txt','메모.txt','텍스트 문서 · 1KB','note')}${fi('hwp','자료구조_과제1.hwp','한글 문서','hwp')}${fi('mp3','벨소리_편집.mp3','MP3 형식 사운드','amp')}${fi('exe','소리바다_설치.exe','응용 프로그램','soriba')}</div>`)}<div class="sb">개체 8개</div>`,init:bindOpen},
 trash:{title:'휴지통',icon:'trash32',i16:'trash',w:560,h:300,x:260,y:140,menu:['파일(F)','편집(E)','보기(V)','즐겨찾기(A)','도구(T)','도움말(H)'],body:()=>`<div class="lst"><table><tr><th>이름</th><th>원래 위치</th><th>삭제한 날짜</th><th>크기</th></tr>${[['hwp','레포트_진짜최종_수정.hwp','C:\\...\\My Documents\\레포트','2003-12-15 오후 8:44','48KB'],['folder16','새 폴더 (3)','C:\\...\\바탕 화면','2004-02-20 오후 3:02','0KB'],['jpg','증명사진_보정.jpg','C:\\...\\내 그림','2004-02-11 오후 6:31','220KB'],['exe','이모티콘팩_무료.exe','C:\\Download','2004-02-28 오후 10:15','1.2MB']].map(r=>`<tr><td>${img(r[0])}${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</table></div><div class="sb">개체 4개</div>`},
 msn:{title:'MSN Messenger',icon:'msn',w:250,h:560,x:752,y:12,minw:250,minh:440,menu:['파일(F)','대화 상대(C)','작업(A)','도구(T)','도움말(H)'],body:msnBody,init:msnInit},
 amp:{icon:'amp',title:'Winamp',w:275,x:690,y:300,raw:true,body:()=>AMP_BODY(),init:ampInit},
 zip:{title:'알집 - 03_새터_MT_사진.zip',task:'03_새터_MT_사진.zip',icon:'zip',w:540,h:340,x:250,y:150,menu:['파일(F)','작업(A)','보기(V)','옵션(O)','도움말(H)'],body:()=>`<div class="tb2"><span>${img('zip')}압축</span><span class="unz"><b>${img('folder')}풀기</b></span><span>${img('txt')}새로 만들기</span><span>${img('search')}검사</span></div><div class="lst"><table><tr><th>이름</th><th>크기</th><th>날짜</th><th>암호</th></tr>${ZIPF.map(([n,s])=>`<tr><td>${img(n.endsWith('.txt')?'txt':n.endsWith('.avi')?'media':'jpg')}${n}</td><td>${s}</td><td>2003-04-05</td><td>●</td></tr>`).join('')}</table></div><div class="sb">파일 8개 · 암호 걸림</div>`,init:zipInit},
 hwp:{title:'자료구조_과제1.hwp - 한글',task:'자료구조_과제1 - 한글',icon:'hwp',w:700,h:540,minw:420,minh:340,x:160,y:30,menu:['파일(F)','편집(E)','보기(U)','입력(D)','모양(J)','도구(K)','표(Q)','창(W)','도움말(H)'],body:()=>`<div class="hw-tb"></div><div class="hw-ru"></div><div class="hw-mid"><div class="hw-vr"></div><div class="hwp"><div class="pg" contenteditable="true" spellcheck="false"><p style="text-align:center;font-size:17px"><b>자료구조 과제 1 — 연결 리스트 구현 보고서</b></p><p style="text-align:right">컴퓨터공학과 2학년 ${esc(userName())}</p><p>1. 목적</p><p>&nbsp;&nbsp;단일 연결 리스트의 삽입 · 삭제 · 탐색을 C로 구현하고 배열과 비교한다.</p><p>2. 구현</p><p>&nbsp;&nbsp;노드는 값과 다음 노드를 가리키는 포인터로 이루어진다. 삭제할 때는 이전 노드의 포인터를 따로 들고 가며 next 를 바꿔 준다.</p><p>3. 결과</p><p>&nbsp;&nbsp;(아직 못 씀 — 금요일까지)</p></div></div></div><div class="hw-bot"><span>자료구조_과제1</span></div>`}, /* 한글 2004 — 도구줄 · 눈금자 · 상태줄은 옛 실행 화면에서 잘라 씀(대표님 12-22 고증) */
 note:{title:'메모.txt - 메모장',task:'메모.txt - 메모장',icon:'note',i16:'note16',w:440,h:330,x:300,y:120,menu:['파일(F)','편집(E)','서식(O)','보기(V)','도움말(H)'],body:()=>`<textarea class="np" spellcheck="false">3월 할 일

- 수강 정정 (토요일까지!!) 교양 하나 더
- 자료구조 교재 사기 (도현이한테 중고)
- 성훈이 입대 송별회 날짜
- 주말 알바 구하기 (PC방?)

작년 새터 MT 사진 압축 비번 = 새터 간 날 (4월)
싸이 비번 바꾸기 — 예전 거 도현이가 앎 ㅡㅡ</textarea>`},
 paint:{title:'제목 없음 - 그림판',task:'제목 없음 - 그림판',icon:'paint',i16:'paint16',w:580,h:460,x:230,y:60,menu:['파일(F)','편집(E)','보기(V)','이미지(I)','색(C)','도움말(H)'],body:()=>`<div class="pt"><div class="ptool">${[['pen','✎'],['br','▮'],['er','▭'],['fill','◪'],['spray','⁂'],['','A'],['','╱'],['','□']].map(([t,s],i)=>`<span data-t="${t}" class="${i?'':'on'}">${s}</span>`).join('')}</div><div class="pcv"><canvas width="480" height="310"></canvas></div></div><div class="pal"><i class="cur" style="background:#000"></i>${PAL.map(c=>`<i data-c="${c}" style="background:${c}"></i>`).join('')}</div><div class="sb">도움말을 보려면 [도움말] 메뉴에서 [도움말 항목]을 클릭하십시오.</div>`,init:paintInit},
 mine:{title:'지뢰 찾기',icon:'mine',w:178,x:420,y:180,nomax:true,menu:['게임(G)','도움말(H)'],body:()=>`<div class="ms"><div class="mtop"><span class="led cnt"></span><button class="face"><img src="${MS}smile.png" alt=""></button><span class="led tm"></span></div><div class="mg"></div></div>`,init:mineInit},
 type:{title:'한컴 타자연습',icon:'type',w:800,x:110,y:40,raw:true,nomax:true,body:()=>`<div class="tj"><div class="title-bar tj-tb"></div><span class="tj-x" data-a="min" style="left:762px" title="최소화"></span><span class="tj-x" data-a="x" style="left:779px" title="닫기"></span>
 <div class="tj-menu"><div class="tj-name"></div>${[['자리',196],['낱말',246],['짧은',296],['긴',346],['놀이',396],['환경',446],['끝',496]].map(([k,y])=>`<span class="tj-mi" data-m="${k}" style="top:${y}px"></span>`).join('')}</div>
 <div class="tj-long" style="display:none"><span class="tj-home" title="처음 화면"></span><div class="tj-nm"></div><div class="tj-rows"></div><div class="tj-time">00:00</div><div class="tj-st"></div></div></div>`,init:typeInit}, /* 한컴 타자연습(한글 2004 에 딸림) — 옛 실행 화면 두 장 위에 칸만 얹음(대표님 12-22 고증) */
 calc:{title:'계산기',icon:'calc',i16:'calc16',w:260,x:520,y:200,nomax:true,menu:['편집(E)','보기(V)','도움말(H)'],body:()=>`<div class="calc"><div class="d">0</div><div style="display:flex;gap:4px;justify-content:flex-end"><button data-k="BS" style="min-width:0;color:#c00">Backspace</button><button style="min-width:0;color:#c00" data-k="CE">CE</button><button style="min-width:0;color:#c00" data-k="C">C</button></div><div class="k">${['7','8','9','/','sqrt','4','5','6','*','%','1','2','3','-','1/x','0','±','.','+','='].map(k=>`<button data-k="${k}" class="${/[\/*\-+=]/.test(k)?'r':''}">${k}</button>`).join('')}</div></div>`,init:calcInit},
 cmd:{title:'명령 프롬프트',icon:'cmd',w:620,h:380,x:180,y:150,body:()=>`<div class="cmd"></div>`,init:cmdInit},
 gom:{title:'곰플레이어',icon:'gom',w:480,x:300,y:150,raw:true,nomax:true,body:()=>`<div class="gm"><div class="title-bar gm-tb">${img('gom','class="gm-ic"')}<b>GOM PLAYER</b><span class="gm-bt"><i>::</i><i data-a="min">_</i><i>□</i><i data-a="x">×</i></span></div><div class="gm-v"><div class="gm-logo"><span class="gm-g">G</span><span class="gm-o"></span><span class="gm-g">M</span><small>www.ipeg.co.kr</small></div></div><div class="gm-c"><div class="gm-seek"></div><span class="gm-play">▶</span><span class="gm-s gm-s1">■</span><span class="gm-s gm-s2">≡</span><div class="gm-time"><span>READY</span> 00:00:00 / 00:00:00</div><div class="gm-r"><i>1:1</i><i>2:1</i><i>전체</i></div><div class="gm-r2"><i>재생목록</i><i>자막</i><label><input type="checkbox" id="gmsub"> 자막보이기</label></div><div class="gm-vol"><i></i></div></div></div>`}, /* 곰플레이어 초기판 — 2004-09 보도 사진 생김새(은색 자체 스킨 · 검은 화면 · GOM 로고 · 큰 둥근 재생 단추 · 대표님 12-22 고증) */
};
const OPEN={comp:()=>open('comp'),docs:()=>open('docs'),trash:()=>open('trash'),ie:()=>openIE(),msn:()=>open('msn'),amp:()=>open('amp'),gom:()=>open('gom'),zip:()=>open('zip'),hwp:()=>open('hwp'),note:()=>open('note'),paint:()=>open('paint'),mine:()=>open('mine'),type:()=>open('type'),calc:()=>open('calc'),cmd:()=>open('cmd'),run:openRun,disp:openDisp,v3:()=>showV3(true),
 soriba:()=>crash('소리바다_설치.exe'),sol:()=>crash('카드놀이'),wordpad:()=>crash('워드패드'),oe:()=>crash('Outlook Express'),wmp:()=>crash('Windows Media Player')};

/* ---------- 바탕화면 아이콘 ---------- */
const DESK=[['comp','내 컴퓨터'],['docs','내 문서'],['trash32','휴지통','trash'],['net','내 네트워크 환경','comp'],['ie','Internet Explorer'],['msn','MSN Messenger'],['amp','Winamp'],['gom','곰플레이어'],['zip','03_새터_MT_사진.zip'],['hwp','자료구조_과제1.hwp'],['txt','메모.txt','note'],['type','한컴 타자연습'],['v3','V3Pro 2004','v3']];
const icons=document.getElementById('icons');
const pos={};DESK.forEach((d,i)=>{pos[i]=[6+Math.floor(i/9)*80,6+(i%9)*78]});
function drawIcons(){icons.innerHTML=DESK.map(([k,n,o],i)=>`<div class="ic" data-i="${i}" data-o="${o||k}" style="left:${pos[i][0]}px;top:${pos[i][1]}px">${img(k)}<span>${esc(n)}</span></div>`).join('')}
drawIcons();

/* ---------- 오른쪽 클릭 메뉴 ---------- */
const ctx=document.getElementById('ctx');
function hideCtx(){ctx.innerHTML=''}
function ctxMenu(x,y,items){ctx.innerHTML=`<div class="pop" style="left:${x}px;top:${y}px;min-width:180px">${items.map((it,i)=>it==='-'?'<hr>':`<div data-i="${i}" ${it.dis?'style="color:#aaa"':''}>${it.b?`<b>${esc(it.t)}</b>`:esc(it.t)}${it.sub?'<span style="margin-left:auto">▶</span>':''}</div>`).join('')}</div>`;
 ctx.firstChild.onclick=e=>{const d=e.target.closest('[data-i]');if(!d)return;const it=items[+d.dataset.i];if(it.dis)return;hideCtx();it.f&&it.f()}}
st.addEventListener('contextmenu',e=>{e.preventDefault();if(e.target.closest('.window,.rw,#bar,#sm,#scrn'))return;const r=st.getBoundingClientRect();const x=Math.min(830,(e.clientX-r.left)/S),y=Math.min(520,(e.clientY-r.top)/S);
 const ic=e.target.closest('.ic');
 if(ic){const i=+ic.dataset.i;ctxMenu(x,y,[{t:'열기(O)',b:1,f:()=>ic.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))},'-',{t:'보내기(N)',sub:1,dis:1},'-',{t:'잘라내기(T)',dis:1},{t:'복사(C)',dis:1},'-',{t:'바로 가기 만들기(S)',dis:1},{t:'삭제(D)',dis:isSys(i),f:()=>askDelete([i])},{t:'이름 바꾸기(M)',f:()=>rename(i)},'-',{t:'속성(R)',f:()=>dialog(null,{title:`${DESK[i][1]} 등록 정보`,icon:DESK[i][0],text:`<b>${esc(DESK[i][1])}</b><br><br>만든 날짜: 2003년 3월 3일 월요일<br>수정한 날짜: 2004년 3월 1일 월요일`})}]);return}
 ctxMenu(x,y,[{t:'아이콘 정렬 기준(I)',sub:1,f:()=>{live().forEach((i,n)=>{pos[i]=cell(Math.floor(n/ROWS),n%ROWS)});drawIcons()}},{t:'새로 고침(E)',f:()=>{icons.style.opacity=0;setTimeout(()=>icons.style.opacity=1,120)}},'-',{t:'붙여넣기(P)',dis:1},{t:'바로 가기 붙여넣기(S)',dis:1},'-',{t:'새로 만들기(W) ▸ 폴더(F)',f:()=>newItem('folder','새 폴더')},{t:'새로 만들기(W) ▸ 텍스트 문서',f:()=>newItem('txt','새 텍스트 문서.txt')},'-',{t:'속성(R)',f:openDisp}])});
function newItem(ic,n){let name=n,k=2;while(DESK.some(d=>d[1]===name))name=n.replace(/(\.txt)?$/,` (${k++})$1`);DESK.push([ic,name,ic==='txt'?'note':'docs']);const i=DESK.length-1;let s=0;while(Object.values(pos).some(p=>p[0]===6+Math.floor(s/9)*80&&p[1]===6+(s%9)*78))s++;pos[i]=[6+Math.floor(s/9)*80,6+(s%9)*78];drawIcons();rename(i)}
function rename(i){const c=icons.querySelector(`[data-i="${i}"] span`);const inp=document.createElement('input');inp.value=DESK[i][1];c.replaceWith(inp);inp.focus();inp.select();let done=false;const fin=()=>{if(done)return;done=true;DESK[i][1]=inp.value.trim()||DESK[i][1];drawIcons()};inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)fin()};inp.onblur=fin}

/* ---------- 시작 메뉴 ---------- */
const sm=document.getElementById('sm'),startB=document.getElementById('start');
startB.innerHTML=`${img('flag')}시작`;
const ALLP=[['ie','Internet Explorer','ie'],['mail','Outlook Express','oe'],['msn','MSN Messenger','msn'],['media','Windows Media Player','wmp'],['amp','Winamp','amp'],['gom','곰플레이어','gom'],['zip','알집','zip'],['type','한컴 타자연습','type'],['v3','V3Pro 2004','v3']];
const ACC=[['calc','계산기','calc'],['cmd','명령 프롬프트','cmd'],['note','메모장','note'],['paint','그림판','paint'],['txt','워드패드','wordpad']];
const GAMES=[['sol','카드놀이','sol'],['free','프리셀','sol'],['spider','스파이더 카드놀이','sol'],['hearts','하트','sol'],['mine','지뢰 찾기','mine'],['pin','핀볼','sol'],['earth','인터넷 리버시','sol']];
const subList=a=>a.map(([k,n,o])=>`<div class="mi" data-o="${o}">${img(k)}<span>${n}</span></div>`).join('');
sm.innerHTML=`<div id="smh">${img('user')}<span id="smhn">${esc(userName())}</span></div><div id="smb"><div id="sml">
 <div class="mi" data-o="ie">${img('ie')}<div><b>인터넷</b><small>Internet Explorer</small></div></div>
 <div class="mi" data-o="oe">${img('mail')}<div><b>전자 메일</b><small>Outlook Express</small></div></div><div class="sep"></div>
 ${subList([['msn','MSN Messenger','msn'],['amp','Winamp','amp'],['paint','그림판','paint'],['mine','지뢰 찾기','mine'],['type','한컴 타자연습','type'],['hwp','한글 2004','hwp']])}
 <div class="sep"></div><div class="mi" id="allp"><span>모든 프로그램(P)</span> <span style="background:#2f9e2f;color:#fff;border-radius:3px;padding:0 4px">▶</span></div></div>
 <div id="smr">${[['docs','내 문서','docs'],['recent','내 최근 문서(D)  ▸',''],['pics','내 그림','docs'],['music','내 음악','docs'],['comp','내 컴퓨터','comp'],['net','내 네트워크 환경','comp']].map(([k,n,o])=>`<div class="mi b" ${o?`data-o="${o}"`:''}>${img(k)}<span>${n}</span></div>`).join('')}<div class="sep"></div>${[['ctrl','제어판(C)','disp'],['defprog','기본 프로그램 설정',''],['printer','프린터 및 팩스','']].map(([k,n,o])=>`<div class="mi" ${o?`data-o="${o}"`:''}>${img(k)}<span>${n}</span></div>`).join('')}<div class="sep"></div>${[['help','도움말 및 지원(H)',''],['search','검색(S)',''],['run','실행(R)...','run']].map(([k,n,o])=>`<div class="mi" ${o?`data-o="${o}"`:''}>${img(k)}<span>${n}</span></div>`).join('')}</div></div>
 <div id="smf"><span id="lo">${img('logoff')}로그오프(L)</span><span id="pw">${img('power')}컴퓨터 끄기(U)</span></div>
 <div class="sub" id="sub1" style="left:186px;bottom:70px"><div class="mi" data-s="sub2">${img('folder')}<span>보조프로그램</span><span class="ar">▶</span></div><div class="mi" data-s="sub3">${img('folder')}<span>게임</span><span class="ar">▶</span></div><div class="mi" data-s="sub4">${img('folder')}<span>한글과컴퓨터</span><span class="ar">▶</span></div><div class="sep"></div>${subList(ALLP)}</div>
 <div class="sub" id="sub2" style="left:390px;bottom:330px">${subList(ACC)}</div>
 <div class="sub" id="sub3" style="left:390px;bottom:250px">${subList(GAMES)}</div>
 <div class="sub" id="sub4" style="left:390px;bottom:330px">${subList([['hwp','한글 2004','hwp']])}</div>`;
function closeSM(){sm.classList.remove('on');startB.classList.remove('on');$$('.sub').forEach(s=>s.classList.remove('on'))}
startB.onclick=e=>{e.stopPropagation();const on=!sm.classList.contains('on');closeSM();sm.classList.toggle('on',on);startB.classList.toggle('on',on)};
const subOpen=id=>{['sub2','sub3','sub4'].forEach(s=>document.getElementById(s).classList.toggle('on',s===id))};
$('#allp').onmouseenter=()=>$('#sub1').classList.add('on');$('#allp').onclick=()=>$('#sub1').classList.toggle('on');
$$('[data-s]').forEach(m=>{m.onmouseenter=()=>subOpen(m.dataset.s);m.onclick=()=>subOpen(m.dataset.s)});
$('#sub1').addEventListener('mouseover',e=>{const m=e.target.closest('.mi');if(m&&!m.dataset.s)subOpen('')});
$('#sml').onmouseover=e=>{if(!e.target.closest('#allp')){$$('.sub').forEach(s=>s.classList.remove('on'))}};
sm.addEventListener('click',e=>{const m=e.target.closest('[data-o]');if(m&&m.dataset.o){closeSM();launch(m.dataset.o)}});
st.addEventListener('pointerdown',e=>{if(!e.target.closest('#sm,#start'))closeSM();if(!e.target.closest('#ctx'))hideCtx()});

/* ---------- 컴퓨터 끄기 · 로그오프 ---------- */
document.getElementById('pw').onclick=()=>{closeSM();scrn.className='on dim';scrn.innerHTML=`<div class="offd"><h3>시스템 종료 ${img('flag','style="width:26px"')}</h3><div class="ob"><span data-o="s"><i style="background:#e9b52a">☾</i>대기 모드(S)</span><span data-o="o"><i style="background:#d9442b">⏻</i>끄기(U)</span><span data-o="r"><i style="background:#3c9a3c">↻</i>다시 시작(R)</span></div><div class="of"><button data-o="c">취소</button></div></div>`};
document.getElementById('lo').onclick=()=>{closeSM();scrn.className='on dim';scrn.innerHTML=`<div class="offd"><h3>Windows 로그오프 ${img('flag','style="width:26px"')}</h3><div class="ob"><span data-o="sw"><i style="background:#3c9a3c">⇆</i>사용자 전환(S)</span><span data-o="lo"><i style="background:#e9b52a">⎋</i>로그오프(L)</span></div><div class="of"><button data-o="c">취소(C)</button></div></div>`};
scrn.addEventListener('click',e=>{if(scrn.classList.contains('dead')){if(scrn.dataset.k==='s'){scrn.className='';scrn.innerHTML=''}else boot();return}const o=e.target.closest('[data-o]');if(!o||!scrn.classList.contains('dim'))return;const k=o.dataset.o;
 if(k==='c'){scrn.className='';scrn.innerHTML='';return}
 if(k==='s'){scrn.className='on dead';scrn.dataset.k='s';scrn.innerHTML='대기 모드 — 누르면 깨어납니다';return}
 Object.keys(W).forEach(close);snd.bye(k);if(typeof onPowerOff==='function')onPowerOff(k);
 if(k==='lo'||k==='sw'){welcome();return}
 scrn.className='on dead';scrn.dataset.k=k;scrn.innerHTML='Windows를 종료하는 중입니다...';setTimeout(()=>{if(scrn.classList.contains('dead'))k==='r'?boot():scrn.innerHTML=(window.NIGHT||'누르면 다시 켭니다')},2000)});

/* ---------- 부팅 · 환영 화면 ---------- */
function boot(){if(sessionStorage.getItem('yeonae_fresh')){sessionStorage.removeItem('yeonae_fresh');window.__booted=1;scrn.className='on boot';scrn.innerHTML='';setTimeout(()=>oobe(),400);return}
 scrn.className='on boot';scrn.dataset.k='';scrn.innerHTML=`<div class="bootl"><div class="lg">${img('flag')}<div><small>Microsoft®</small>Windows<sup style="font-size:20px">xp</sup></div></div><div class="bar3"><i></i></div></div><div class="bootf"><span>Copyright © Microsoft Corporation</span><span>Microsoft®</span></div>`;
 /* 켤 때 — 저장이 있으면 아래에 작게 '이어서 하기' · 누르면 이어서, 안 누르면 처음부터(이름 정하기부터) · 대표님 12-22 */
 /* 하루를 끝내고 다시 켤 때(두 번째부터)는 묻지 않고 바로 환영 화면 */
 if(window.__booted){setTimeout(()=>USER?welcome():oobe(),2600);return}window.__booted=1;
 const sv=(()=>{try{return JSON.parse(localStorage.getItem('yeonae_save')||'null')}catch(_){return null}})();
 if(!sv){setTimeout(()=>oobe(),2600);return}
 const d=new Date(2004,2,2+(sv.day||0)),cont=document.createElement('button');cont.className='bootc';cont.innerHTML=`이어서 하기 ▶ <small>${d.getMonth()+1}월 ${d.getDate()}일(${'일월화수목금토'[d.getDay()]}) 밤부터</small>`;scrn.appendChild(cont);
 let go=false;cont.onclick=e=>{e.stopPropagation();go=true;cont.remove();welcome()};
 setTimeout(()=>{if(go||!scrn.classList.contains('boot'))return;try{localStorage.setItem('yeonae_save_prev',localStorage.getItem('yeonae_save'));localStorage.removeItem('yeonae_save');sessionStorage.setItem('yeonae_fresh','1')}catch(_){}location.reload()},6000)}
function welcome(){scrn.className='on welcome';scrn.innerHTML=`<div class="wl"><div class="top"></div><div class="mid"><div class="lft"><div class="lg">${img('flag')}Windows<sup style="font-size:16px">xp</sup></div><p>시작하려면 사용자 이름을 클릭하십시오.</p></div><div class="rgt"><div class="utile">${img('user')}<div>${esc(userName())}<small>&nbsp;</small></div></div></div></div><div class="bot"><span>${img('power')}컴퓨터 끄기</span><span style="font-size:11px;max-width:300px;text-align:right">로그온한 후 사용자 계정을 추가하거나 변경할 수 있습니다. 제어판에서 사용자 계정을 클릭하십시오.</span></div></div>`;
 scrn.querySelector('.utile').onclick=()=>{ac();scrn.querySelector('.utile small').textContent='설정을 로드하는 중...';setTimeout(()=>{scrn.querySelector('.utile small').textContent='개인 설정을 적용하는 중...'},1500);setTimeout(()=>{scrn.className='';scrn.innerHTML='';icons.style.visibility='hidden';document.getElementById('bar').style.visibility='hidden';st.classList.add('busy');setTimeout(()=>{document.getElementById('bar').style.visibility=''},500);snd.start();setTimeout(()=>{icons.style.visibility='';const t=[...document.querySelectorAll('#tray img')];t.forEach(x=>x.style.visibility='hidden');t.forEach((x,i)=>setTimeout(()=>x.style.visibility='',400+i*450));setTimeout(()=>st.classList.remove('busy'),400+t.length*450)},1400);startTimers()},3000)}}
let timersOn=false;
function startTimers(){if(timersOn)return;timersOn=true;
 setTimeout(()=>{toast.classList.add('on');snd.ding();setTimeout(()=>toast.classList.remove('on'),7000)},4000);
 setTimeout(()=>{bal.innerHTML=`<b>${img('usb')}새 하드웨어 발견</b>USB 대용량 저장 장치`;bal.classList.add('on');snd.hw&&snd.hw();setTimeout(()=>bal.classList.remove('on'),6000)},16000);
 setTimeout(()=>showV3(false),50000)}

/* ---------- 작업 표시줄 ---------- */
document.getElementById('ql').innerHTML=`<span class="bare" data-o="ie" title="Internet Explorer 시작">${img('ie16')}</span><span class="bare" data-o="desk" title="바탕 화면 보기">${img('comp16')}</span><span class="bare" data-o="msn" title="MSN Messenger">${img('msn')}</span>`;
document.getElementById('ql').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;if(b.dataset.o==='desk'){for(const k in W){W[k].el.style.display='none';W[k].tk.classList.remove('on')}}else launch(b.dataset.o)});
const tray=document.getElementById('tray');
tray.innerHTML=`<span class="ti"><img id="trmsn" src="${stat('on')}" title="MSN Messenger - 온라인" data-o="msn"><img src="${SV.v3}" title="V3Pro 2004 실시간 감시" data-o="v3"><img src="${A+P.sound}" title="볼륨"></span><span id="clock"></span>`;
tray.addEventListener('dblclick',e=>{const s=e.target.closest('[data-o]');if(s)OPEN[s.dataset.o]()});
const T0=new Date(2004,2,2,19,0).getTime(),R0=Date.now();
const clock=document.getElementById('clock');
function tick(){const d=new Date(typeof gameNow==='function'?gameNow():T0+(Date.now()-R0));const h=d.getHours();const p2=n=>String(n).padStart(2,'0');clock.textContent=`${d.getMonth()+1}월 ${d.getDate()}일(${'일월화수목금토'[d.getDay()]}) ${h<12?'오전':'오후'} ${h%12||12}:${p2(d.getMinutes())}`;clock.title=`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`}
tick();setInterval(tick,5000);

/* ---------- 알림 ---------- */
const toast=document.getElementById('toast'),bal=document.getElementById('bal'),v3=document.getElementById('v3');
toast.innerHTML=`<div class="th">${img('msn')}<span style="flex:1">MSN Messenger</span><span>×</span></div><div class="tc">${img('msn')}<div><b>${esc(BUD[0].n)}</b> 님이<br>로그인했습니다.<br><a>대화하기</a></div></div>`;
toast.onclick=e=>{toast.classList.remove('on');if(e.target.tagName==='A'){open('msn');openChat(0)}};
bal.onclick=()=>bal.classList.remove('on');
function showV3(manual){v3.innerHTML=manual?`<div class="th"><img src="${SV.v3}" alt=""><span style="flex:1">V3Pro 2004 - 실시간 감시</span><span data-x>×</span></div><div class="tc"><b style="color:#1f5fbf">실시간 감시가 켜져 있습니다.</b><div>엔진 버전: 2004.03.01.00<br>마지막 검사: 2004-03-01 오후 9:02</div><div style="display:flex;justify-content:flex-end"><button data-x>확인</button></div></div>`:`<div class="th"><img src="${SV.v3}" alt=""><span style="flex:1">V3Pro 2004 - 실시간 감시</span><span data-x>×</span></div><div class="tc"><b>바이러스가 발견되었습니다!</b><div>파일: C:\\Download\\이모티콘팩_무료.exe<br>진단명: Win32/Netsky.worm</div><div style="display:flex;gap:6px;justify-content:flex-end"><button data-x>치료하기</button><button data-x>무시</button></div></div>`;v3.classList.add('on');if(!manual)snd.err()}
v3.addEventListener('click',e=>{if(e.target.closest('[data-x]'))v3.classList.remove('on')});

boot();
st.addEventListener('pointerdown',()=>ac(),{capture:true,once:true});
