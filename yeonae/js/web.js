/* 인터넷 · 미니홈피 — 목업에서 그대로 옮김 · 차례대로 불러야 함(index.html) */
/* ---------- 인터넷 (그 시절 사이트를 흉내 낸 가짜 웹) ---------- */
const NEWS=['개강 맞은 대학가… 하숙 · 원룸 구하기 \'전쟁\'','\'태극기 휘날리며\' 관객 1천만 눈앞','휴대폰 카메라 화소 경쟁 \'130만 화소\' 시대','미니홈피 열풍… \'싸이질\' 신조어까지','MP3 플레이어 판매 급증, 가격은 20만원대','새 학기 노트북 · PC 판매 성수기'];
const RANK=['수강 정정','태극기 휘날리며','미니홈피 배경음악','개강 파티','도토리 충전','토익 점수','원룸 시세','휴대폰 벨소리','스타크래프트','MT 장소'];
const KIN=[['자료구조 연결 리스트 질문이요 ㅠㅠ 내공 50 걸어요','C로 연결 리스트 삭제 함수 어떻게 짜요?? 급해요!!','이전 노드 포인터를 따로 들고 가면서 next 를 바꿔 주면 됩니다. 채택 부탁해요 ^^'],['미니홈피 배경음악 공짜로 듣는 법 있나요?','도토리 없이 BGM 듣는 법 알려주세요','도토리로 사야 해요~ 대신 친구 홈피에 놀러가서 들으면 돼요 ㅋㅋ'],['스타크래프트 테란 빌드 추천좀요','친구한테 맨날 져요 ㅠ','배럭 → 가스 → 팩토리 순서로 해보세요. 연습이 답입니다!']];
const PAGES={
 'www.naver.com':()=>({t:'네이버 :: 나의 경쟁력, 네이버',h:`<div class="w"><div class="nv-top"><span class="nv-logo">NAVER</span><div class="nv-sch"><input class="q" value=""><b class="sbtn">검색</b></div><span style="color:#666">통합검색 | 지식iN | 블로그 | 이미지</span></div>
 <div class="nv-menu">${['메일','카페','블로그','지식iN','쇼핑','뉴스','증권','부동산','지도','영화','뮤직','책','만화','게임','쥬니버'].map(m=>`<a data-go="${m==='지식iN'?'kin.naver.com':m==='게임'?'www.hangame.com':m==='뉴스'?'news.naver.com':m==='카페'?'cafe.daum.net':'www.naver.com/'+m}">${m}</a>`).join('')}</div>
 <div class="cols"><div class="col"><div class="box"><h4>뉴스 <span>2004.03.02 (화)</span></h4><ul>${NEWS.map(n=>`<li><a data-go="news.naver.com">${esc(n)}</a></li>`).join('')}</ul></div>
 <div class="box"><h4>지식iN — 지금 답변을 기다리는 질문</h4><ul>${KIN.map((k,i)=>`<li><a data-go="kin.naver.com/${i}">${esc(k[0])}</a></li>`).join('')}</ul></div></div>
 <div class="col" style="flex:.6"><div class="box"><h4>${esc(userName())}님 환영합니다</h4><ul style="list-style:none;padding-left:8px"><li>메일 <b style="color:#e8541e">3</b> · 쪽지 1 · 카페 2</li><li><a data-go="www.cyworld.com">내 싸이월드 가기</a></li></ul></div>
 <div class="box rank"><h4>인기 검색어</h4><ul>${RANK.map((r,i)=>`<li><b>${i+1}</b><a data-q="${esc(r)}">${esc(r)}</a></li>`).join('')}</ul></div>
 <div class="box"><h4>오늘의 날씨</h4><ul style="list-style:none;padding-left:8px"><li>서울 비 23~27℃</li></ul></div></div></div>
 <div style="text-align:center;color:#999;padding:14px;border-top:1px solid #eee;margin-top:6px">회사소개 · 광고안내 · 이용약관 · 개인정보보호정책 · 고객센터</div></div>`}),
 'search.naver.com':q=>({t:`네이버 통합검색 - ${q}`,h:`<div class="w"><div class="nv-top"><span class="nv-logo" data-go="www.naver.com" style="cursor:pointer">NAVER</span><div class="nv-sch"><input class="q" value="${esc(q)}"><b class="sbtn">검색</b></div></div>
 <div class="res"><p style="color:#666">'<b>${esc(q)}</b>'에 대한 검색 결과입니다.</p><h3>지식iN</h3>${KIN.map((k,i)=>`<p><a data-go="kin.naver.com/${i}">Q. ${esc(k[0])}</a><br>${esc(k[1])}<br><small>kin.naver.com · 답변 ${2+i}개</small></p>`).join('')}
 <h3>사이트</h3><p><a data-go="www.cyworld.com">싸이월드 — 사이좋은 사람들</a><br><small>www.cyworld.com</small></p><p><a data-go="www.hangame.com">한게임 — 즐거운 게임 세상</a><br><small>www.hangame.com</small></p><p><a data-go="www.${esc(q.replace(/\s/g,''))}.co.kr">${esc(q)} 홈페이지</a><br><small>www.${esc(q.replace(/\s/g,''))}.co.kr</small></p>
 <h3>뉴스</h3>${NEWS.slice(0,3).map((n,i)=>`<p><a data-go="news.naver.com">${esc(n)}</a><br><small>2004.03.0${i+1}</small></p>`).join('')}</div></div>`}),
 'kin.naver.com':(q,path)=>{const k=KIN[+path||0]||KIN[0];return{t:'네이버 지식iN',h:`<div class="w"><div class="nv-top"><span class="nv-logo" data-go="www.naver.com" style="cursor:pointer">NAVER</span><b style="font-size:20px;color:#1fb30f">지식iN</b></div><div class="res"><h3>Q. ${esc(k[0])}</h3><p>${esc(k[1])}</p><p style="color:#999">질문자: 컴공새내기 · 2004.03.01 · 조회 132</p><h3>A. 답변</h3><p>${esc(k[2])}</p><p style="color:#999">답변자: 지식인짱 · 채택률 87%</p><p><a data-go="www.naver.com">← 네이버 홈으로</a></p></div></div>`}},
 'www.daum.net':()=>({t:'Daum - 우리들의 즐거운 인터넷',h:`<div class="w"><div class="nv-top" style="border-color:#2a5fc7"><span class="dm-logo"><i style="color:#2a5fc7">D</i><i style="color:#e8341a">a</i><i style="color:#f6b600">u</i><i style="color:#2a5fc7">m</i></span><div class="nv-sch" style="border-color:#2a5fc7"><input class="q"><b class="sbtn" style="background:#2a5fc7">검색</b></div></div><div class="nv-menu"><a data-go="www.hanmail.net">한메일</a><a data-go="cafe.daum.net">카페</a><a>플래닛</a><a>검색</a><a>뉴스</a><a>쇼핑</a><a>게임</a></div><div class="cols"><div class="col"><div class="box"><h4 style="color:#2a5fc7">카페 — 내가 가입한 카페</h4><ul><li><a data-go="cafe.daum.net">컴공 03학번 동기 카페</a></li><li><a data-go="cafe.daum.net/film0401">영화의 이해 04-1 (01분반)</a></li><li><a data-go="cafe.daum.net">스타크래프트 초보 모임</a></li></ul></div></div><div class="col"><div class="box"><h4 style="color:#2a5fc7">한메일</h4><ul><li><a data-go="www.hanmail.net">한메일 가기</a></li><li>[광고] 새 학기 노트북 특가!!</li></ul></div></div></div></div>`}),
 'cafe.daum.net':(q,path)=>path&&typeof cafePage==='function'?cafePage(path):({t:'컴공 03학번 동기 카페 - Daum 카페',h:`<div class="w"><div style="background:#e6efff;border:1px solid #9bb5e8;padding:10px"><b style="font-size:18px;color:#2a5fc7">컴공 03학번 동기 카페</b><div style="color:#666">회원 61명 · 매니저: 과대표</div></div><div class="res"><h3>자유게시판</h3>${['수강 정정 영화의 이해 자리 남았냐?','개강총회 금요일 7시 학생회관!','자료구조 교재 중고로 파실 분~','성훈이 입대 송별회 날짜 정하자','03 새터 사진 아직 안 올린 사람 ㅡㅡ'].map((t,i)=>`<p>${61-i}. <a>${esc(t)}</a> <span style="color:#999">[${3+i}]</span></p>`).join('')}</div></div>`}),
 'www.cyworld.com':(q,path)=>(path&&HOMPY[path]&&setTimeout(()=>openHompy(path),60),{t:'싸이월드 - 사이좋은 사람들',h:`<div><div class="cyhead"><b>cyworld</b><span>사이좋은 사람들, 싸이월드</span></div><div class="w"><div class="cols"><div class="col"><div class="box"><h4 style="color:#f26a1b">${esc(userName())}님의 미니홈피</h4><ul style="list-style:none;padding-left:8px"><li>투데이 4 · 일촌 31명 · 도토리 12개</li><li><a data-popup="me"><b>내 미니홈피 가기 ▶</b></a></li><li><a data-popup="dohyun">★도현★ 미니홈피 (파도타기)</a></li></ul></div></div><div class="col"><div class="box"><h4 style="color:#f26a1b">오늘의 인기 BGM</h4><ul>${['1위 ♪ 비 오는 날의 발라드','2위 ♪ 신나는 봄 댄스','3위 ♪ 이별 노래 (도토리 5개)'].map(s=>`<li>${s}</li>`).join('')}</ul></div><div class="box"><h4 style="color:#f26a1b">선물가게</h4><ul><li>미니룸 봄 벚꽃 세트 (도토리 15개)</li><li>스킨 — 하늘색 구름</li></ul></div></div></div></div></div>`}),
 'www.hangame.com':()=>({t:'한게임 - 즐거운 게임 세상',h:`<div class="hg"><div class="w"><b style="font-size:28px;color:#ffd34d">한게임</b> <span style="color:#9cc">즐거운 게임 세상</span><div class="hgl">${['맞고','포커','테트리스','바둑','오목','당구','장기','퍼즐'].map((g,i)=>`<div data-ax="${g}"><b>${g}</b>동시접속 ${(2000+i*3713).toLocaleString()}명</div>`).join('')}</div></div></div>`}),
 'news.naver.com':()=>({t:'네이버 뉴스',h:`<div class="w"><div class="nv-top"><span class="nv-logo" data-go="www.naver.com" style="cursor:pointer">NAVER</span><b style="font-size:20px">뉴스</b></div><div class="res">${NEWS.map(n=>`<h3>${esc(n)}</h3><p>2004년 3월 2일</p>`).join('')}</div></div>`})
};
const FAVS=[['네이버','www.naver.com'],['다음','www.daum.net'],['싸이월드','www.cyworld.com'],['한게임','www.hangame.com'],['컴공 03 동기 카페','cafe.daum.net']];
const errPage=u=>({t:'페이지를 표시할 수 없습니다.',h:`<div class="err"><h2>${img('err')}페이지를 표시할 수 없습니다.</h2><p>찾고 있는 페이지에 현재 문제가 있습니다. 웹 사이트를 일시적으로 사용할 수 없거나 DNS 설정을 조정해야 합니다.</p><hr><p>다음을 시도하십시오.</p><ul><li><b>새로 고침</b> 단추를 클릭하거나 나중에 다시 시도하십시오.</li><li>주소 표시줄에 페이지 주소를 입력했으면 올바르게 입력했는지 확인하십시오.</li><li>연결 설정을 확인하려면 <b>도구</b> 메뉴를 클릭한 다음 <b>인터넷 옵션</b>을 클릭하십시오.</li><li><a data-go="www.naver.com">홈</a> 페이지를 열고 원하는 정보에 대한 링크를 찾아보십시오.</li></ul><p style="color:#666">찾을 수 없는 서버 또는 DNS 오류<br>Internet Explorer</p><p style="color:#999">${esc(u)}</p></div>`});
function resolve(raw){let u=String(raw).trim().replace(/^https?:\/\//,'').replace(/\/$/,'');if(!u)u='www.naver.com';
 if(!/[.\/]/.test(u))return{u:'search.naver.com/'+encodeURIComponent(u),p:PAGES['search.naver.com'](u)};
 u=u.replace(/^(naver|daum|cyworld|hangame)\.(com|net)/,'www.$1.$2');
 const [host,...rest]=u.split('/');const path=rest.join('/');
 if(host==='search.naver.com')return{u,p:PAGES[host](decodeURIComponent(path))};
 if(PAGES[host])return{u,p:PAGES[host](null,path)};
 return{u,p:errPage(u)}}
let ieN=0;
function openIE(start='www.naver.com'){const id='ie'+(ieN++);
 return open(id,{title:'네이버 - Microsoft Internet Explorer',task:'네이버',icon:'ie',i16:'ie16',w:900,h:650,minw:460,minh:320,x:40+(ieN*16)%120,y:10+(ieN*16)%80,menu:['파일(F)','편집(E)','보기(V)','즐겨찾기(A)','도구(T)','도움말(H)'],
 body:()=>`<div class="tb2"><span class="bk">${img('back')}뒤로 ▾</span><span class="fw">${img('fwd')}</span><span class="sp">${img('stop')}</span><span class="rf">${img('refresh')}</span><span class="hm">${img('home')}</span><i></i><span class="sr">${img('search')}검색</span><span class="fv">${img('fav')}즐겨찾기</span><span>${img('media')}미디어</span><span>${img('hist')}</span><i></i><span>${img('mail')}</span></div>
 <div class="addr">주소(<u>D</u>) <div class="in">${img('ie16')}<input class="url" spellcheck="false"></div><span class="go">${img('go')}이동</span> &nbsp;연결 »</div>
 <div class="ax" style="display:none">${img('warn')}<span>이 사이트에서 다음 ActiveX 컨트롤을 설치하려고 합니다. 설치하려면 여기를 클릭하십시오...</span></div>
 <div class="web"></div><div class="sb"><span class="stx">완료</span><span style="margin-left:auto">${img('ie16','style="width:14px;height:14px;vertical-align:-2px"')} 인터넷</span></div>`,
 init(el){const web=el.querySelector('.web'),url=el.querySelector('.url'),stx=el.querySelector('.stx'),ax=el.querySelector('.ax'),ttl=el.querySelector('.title-bar-text span'),tk=W[id].tk.querySelector('span');
  const hist=[];let hi=-1;
  function show(raw,push=true){snd.nav&&snd.nav();const {u,p}=resolve(raw);W[id].cur=u;if(push){hist.splice(hi+1);hist.push(u);hi=hist.length-1}url.value='http://'+u+'/';stx.textContent='웹 페이지 여는 중 http://'+u+'/...';web.innerHTML='';
   busy&&busy(1600);setTimeout(()=>{web.innerHTML=p.h;web.scrollTop=0;ttl.textContent=p.t+' - Microsoft Internet Explorer';tk.textContent=p.t;const ims=[...web.querySelectorAll('img,svg')];ims.forEach(m=>m.style.visibility='hidden');let n=0;stx.textContent=`남은 항목 ${ims.length}개 다운로드 중...`;const iv=setInterval(()=>{if(n<ims.length){ims[n++].style.visibility='';stx.textContent=`남은 항목 ${ims.length-n}개 다운로드 중...`}else{clearInterval(iv);stx.textContent='완료'}},90+Math.random()*90);ax.style.display=/hangame|cyworld/.test(u)?'':'none'},700+Math.random()*1300);
   el.querySelector('.bk').classList.toggle('dis',hi<=0);el.querySelector('.fw').classList.toggle('dis',hi>=hist.length-1)}
  web.addEventListener('click',e=>{const a=e.target.closest('[data-go],[data-q],[data-popup],[data-ax],.sbtn');if(!a)return;
   if(e.shiftKey&&a.dataset.go){openIE(a.dataset.go);return} /* Shift+클릭은 새 창(IE6) */
   if(a.classList.contains('sbtn')){const q=web.querySelector('.q').value.trim();if(q)show('search.naver.com/'+encodeURIComponent(q));return}
   if(a.dataset.q)return show('search.naver.com/'+encodeURIComponent(a.dataset.q));
   if(a.dataset.popup)return openHompy(a.dataset.popup);
   if(a.dataset.ax)return dialog(el.querySelector('.window-body'),{title:'보안 경고',icon:'warn',w:380,text:`'한게임 ${esc(a.dataset.ax)}'을(를) 하려면 게임 설치 프로그램이 필요합니다.<br><br>"NHN Corp."에서 배포한 "한게임 설치 관리자"를 설치하고 실행하시겠습니까?`,ok:'예(Y)',cancel:'아니요(N)',onok:()=>{setTimeout(()=>crash('HangameLauncher.exe'),900)}});
   show(a.dataset.go)});
  web.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('q')&&!e.isComposing){const q=e.target.value.trim();if(q)show('search.naver.com/'+encodeURIComponent(q))}});
  url.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)show(url.value)};url.onfocus=()=>url.select();
  el.querySelector('.go').onclick=()=>show(url.value);
  el.querySelector('.bk').onclick=()=>{if(hi>0){hi--;show(hist[hi],false)}};
  el.querySelector('.fw').onclick=()=>{if(hi<hist.length-1){hi++;show(hist[hi],false)}};
  el.querySelector('.rf').onclick=()=>show(hist[hi],false);
  el.querySelector('.hm').onclick=()=>show('www.naver.com');
  el.querySelector('.sp').onclick=()=>{stx.textContent='완료'};
  el.querySelector('.fv').onclick=e=>popMenu(el,e,FAVS.map(([t,u])=>({t,ic:A+P.ie16,f:()=>show(u)})));
  el.querySelector('.sr').onclick=()=>show('www.naver.com');
  ax.onclick=()=>dialog(el.querySelector('.window-body'),{title:'Internet Explorer - 보안 경고',icon:'warn',w:400,text:'"SK커뮤니케이션즈"에서 배포한 "싸이월드 도토리 결제 모듈"을(를) 설치하고 실행하시겠습니까?',ok:'설치(I)',cancel:'설치 안 함(D)'});
  show(start);
  if(!W.pop&&/^(www\.)?(naver|daum)\.(com|net)/.test(String(start))&&window.__popDay!==(typeof ST!=='undefined'?ST.day:0)){window.__popDay=(typeof ST!=='undefined'?ST.day:0);setTimeout(()=>{if(W[id])openPopup()},3000)}
 }})}
