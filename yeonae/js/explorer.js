/* 탐색기 창 — 목업에서 그대로 옮김 · 차례대로 불러야 함(index.html) */
/* ---------- 탐색기 창 ---------- */
const exPane=(left,right)=>`<div class="ex"><div class="exl">${left.map(([h,ps])=>`<div><h4>${h}</h4>${ps.map(p=>`<p>${p}</p>`).join('')}</div>`).join('')}</div><div class="exr">${right}</div></div>`;
const exBar=(icon,path)=>`<div class="tb2"><span class="dis">${img('back')}뒤로</span><span class="dis">${img('fwd')}</span><span>${img('up')}</span><i></i><span>${img('search')}검색</span><span>${img('folder')}폴더</span></div><div class="addr">주소(<u>D</u>) <div class="in">${img(icon)}<span>${path}</span></div><span class="go">${img('go')}이동</span></div>`;
const fi=(ic,n,d,o)=>`<div class="fi" ${o?`data-o="${o}"`:''}>${img(ic)}<span>${n}${d?`<small>${d}</small>`:''}</span></div>`;
const bindOpen=el=>el.querySelectorAll('[data-o]').forEach(f=>f.ondblclick=()=>OPEN[f.dataset.o]());

