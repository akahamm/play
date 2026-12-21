/* 지뢰 찾기 — 목업에서 그대로 옮김 · 차례대로 불러야 함(index.html) */
/* ---------- 지뢰 찾기 (원래 그림 조각) ---------- */
const MS='자료/지뢰/';
function mineInit(el,id){
 const N=9,M=10,g=el.querySelector('.mg'),fc=el.querySelector('.face img'),cnt=el.querySelector('.cnt'),tm=el.querySelector('.tm');
 let mine,openA,flag,over,first,t,timer;
 const nb=i=>{const r=i/N|0,c=i%N,o=[];for(let dr=-1;dr<2;dr++)for(let dc=-1;dc<2;dc++){if(!dr&&!dc)continue;const rr=r+dr,cc=c+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N)o.push(rr*N+cc)}return o};
 const led=n=>String(Math.max(-99,Math.min(999,n))).padStart(3,'0').split('').map(d=>`<img src="${MS}digit${d}.png" alt="">`).join('');
 function reset(){mine=Array(N*N).fill(false);openA=Array(N*N).fill(false);flag=Array(N*N).fill(false);over=false;first=true;t=0;clearInterval(timer);timer=null;fc.src=MS+'smile.png';draw()}
 function place(skip){let k=0;while(k<M){const i=Math.random()*N*N|0;if(mine[i]||i===skip||nb(skip).includes(i))continue;mine[i]=true;k++}}
 function draw(){g.innerHTML=mine.map((m,i)=>{if(openA[i]){if(m)return `<div class="mc o"><img src="${MS}${over===i?'mine-death':'mine-ceil'}.png" alt=""></div>`;const n=nb(i).filter(j=>mine[j]).length;return `<div class="mc o">${n?`<img src="${MS}open${n}.png" alt="">`:''}</div>`}if(over!==false&&flag[i]&&!mine[i])return `<div class="mc o"><img src="${MS}misflagged.png" alt=""></div>`;return `<div class="mc" data-i="${i}">${flag[i]?`<img src="${MS}flag.png" alt="">`:''}</div>`}).join('');cnt.innerHTML=led(M-flag.filter(Boolean).length);tm.innerHTML=led(t)}
 function reveal(i){if(openA[i]||flag[i])return;openA[i]=true;if(!mine[i]&&!nb(i).some(j=>mine[j]))nb(i).forEach(reveal)}
 g.addEventListener('pointerdown',e=>{if(e.button===0&&over===false&&e.target.closest('[data-i]'))fc.src=MS+'ohh.png'});
 const pu=()=>{if(over===false)fc.src=MS+'smile.png'};addEventListener('pointerup',pu);
 g.addEventListener('click',e=>{const c=e.target.closest('[data-i]');if(!c||over!==false)return;const i=+c.dataset.i;if(flag[i])return;
  if(first){first=false;place(i);timer=setInterval(()=>{t++;tm.innerHTML=led(t)},1000)}
  if(mine[i]){over=i;mine.forEach((m,j)=>{if(m&&!flag[j])openA[j]=true});clearInterval(timer);fc.src=MS+'dead.png';snd.boom();draw();return}
  reveal(i);snd.click();
  if(openA.filter(Boolean).length===N*N-M){over=-1;clearInterval(timer);fc.src=MS+'win.png';snd.ding()}draw()});
 g.addEventListener('contextmenu',e=>{e.preventDefault();e.stopPropagation();const c=e.target.closest('[data-i]');if(!c||over!==false)return;const i=+c.dataset.i;flag[i]=!flag[i];draw()});
 el.querySelector('.face').onclick=reset;reset();
 W[id].a.close=()=>{clearInterval(timer);removeEventListener('pointerup',pu)};
}