const openPopup=()=>open('pop',{title:'★축★ 당첨되셨습니다!! -- 웹 페이지 대화 상자',task:'축 당첨',icon:'ie',i16:'ie16',w:300,h:230,x:620,y:250,nomax:true,body:()=>`<div style="flex:1;background:linear-gradient(#ff3a7a,#ffb03a);color:#fff;text-align:center;padding:16px;font-weight:bold;display:flex;flex-direction:column;gap:8px;justify-content:center"><div style="font-size:20px">축! 99,999번째 방문자!</div><div>지금 바로 무료 아바타 받기 ▶▶</div><div style="font-size:11px;font-weight:normal">※ 이 창을 닫으면 혜택이 사라집니다</div></div>`});
/* 미니홈피 (그 시절처럼 따로 뜨는 작은 창) */
const ROOM=`<svg viewBox="0 0 300 200"><path d="M150 20 290 80 150 140 10 80z" fill="#f3d9b1" stroke="#c9a87a"/><path d="M10 80 150 20V0H10z" fill="#fde7f1"/><path d="M150 20 290 80V0H150z" fill="#e3f1ff"/><path d="M10 80v40l140 60v-40z" fill="#e8c18c"/><path d="M290 80v40l-140 60v-40z" fill="#d8ac70"/><path d="M60 70l40-17 30 13-40 17z" fill="#ff9ec7" stroke="#d66"/><path d="M60 70v10l30 13v-10z" fill="#e86ba3"/><path d="M175 95l28-12 20 9-28 12z" fill="#8a5a2b"/><path d="M175 95v18M223 92v18M203 104v18" stroke="#6b4320" stroke-width="3"/><rect x="186" y="78" width="18" height="12" fill="#333" stroke="#999"/><circle cx="140" cy="88" r="9" fill="#ffd9b8"/><path d="M131 86c0-9 18-9 18 0-4-3-14-3-18 0z" fill="#3b2a1a"/><path d="M133 97h14l3 22h-20z" fill="#ff6fa5"/><path d="M134 119v10M146 119v10" stroke="#333" stroke-width="3"/></svg>`;
const HOMPY={
 me:{get n(){return userName()},get title(){return userName()+'의 미니홈피'},mood:'귀찮',pf:'컴공 03<br>스타 래더 1200 찍는다',pic:face('#222','#cde'),today:4,total:'812',
  prof:['학교: 한울대 컴퓨터공학과 2학년','좋아하는 것: 스타크래프트, 라면, 늦잠','싫어하는 것: 1교시, 자료구조'],
  diary:[['2004.03.01','개강 전날… 방학 다 갔다'],['2004.02.20','성훈이 입대 날짜 나옴. 송별회 해야지']],photos:['2003.04.04 03 새터 첫날 ㅋㅋ','과 체육대회','성훈이랑 PC방'],
  gb:[['★도현★','야 스타 ㄱ? ㅋㅋ'],['성훈','군대 가기 전에 술 한번 먹자']],bgms:['서태지 - Live Wire','Eminem - Lose Yourself']},
 dohyun:{n:'★도현★',title:'★도현★의 미니홈피',mood:'신남',pf:'과대 아님 ㅋ 정보통임<br>소개팅 받습니다',pic:face('#40220f','#cfe9ff'),today:52,total:'3,410',
  prof:['학교: 한울대 컴퓨터공학과 2학년','좋아하는 것: 소문, 스타, 소개팅','싫어하는 것: 솔로'],
  diary:[['2004.03.01','이번 학기 목표: 여친 ㅋㅋㅋ']],photos:['개강 파티','03 새터','PC방 대회'],
  gb:[['민수','소개팅 시켜 줘 ㅠ'],['성훈','도현아 너 입대 언제냐']],bgms:['DJ DOC - Run to you','박정현 - 꿈에']}};
