/* 알집 · 타자 · 계산기 · 명령 프롬프트 · 실행 — 목업에서 그대로 옮김 · 차례대로 불러야 함(index.html) */
/* ---------- 알집 · 타자 · 계산기 · 명령 프롬프트 · 실행 ---------- */
const ZIPF=[['IMG_0404.jpg','812KB'],['IMG_0405.jpg','790KB'],['IMG_0406.jpg','845KB'],['IMG_0410.jpg','901KB'],['단체사진_03학번.jpg','1.2MB'],['술게임(흔들림).jpg','688KB'],['레크_영상.avi','14.3MB'],['읽어보기.txt','1KB']];
function zipInit(el){el.querySelector('.unz').onclick=()=>dialog(el.querySelector('.window-body'),{title:'암호 입력',icon:'lock',text:"'03_새터_MT_사진.zip' 은(는) 암호가 걸려 있습니다.<br>암호를 입력하세요.",input:{t:'password',p:'암호'},cancel:'취소',onok:v=>{if(v===(typeof G!=='undefined'&&G.압축?G.압축.pw:'0404')){if(typeof onUnzip==='function')setTimeout(onUnzip,900);setTimeout(()=>dialog(el.querySelector('.window-body'),{title:'알집',icon:'zip',text:'파일 8개를 풀었습니다.<br>C:\\Documents and Settings\\'+userName()+'\\My Documents\\03_새터_MT_사진\\'}),50);snd.beep();return true}snd.err();setTimeout(()=>dialog(el.querySelector('.window-body'),{title:'알집',icon:'err',text:'암호가 틀렸습니다.'}),50)}})}
const TY=['동해 물과 백두산이 마르고 닳도록','하느님이 보우하사 우리나라 만세','무궁화 삼천리 화려 강산','대한 사람 대한으로 길이 보전하세','오늘도 즐거운 하루 되세요'];
const strokes=s=>[...s].reduce((n,ch)=>{const c=ch.charCodeAt(0);if(c>=0xAC00&&c<=0xD7A3)return n+((c-0xAC00)%28?3:2);return n+1},0);
/* 한컴 타자연습 — 메밀꽃 필 무렵(이효석 1936) 첫머리 · 줄마다 아래 칸에 따라 침 · 타수 · 정확도 · 시간 */
const TJ_TXT=['메밀꽃 필 무렵',' 여름장이란 애시당초에 글러서 해는 아직 중천에 있건만 장판은 벌써','쓸쓸하고 더운 햇발이 벌려 놓은 전시장 밑으로 등줄기를 훅훅 볶는다.','마을 사람들은 거의 돌아간 뒤요, 팔리지 못한 나무꾼 패가 길거리에','궁싯거리고 들 있었으나, 석유 병이나 받고 고깃마리나 사면 족할 것이','축들을 바라고 언제까지든지 버티고 있을 법은 없다. 칩칩스럽게 날아드는'];
function typeInit(el,id){const $=s=>el.querySelector(s),menu=$('.tj-menu'),long=$('.tj-long'),rows=$('.tj-rows'),st=$('.tj-st'),tm=$('.tj-time');let t0=0,iv=0;
 $('.tj-name').textContent=`${userName()}, 자리 연습 단계 : 1, 낱말 연습 단계 : 1, 자판 종류 : 두벌식 표준`;$('.tj-nm').textContent=userName();
 const Y=[151,222,282,342,402,462];
 rows.innerHTML=Y.map((y,i)=>`<input class="tj-in" data-i="${i}" style="top:${y}px" spellcheck="false" autocomplete="off">`).join('');
 const ins=[...rows.querySelectorAll('input')];
 function stat(){let ok=0,all=0,ch=0;ins.forEach((inp,i)=>{const v=inp.value,t=TJ_TXT[i];ch+=v.length;for(let k=0;k<v.length;k++){all++;if(v[k]===t[k])ok++}});
  const sec=t0?(Date.now()-t0)/1000:0;const tasu=sec>2?Math.round(ch*2.4/sec*60):0; /* 한글 한 글자 ≈ 2.4타 */
  st.innerHTML=`타&nbsp;&nbsp;&nbsp;&nbsp;수 : ${tasu}타/분<br>정 확 도 : ${all?Math.round(ok/all*100):0} %`;if(t0){const s=Math.floor(sec);tm.textContent=`${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`}}
 ins.forEach((inp,i)=>{inp.oninput=()=>{if(!t0){t0=Date.now();iv=setInterval(stat,1000)}stat()};inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(ins[i+1])ins[i+1].focus();else{clearInterval(iv);stat();try{snd.beep()}catch(_){}}}}});
 const show=w=>{menu.style.display=w==='menu'?'':'none';long.style.display=w==='long'?'':'none';if(w==='long')setTimeout(()=>ins[0].focus(),50)};
 menu.addEventListener('click',e=>{const m=e.target.closest('[data-m]');if(!m)return;const k=m.dataset.m;if(k==='긴'||k==='짧은')show('long');else if(k==='끝')close(id);else{try{snd.beep()}catch(_){}}});
 $('.tj-home').onclick=()=>{clearInterval(iv);show('menu')};stat();show('menu');
 W[id].a.close=()=>clearInterval(iv)}
