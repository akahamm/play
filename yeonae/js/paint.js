/* 그림판 — 목업에서 그대로 옮김 · 차례대로 불러야 함(index.html) */
/* ---------- 그림판 ---------- */
const PAL=['#000','#808080','#800000','#808000','#008000','#008080','#000080','#800080','#808040','#004040','#0080ff','#004080','#4000ff','#804000','#fff','#c0c0c0','#f00','#ff0','#0f0','#0ff','#00f','#f0f','#ffff80','#00ff80','#80ffff','#8080ff','#ff0080','#ff8040'];
function paintInit(el){const cv=el.querySelector('canvas'),x=cv.getContext('2d');let col='#000',tool='pen';
 x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/S,(e.clientY-r.top)/S]};
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);let [a,b]=pos(e);
  if(tool==='fill'){x.fillStyle=col;x.fillRect(0,0,cv.width,cv.height);return}
  if(tool==='spray'){const iv=setInterval(()=>{for(let k=0;k<12;k++){const ang=Math.random()*6.28,r=Math.random()*9;x.fillStyle=col;x.fillRect(a+Math.cos(ang)*r,b+Math.sin(ang)*r,1,1)}},30);const mv=ev=>{[a,b]=pos(ev)};cv.addEventListener('pointermove',mv);cv.addEventListener('pointerup',()=>{clearInterval(iv);cv.removeEventListener('pointermove',mv)},{once:true});return}
  const mv=ev=>{const [c,d]=pos(ev);x.strokeStyle=tool==='er'?'#fff':col;x.lineWidth=tool==='er'?10:tool==='br'?5:1;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();a=c;b=d};cv.addEventListener('pointermove',mv);cv.addEventListener('pointerup',()=>cv.removeEventListener('pointermove',mv),{once:true})});
 el.querySelectorAll('.pal i[data-c]').forEach(p=>p.onclick=()=>{col=p.dataset.c;el.querySelector('.cur').style.background=col});
 el.querySelectorAll('.ptool span').forEach(s=>s.onclick=()=>{el.querySelectorAll('.ptool span').forEach(o=>o.classList.remove('on'));s.classList.add('on');tool=s.dataset.t||'pen'});
}