/* 미니홈피 — 자료(HOMPY · 사건 자료)로 그림 · 탭을 처음 볼 때마다 onHompyTab(k,i) 를 부름(게임이 행동을 셈) */
/* 미니홈피 — 2004년 짜임(2004-08 싸이월드 5주년 보도 사진 · 대표님 12-22 고증): 파란 책 틀 · 왼쪽 TODAY/TOTAL · 사진 · 기분 · 소개 · 파도타기
   오른쪽 위 제목 · 주소 / 홈 = Updated news + 글 수 표 → Miniroom → What friends say / 오른쪽 세로 탭 / 책 밖 오른쪽 BGM 목록
   탭 번호 0~4 는 게임 고리(onHompyTab)가 씀 — 새 탭은 5 쥬크박스 · 6 게시판 · 7 관리 */
function openHompy(k){const h=HOMPY[k]||HOMPY.me;const mine=k==='me';const url=`http://www.cyworld.com/${k==='me'?'my':k}`;
 const TABS=[[0,'홈'],[1,'프로필'],[2,'다이어리'],[5,'쥬크박스'],[3,'사진첩'],[6,'게시판'],[4,'방명록']].concat(mine?[[7,'관리']]:[]);
 const songs=(h.bgms||[h.bgm||'♪ 봄날 — 이적']).map(x=>String(x).replace(/^♪\s*/,''));
 open('hp'+k,{title:`${h.title} - Microsoft Internet Explorer`,task:h.title,icon:'ie',i16:'ie16',w:960,h:560,x:30,y:40,nomax:true,
 body:()=>`<div class="web cyw"><div class="cy"><div class="cyin"><div class="cyl"><div class="cyc">TODAY <b>${h.today}</b> | TOTAL ${h.total}</div><div class="cypic">${h.pic||face('#333','#eee')}</div><div class="cymood">TODAY IS.. <span class="cym">${esc(h.mood)}</span></div><p class="nt cypf">${h.pf}</p><div class="cyname">${esc(h.n)}</div><div class="cysurf"><select><option>일촌 파도타기</option><option>★도현★</option><option>소희</option></select></div><div class="cylink">일촌 신청 · 쪽지 보내기</div></div>
 <div class="cyr"><div class="cyt"><span>${esc(h.title)}</span><span class="cyurl">${url}</span></div><div class="cyp"></div></div></div>
 <div class="tabs">${TABS.map(([i,t])=>`<span data-p="${i}" class="${i?'':'on'}">${t}</span>`).join('')}</div></div>
 <div class="cybgm"><div class="cybh">♬ BGM</div>${songs.map((t,i)=>`<div class="cybs ${i?'':'on'}">${i?'':'▶ '}${esc(t)}</div>`).join('')}<div class="cybm">BGM 더 듣기 ›</div></div></div>`,
 init(el){const pane=el.querySelector('.cyp');const ilc=(h.ilc||[]).map(([a,b])=>`<div class="nt">${b?esc(b)+' <span class="cyw-who">('+a+')</span>':a}</div>`).join('')||h.gb.slice(0,2).map(([a,b])=>`<div>${esc(b)} <span class="cyw-who">(${esc(a)})</span></div>`).join('');
  const news=[].concat(h.diary.slice(0,2).map(([d,t])=>['다이어리',String(t).replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'').split('\n')[0]]),h.photos.slice(0,2).map(t=>['사진첩',Array.isArray(t)?t[0]:String(t).replace(/<[^>]+>/g,'')]),h.gb.slice(0,1).map(([a,b])=>['방명록',`${a}님의 글`])).slice(0,4);
  const cnt=[['다이어리',h.diary.length,h.diary.length+9],['사진첩',h.photos.length,h.photos.length+31],['게시판',0,4],['방명록',Math.min(2,h.gb.length),h.gb.length+60]];
  const R={
  0:()=>`<div class="cyh-top"><div class="cyh-news"><div class="cyh-hd">Updated news</div>${news.map(([c,t])=>`<div class="cyh-n"><span>[${c}]</span> ${esc(t).slice(0,22)}</div>`).join('')}</div><table class="cyh-cnt">${[0,2].map(r=>`<tr>${cnt.slice(r,r+2).map(([n,a,b])=>`<td>${n} <b>${a}</b>/${b}</td>`).join('')}</tr>`).join('')}</table></div>
   <div class="cyh-hd2"><b>Miniroom</b><span>미니룸 꾸미기</span></div><div class="room">${h.room?`<img src="${h.room}" alt="">`:ROOM}</div>
   <div class="cyh-hd2"><b>What friends say</b><span>일촌평</span></div><div class="ilc">${ilc}</div>`,
  1:()=>`<div class="diary nt" style="font-size:12px;line-height:1.8">이름: ${esc(h.n)}<br>${h.prof.join('<br>')}</div>`,
  2:()=>h.diary.map(([d,t])=>`<div class="diary nt"><b>${d}</b><br>${t.replace(/\n/g,'<br>')}</div>`).join(''),
  3:()=>`<div class="phs">${h.photos.map(t=>Array.isArray(t)?`<div class="ph nt" data-ph="${t[1]}"><img src="${t[1]}" alt=""><span>${esc(t[0])}</span></div>`:`<div class="nt">${t}</div>`).join('')}</div>`,
  4:()=>`<div style="display:flex;gap:6px;margin-bottom:8px"><input class="in gbi" style="flex:1" placeholder="방명록을 남겨 주세요"><button class="gbb">확인</button></div><div>${h.gb.map(([a,b,d])=>`<div class="gb nt"><div>${esc(a)} · ${d||'2004.03.01'}</div><p>${esc(b)}</p></div>`).join('')}</div>`,
  5:()=>`<div class="diary"><b>쥬크박스</b><br>${songs.map((t,i)=>`${i+1}. ${esc(t)}`).join('<br>')}<br><span style="color:#999">도토리로 산 배경음악이 여기 모입니다.</span></div>`,
  6:()=>`<div class="diary" style="color:#999;text-align:center;padding:24px">게시판에 글이 없습니다.</div>`,
  7:()=>`<div class="diary">홈피 관리 — 스킨 · 미니룸 · 메뉴 꾸미기<br><span style="color:#999">도토리 12개 남음</span></div>`};
  const go=i=>{if(typeof onHompyTab==='function'&&onHompyTab(k,i)===false)return;pane.innerHTML='<div style="color:#999;padding:30px;text-align:center">로딩 중...</div>';busy&&busy(700);setTimeout(()=>draw(i),350+Math.random()*600)};const draw=i=>{pane.innerHTML=R[i]();el.querySelectorAll('.tabs span').forEach(s=>s.classList.toggle('on',+s.dataset.p===i));const b=pane.querySelector('.gbb');if(b)b.onclick=()=>{const v=pane.querySelector('.gbi').value.trim();if(!v)return;h.gb.unshift([userName(),v,'방금']);go(4)}};
  el.querySelectorAll('.tabs span').forEach(s=>s.onclick=()=>go(+s.dataset.p));go(0)}})}


