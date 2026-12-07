
/* telefonda kart görünümü için tablo hücrelerine sütun adı ekler (sayfa çizim kodu değişmez) */
(function(){
  const skip=t=>t.classList.contains('lg')||t.classList.contains('fixt')||t.classList.contains('cattbl');
  const txt=c=>[...c.childNodes].map(n=>n.textContent.trim()).filter(Boolean).join(' ');
  const lab=root=>{if(!root)return;root.querySelectorAll('table').forEach(t=>{if(skip(t))return;const hr=t.tHead&&t.tHead.rows[0];if(!hr)return;
    const hs=[];[...hr.cells].forEach(c=>{for(let k=0;k<c.colSpan;k++)hs.push(txt(c))});if(hs.length<=3)return;t.classList.add('cardify');
    [...t.tBodies].forEach(b=>[...b.rows].forEach(r=>{let i=0;[...r.cells].forEach(c=>{if(c.colSpan<hs.length&&c.dataset.l===undefined)c.dataset.l=hs[i]||'';i+=c.colSpan})}))})};
  /* telefonda (<=620) hep kart; 621-820 arasında yalnızca tablo sığmıyorsa kart */
  const fit=()=>{const w=innerWidth;document.querySelectorAll('table.cardify').forEach(t=>{
    if(w<=620){t.classList.add('cardx');return}t.classList.remove('cardx');if(w>820)return;
    const p=t.parentElement;if(p&&t.scrollWidth>p.clientWidth+2)t.classList.add('cardx')})};
  const run=()=>{lab(document.getElementById('view'));lab(document.getElementById('modalBox'));fit()};
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(fit,80)});
  const obs=new MutationObserver(run);
  ['view','modalBox'].forEach(id=>{const el=document.getElementById(id);if(el)obs.observe(el,{childList:true,subtree:true})});
  run();
})();
