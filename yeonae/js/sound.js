/* 윈도우 XP 소리 · 배경음악 — 자료/소리/(XP 소리 30개 · 처음 켤 때 환영 음악)
   core.js 의 snd 를 이어 씀: 시작 · 로그온 · 로그오프 · 종료 · 오류 · 휴지통 · 최소화 · 복원 · 인터넷 누름 · 하드웨어 · 풍선
   메신저 소리(ding · msg)와 지뢰 찾기 누름(click)은 목업의 만든 소리 그대로
   작업 표시줄 볼륨 아이콘: 누르면 볼륨 창(크기 · 음소거 · 배경음악) */
const SDIR='자료/소리/';
let VOL=.8,MUTE=false,MUSIC=true,booted=false;
try{const s=JSON.parse(localStorage.getItem('yeonae_sound')||'{}');if(typeof s.v==='number')VOL=s.v;MUTE=!!s.m;if(s.b===false)MUSIC=false}catch(_){}
const saveSnd=()=>{try{localStorage.setItem('yeonae_sound',JSON.stringify({v:VOL,m:MUTE,b:MUSIC}))}catch(_){}};
function play(name,v=1){if(MUTE||VOL<=0)return null;const a=new Audio(SDIR+name);a.volume=Math.min(1,VOL*v);a.play().catch(()=>{});return a}
const bgm=new Audio(SDIR+'oobe_title.mp3');bgm.loop=true;
const bgmVol=()=>{bgm.volume=Math.min(1,VOL*.35);bgm.muted=MUTE};
function bgmOn(){if(!MUSIC)return;bgmVol();bgm.play().catch(()=>{})}
function bgmOff(){bgm.pause()}
Object.assign(snd,{
 start(){if(booted)play('logon.wav');else{booted=true;play('startup.wav')}setTimeout(bgmOn,booted?1500:4200)},
 bye(k){bgmOff();play(k==='lo'||k==='sw'?'logoff.wav':'shutdown.wav')},
 err(){play('critical_stop.wav')},
 exclam(){play('exclamation.wav')},
 beep(){play('ding.wav')},
 recycle(){play('recycle.wav')},
 min(){play('minimize.wav',.8)},
 restore(){play('restore.wav',.8)},
 nav(){play('navigation_start.wav',.7)},
 hw(){play('hardware_insert.wav')},
 balloon(){play('balloon.wav')},
 notify(){play('notify.wav')},
 menu(){play('menu_command.wav',.6)}});

/* 볼륨 창 — XP 작업 표시줄 볼륨 아이콘을 누르면 뜨는 작은 창 */
{const icon=[...document.querySelectorAll('#tray img')].find(i=>i.title==='볼륨');
 const fly=document.createElement('div');fly.id='volfly';
 const draw=()=>{fly.innerHTML=`<b>볼륨</b><input type="range" min="0" max="100" value="${Math.round(VOL*100)}" orient="vertical"><div><input type="checkbox" id="vfm" data-k="m" ${MUTE?'checked':''}><label for="vfm">음소거(M)</label></div><div><input type="checkbox" id="vfb" data-k="b" ${MUSIC?'checked':''}><label for="vfb">배경음악</label></div>`;
  const r=fly.querySelector('input[type=range]');r.oninput=()=>{VOL=r.value/100;bgmVol();saveSnd()};r.onchange=()=>snd.beep();
  fly.querySelectorAll('[data-k]').forEach(c=>c.onchange=()=>{if(c.dataset.k==='m'){MUTE=c.checked;bgmVol()}else{MUSIC=c.checked;MUSIC&&booted?bgmOn():bgmOff()}saveSnd()})};
 st.appendChild(fly);
 if(icon){icon.id='trvol';icon.title=`볼륨: ${MUTE?'음소거':Math.round(VOL*100)}`;icon.addEventListener('click',e=>{e.stopPropagation();const on=!fly.classList.contains('on');if(on){draw();fly.classList.add('on')}else fly.classList.remove('on')})}
 st.addEventListener('pointerdown',e=>{if(!e.target.closest('#volfly,#trvol'))fly.classList.remove('on')})}