/* 익스플로러 새 창 — 파일 › 새 창 · Ctrl+N · 링크 오른쪽 클릭 › 새 창으로 열기 · Shift+클릭(대표님 12-22 '익스플로러가 여러창 뜰 수 있게') */
const topIE=()=>{const t=Object.keys(W).find(k=>W[k].el.classList.contains('top')&&W[k].el.style.display!=='none');return t&&t.startsWith('ie')?t:null};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&(e.key==='n'||e.key==='N')){const t=topIE();if(t){e.preventDefault();openIE(W[t].cur||'www.naver.com')}}});
st.addEventListener('contextmenu',e=>{const a=e.target.closest('.window [data-go]');if(!a||!a.closest('.web'))return;e.preventDefault();e.stopImmediatePropagation();const [x,y]=stPt(e);ctxMenu(x,y,[{t:'열기(O)',f:()=>a.click()},{t:'새 창으로 열기(N)',b:1,f:()=>openIE(a.dataset.go)},'-',{t:'다른 이름으로 대상 저장(A)...',dis:1},{t:'대상 인쇄(P)',dis:1},'-',{t:'바로 가기 복사(T)',dis:1},'-',{t:'즐겨찾기에 추가(F)...',dis:1},'-',{t:'속성(R)',dis:1}])},true);
