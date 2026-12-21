/* 윈앰프 2.91 — 기본 스킨(Base) 원본 그림 조각으로 짬(대표님 12-22 '윈앰프 고증' · 그림 `자료/amp/` · 원본 webamp 저장소 base-2.91)
   메인 275×116 + 재생 목록 275×145 · 좌표는 스킨 그림 기준(Winamp 2 스킨 규격) · 차례대로 불러야 함(index.html) */
const SONGS=[['신나는노래 모음(128kbps)',221],['[뮤비]발라드_원본',254],['MT 노래방 18번',198],['비 오는 날 듣기 좋은 곡',242],['알 수 없는 트랙 03',187]];
const MEL=[[72,76,79,76,74,77,81,77],[69,72,76,72,71,74,77,74],[67,71,74,71,72,76,79,84],[60,64,67,64,62,65,69,65],[64,67,71,74,72,71,69,67]];
const VISC=['#000','#182129','#ef3110','#ce2910','#d65a00','#d66600','#d67300','#c67b08','#dea518','#d6b521','#bdde29','#94de21','#29ce10','#32be10','#39b510','#319c08','#299400','#188408','#fff'];
/* 스킨 조각 하나 — f 그림 이름 · sx,sy 그림 안 자리 · w,h 크기 · x,y 창 안 자리 */
const spr=(f,sx,sy,w,h,x,y,a='')=>`<i class="ws" ${a} style="background-image:url(자료/amp/${f}.png);background-position:-${sx}px -${sy}px;width:${w}px;height:${h}px;left:${x}px;top:${y}px"></i>`;
const AMP_BODY=()=>`<div class="wa">
 <div class="wa-main">
  <div class="title-bar wa-tb"></div>
  <span class="wa-hit" data-a="min" style="left:244px;top:3px" title="최소화"></span><span class="wa-hit" style="left:254px;top:3px" title="창 접기"></span><span class="wa-hit" data-a="x" style="left:264px;top:3px" title="닫기"></span>
  ${spr('titlebar',304,0,8,43,10,22)}
  <i class="ws wa-st" style="background-image:url(자료/amp/playpaus.png);left:26px;top:28px;width:9px;height:9px"></i>
  <i class="ws wa-wk" style="background-image:url(자료/amp/playpaus.png);left:24px;top:28px;width:3px;height:9px"></i>
  ${[48,60,78,90].map((x,i)=>`<i class="ws wa-d" data-n="${i}" style="background-image:url(자료/amp/numbers.png);left:${x}px;top:26px;width:9px;height:13px"></i>`).join('')}
  <canvas class="wa-viz" width="76" height="16"></canvas>
  <div class="wa-mq"><span></span></div>
  <div class="wa-kb"></div><div class="wa-kh"></div>
  <i class="ws wa-mono" style="background-image:url(자료/amp/monoster.png);left:212px;top:41px;width:27px;height:12px;background-position:-29px -12px"></i>
  <i class="ws wa-ster" style="background-image:url(자료/amp/monoster.png);left:239px;top:41px;width:29px;height:12px"></i>
  <i class="ws wa-vol" style="background-image:url(자료/amp/volume.png);left:107px;top:57px;width:68px;height:13px"></i><i class="ws wa-volt" style="background-image:url(자료/amp/volume.png);top:58px;width:14px;height:11px;background-position:0 -422px"></i>
  <i class="ws wa-bal" style="background-image:url(자료/amp/balance.png);left:177px;top:57px;width:38px;height:13px;background-position:-9px 0"></i>${spr('balance',15,422,14,11,189,58)}
  ${spr('shufrep',0,73,23,12,219,58,'title="이퀄라이저"')}<i class="ws wa-plb" style="background-image:url(자료/amp/shufrep.png);left:242px;top:58px;width:23px;height:12px;background-position:-23px -73px" title="재생 목록"></i>
  ${spr('posbar',0,0,248,10,16,72)}<i class="ws wa-pos" style="background-image:url(자료/amp/posbar.png);top:72px;width:29px;height:10px;background-position:-248px 0;left:16px;display:none"></i>
  ${[['prev',0,16],['play',23,39],['pause',46,62],['stop',69,85],['next',92,108]].map(([c,sx,x])=>`<i class="ws wa-b" data-c="${c}" style="background-image:url(자료/amp/cbuttons.png);background-position:-${sx}px 0;left:${x}px;top:88px;width:${c==='next'?22:23}px;height:18px" data-sx="${sx}"></i>`).join('')}
  <i class="ws wa-b" data-c="eject" data-sx="114" style="background-image:url(자료/amp/cbuttons.png);background-position:-114px 0;left:136px;top:89px;width:22px;height:16px"></i>
  ${spr('shufrep',28,0,47,15,164,89,'title="섞기"')}${spr('shufrep',0,0,28,15,210,89,'title="반복"')}
 </div>
 <div class="wa-pl">
  ${spr('pledit',0,0,25,20,0,0)}${spr('pledit',127,0,25,20,25,0)}${spr('pledit',127,0,25,20,50,0)}${spr('pledit',26,0,100,20,75,0)}${spr('pledit',127,0,25,20,175,0)}${spr('pledit',127,0,25,20,200,0)}${spr('pledit',153,0,25,20,250,0)}${spr('pledit',127,0,25,20,225,0)}
  ${[20,49,78].map(y=>spr('pledit',0,42,12,29,0,y)+spr('pledit',31,42,20,29,255,y)).join('')}
  ${spr('pledit',52,53,8,18,260,22)}
  <div class="wa-list"></div>
  ${spr('pledit',0,72,125,38,0,107)}${spr('pledit',126,72,150,38,125,107)}
  <div class="wa-pt"></div>
 </div>
</div>`;
function ampInit(el,id){
 let cur=0,play=false,paused=false,step=0,iv=null,sec=0,an=null,gain=null,raf=0,vol=20,mq=0,mqT=0;
 const $=s=>el.querySelector(s),cv=$('.wa-viz'),cx=cv.getContext('2d'),list=$('.wa-list'),mqs=$('.wa-mq span');
 const text=(box,s)=>{box.innerHTML=[...s].map((c,i)=>{const d='0123456789'.indexOf(c);return `<i class="ws" style="background-image:url(자료/amp/text.png);background-position:-${d<0?150:d*5}px -${d<0?0:6}px;left:${i*5}px;top:0;width:5px;height:6px"></i>`}).join('')};
 const fmt=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
 function time(){const m=sec/60|0,s=sec%60,ds=play||paused?[m/10|0,m%10,s/10|0,s%10]:[10,10,10,10];el.querySelectorAll('.wa-d').forEach((d,i)=>d.style.backgroundPosition=`-${ds[i]*9}px 0`);
  const p=$('.wa-pos');p.style.display=play||paused?'':'none';p.style.left=16+Math.min(1,sec/SONGS[cur][1])*(248-29)+'px'}
 function state(){$('.wa-st').style.backgroundPosition=play?'0 0':paused?'-9px 0':'-18px 0';$('.wa-wk').style.backgroundPosition=play?'-36px 0':'-39px 0';
  $('.wa-ster').style.backgroundPosition=play?'0 0':'0 -12px';text($('.wa-kb'),play||paused?'128':'');text($('.wa-kh'),play||paused?'44':'');time()}
 function draw(){list.innerHTML=SONGS.map(([t,l],i)=>`<div class="${i===cur?'on':''}" data-i="${i}"><span>${i+1}. ${esc(t)}</span><b>${fmt(l)}</b></div>`).join('');
  mqs.textContent=`${cur+1}. ${SONGS[cur][0]} (${fmt(SONGS[cur][1])})  ***  `;mq=0;$('.wa-pt').textContent=`${fmt(sec)}/${fmt(SONGS.reduce((a,b)=>a+b[1],0))}`}
 const f=m=>440*2**((m-69)/12);
 function setVol(v){vol=Math.max(0,Math.min(27,v));$('.wa-vol').style.backgroundPosition=`0 -${vol*15}px`;$('.wa-volt').style.left=107+Math.round(vol/27*54)+'px';if(gain)gain.gain.value=vol/27}
 function viz(){cx.fillStyle=VISC[0];cx.fillRect(0,0,76,16);for(let y=1;y<16;y+=2)for(let x=0;x<76;x+=2){cx.fillStyle=VISC[1];cx.fillRect(x,y,1,1)}
  if(an&&play){const d=new Uint8Array(32);an.getByteFrequencyData(d);for(let i=0;i<19;i++){const h=Math.round(d[i+1]/255*16);for(let y=0;y<h;y++){cx.fillStyle=VISC[17-Math.round(y/15*15)]||VISC[2];cx.fillRect(i*4,15-y,3,1)}}}
  if(++mqT%6===0){mq=(mq+1)%Math.max(1,mqs.scrollWidth/2);mqs.style.transform=`translateX(-${mq}px)`}
  raf=requestAnimationFrame(viz)}
 function start(){const a=ac();if(!a)return;if(!an){gain=a.createGain();an=a.createAnalyser();an.fftSize=64;gain.connect(an);an.connect(a.destination);setVol(vol)}play=true;paused=false;clearInterval(iv);
  iv=setInterval(()=>{const m=MEL[cur%MEL.length];const n=m[step%8];tone(f(n),0,.28,'square',.05,gain);if(step%2===0)tone(f(n-24),0,.4,'triangle',.08,gain);step++;if(step%4===0){sec++;time();$('.wa-pt').textContent=`${fmt(sec)}/${fmt(SONGS.reduce((a,b)=>a+b[1],0))}`}},250);state()}
 function stop(){play=false;clearInterval(iv);state()}
 el.querySelectorAll('.wa-b').forEach(b=>{b.onmousedown=()=>b.style.backgroundPositionY=b.dataset.c==='eject'?'-16px':'-18px';b.onmouseup=b.onmouseleave=()=>b.style.backgroundPositionY='0';
  b.onclick=()=>{const c=b.dataset.c;if(c==='play'){if(!play)start()}else if(c==='pause'){if(play){play=false;paused=true;clearInterval(iv);state()}else if(paused)start()}else if(c==='stop'){paused=false;stop();sec=0;step=0;time()}else if(c==='eject'){}else{cur=(cur+(c==='next'?1:SONGS.length-1))%SONGS.length;sec=0;step=0;draw();time();if(play)start()}}});
 $('.wa-vol').onclick=e=>{const r=e.target.getBoundingClientRect();setVol(Math.round((e.clientX-r.left)/r.width*27))};
 $('.wa-plb').onclick=()=>{const p=$('.wa-pl');p.style.display=p.style.display==='none'?'':'none';$('.wa-plb').style.backgroundPosition=p.style.display==='none'?'-23px -61px':'-23px -73px'};
 list.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(!d)return;list.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));d.classList.add('sel')});
 list.addEventListener('dblclick',e=>{const d=e.target.closest('[data-i]');if(!d)return;cur=+d.dataset.i;sec=0;step=0;draw();start()});
 setVol(vol);draw();state();viz();
 W[id].a.close=()=>{stop();cancelAnimationFrame(raf)};
}