function calcInit(el){const d=el.querySelector('.d');let cur='0',acc=null,op=null,fresh=true;
 const set=v=>{cur=String(v);d.textContent=cur.length>16?Number(cur).toPrecision(12):cur};
 const run=()=>{const a=+acc,b=+cur;return op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:op==='/'?(b===0?'0으로 나눌 수 없습니다.':a/b):b};
 el.querySelector('.calc').onclick=e=>{const b=e.target.closest('button[data-k]');if(!b)return;const k=b.dataset.k;
  if(/^[0-9]$/.test(k)){set(fresh||cur==='0'?k:cur+k);fresh=false}
  else if(k==='.'){if(fresh){set('0.');fresh=false}else if(!cur.includes('.'))set(cur+'.')}
  else if('+-*/'.includes(k)){if(op&&!fresh)set(run());acc=cur;op=k;fresh=true}
  else if(k==='='){if(op){set(run());op=null;fresh=true}}
  else if(k==='C'){acc=null;op=null;set('0');fresh=true}else if(k==='CE'){set('0');fresh=true}
  else if(k==='BS'){set(cur.length>1?cur.slice(0,-1):'0')}else if(k==='±')set(-cur);
  else if(k==='sqrt'){set(Math.sqrt(+cur));fresh=true}else if(k==='%')set((+acc||0)*cur/100);else if(k==='1/x'){set(1/cur);fresh=true}}}
const CMDS={ver:()=>'\nMicrosoft Windows XP [Version 5.1.2600]\n',dir:()=>` C 드라이브의 볼륨에는 이름이 없습니다.\n 볼륨 일련 번호: 3C8A-11F2\n\n C:\\Documents and Settings\\${userName()} 디렉터리\n\n2004-03-01  오후 11:12    <DIR>          .\n2004-03-01  오후 11:12    <DIR>          ..\n2004-02-27  오후 09:30    <DIR>          My Documents\n2004-03-01  오후 10:58    <DIR>          바탕 화면\n2004-06-02  오후 04:11    <DIR>          즐겨찾기\n2004-02-16  오후 08:44    <DIR>          시작 메뉴\n               0개 파일                   0 바이트\n               6개 디렉터리   3,351,019,520 바이트 남음\n`,
 help:()=>'CD, CLS, DATE, DIR, ECHO, EXIT, HELP, IPCONFIG, PING, TIME, VER\n그리고 NOTEPAD, MSPAINT, CALC, WINMINE, IEXPLORE 로 프로그램 열기',
 ipconfig:()=>'\nWindows IP 구성\n\n이더넷 어댑터 로컬 영역 연결:\n\n        미디어 상태 . . . . . . . : 연결됨\n        (목업이라 주소 숫자는 비워 둠)\n',
 date:()=>'현재 날짜: 2004-03-02 (화)',time:()=>'현재 시간: '+document.getElementById('clock').textContent};
const RUN={notepad:()=>open('note'),mspaint:()=>open('paint'),calc:()=>open('calc'),winmine:()=>open('mine'),iexplore:()=>openIE(),cmd:()=>open('cmd'),msnmsgr:()=>open('msn'),explorer:()=>open('comp'),winamp:()=>open('amp'),control:()=>openDisp()};
function cmdInit(el){const o=el.querySelector('.cmd');const PR='C:\\Documents and Settings\\'+userName()+'>';
 const prompt=()=>{const s=document.createElement('span');s.className='ln';s.textContent=PR;const i=document.createElement('input');i.spellcheck=false;s.append(i);o.append(s);i.focus();o.scrollTop=1e5};
 o.textContent='Microsoft Windows XP [Version 5.1.2600]\n(C) Copyright 1985-2001 Microsoft Corp.\n\n';prompt();
 o.addEventListener('click',()=>{const i=o.querySelector('.ln input');i&&i.focus()});
 o.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing)return;const inp=o.querySelector('.ln input');const raw=inp.value;inp.parentNode.replaceWith(document.createTextNode(PR+raw+'\n'));
  const [c,...ar]=raw.trim().split(/\s+/);const k=(c||'').toLowerCase().replace(/\.exe$/,'');let out='';
  if(!k){}else if(k==='cls'){o.textContent=''}else if(k==='exit'){close('cmd');return}else if(k==='echo')out=ar.join(' ');else if(k==='cd')out=ar.length?'지정된 경로를 찾을 수 없습니다.':'C:\\Documents and Settings\\'+userName()+'';else if(k==='ping'){const h=ar[0]||'www.naver.com';out=`\nPinging ${h} with 32 bytes of data:\n\n${[0,1,2,3].map(n=>`Reply from ${h}: bytes=32 time=${14+n*3}ms TTL=54`).join('\n')}\n`}
  else if(CMDS[k])out=CMDS[k]();else if(RUN[k])RUN[k]();else out=`'${c}'은(는) 내부 또는 외부 명령, 실행할 수 있는 프로그램, 또는\n배치 파일이 아닙니다.`;
  if(out)o.append(document.createTextNode(out+'\n'));o.append(document.createTextNode('\n'));prompt()})}
function openRun(){dialog(null,{title:'실행',icon:'run',w:370,text:'프로그램, 폴더, 문서 또는 인터넷 리소스 이름을 입력하십시오. Windows에서 해당 항목을 열어 줍니다.',input:{v:''},ok:'확인',cancel:'취소',extra:'<div style="margin-bottom:-6px">열기(O):</div>',onok:v=>{const k=(v||'').trim().toLowerCase().replace(/\.exe$/,'');if(!k)return;if(RUN[k])RUN[k]();else if(/\.|www/.test(k))openIE(k);else setTimeout(()=>dialog(null,{title:k,icon:'err',text:`'${esc(k)}'을(를) 찾을 수 없습니다. 이름을 올바르게 입력했는지 확인한 다음 다시 시도하십시오.`}),50)}})}

