/* 첫 부팅 — XP 처음 켤 때 나오던 설정 화면(환영 · 사용자 이름 · 감사합니다) · 환영 음악
   이름은 브라우저에 저장(yeonae_user) — 다음부터는 바로 환영 화면. desktop.js 의 boot() 가 USER 가 없으면 oobe() 를 부름 */
function oobe(){
 let step=0,music=false;
 const startMusic=()=>{if(music)return;music=true;try{bgm.currentTime=0;bgmVol();bgm.loop=false;bgm.play().catch(()=>{})}catch(_){}};
 const steps=[
  ()=>`<h1>Microsoft Windows에 오신 것을 환영합니다</h1><p>새 컴퓨터를 사용할 수 있도록 몇 분 동안 설정하겠습니다.</p><p>설정하는 동안 컴퓨터를 등록하고 이 컴퓨터를 사용할 사람을 지정합니다.</p><p class="hint">계속하려면 <b>다음</b>을 클릭하십시오.</p>`,
  ()=>`<h1>이 컴퓨터를 사용할 사람은 누구입니까?</h1><p>이 컴퓨터를 사용할 각 사용자의 이름을 입력하십시오. Windows에서 각 사용자에 대한 별도의 사용자 계정을 만들어 사용자가 문서를 구성하고 표시하는 방법을 개인 설정할 수 있습니다.</p>
   <div class="ob-f">${['사용자 이름(Y):','두 번째 사용자(S):','세 번째 사용자(T):','네 번째 사용자(F):','다섯 번째 사용자(I):'].map((l,i)=>`<label>${l}</label><input id="obn${i}" maxlength="20" ${i?'disabled':''} autocomplete="off">`).join('')}</div>
   <p class="small">이 이름은 시작 화면에서 사용자를 선택하는 데 사용됩니다. 로그온한 후에 사용자 계정을 추가하거나 변경할 수 있습니다.</p><p class="err" id="oberr"></p>`,
  ()=>`<h1>감사합니다!</h1><p>축하합니다. 이 컴퓨터를 설정했습니다.</p><p><b>${esc(USER)}</b>님, 이제 Windows XP를 사용할 수 있습니다.</p><p class="hint">계속하려면 <b>마침</b>을 클릭하십시오.</p>`];
 const draw=()=>{scrn.className='on oobe';scrn.innerHTML=`<div class="ob-root"><div class="ob-top">${img('flag')}<span>Microsoft<sup>®</sup> Windows<sup>xp</sup></span></div><div class="ob-body">${steps[step]()}</div>
  <div class="ob-bot"><span class="ob-b ob-back ${step===1?'':'off'}">◀ 뒤로(<u>B</u>)</span><span class="ob-b ob-next">${step===2?'마침(<u>F</u>)':'다음(<u>N</u>)'} ▶</span></div></div>`;
  const n=scrn.querySelector('#obn0');if(n){n.value=USER||'';setTimeout(()=>n.focus(),50);n.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)next()}}
  scrn.querySelector('.ob-next').onclick=next;const b=scrn.querySelector('.ob-back');if(step===1)b.onclick=()=>{step=0;draw()}};
 const next=()=>{startMusic();snd.click();
  if(step===1){const v=(scrn.querySelector('#obn0').value||'').trim();if(!v){const e=scrn.querySelector('#oberr');e.textContent='사용자 이름을 하나 이상 입력해야 합니다.';snd.err();return}
   if(/[\\/:*?"<>|]/.test(v)){scrn.querySelector('#oberr').textContent='사용자 이름에는 \\ / : * ? " < > | 문자를 사용할 수 없습니다.';snd.err();return}
   USER=v;try{localStorage.setItem('yeonae_user',v)}catch(_){}const h=document.getElementById('smhn');if(h)h.textContent=v}
  if(step===2){fade();return welcome()}
  step++;draw()};
 const fade=()=>{let v=bgm.volume;const t=setInterval(()=>{v-=.03;if(v<=0){clearInterval(t);bgm.pause();bgm.loop=true;bgmVol()}else bgm.volume=v},80)};
 scrn.addEventListener('pointerdown',startMusic,{once:true});
 draw()}
