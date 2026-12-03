(function(){
var b=document.querySelector('.burger'),n=document.querySelector('.nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Menüyü kapat':'Menüyü aç')});
var fb=document.querySelectorAll('[data-f]');
function filt(v){fb.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.f===v)});document.querySelectorAll('.match[data-team]').forEach(function(m){m.hidden=!(v==='all'||m.dataset.team===v)})}
if(fb.length){fb.forEach(function(x){x.addEventListener('click',function(){filt(x.dataset.f)})});var h=decodeURIComponent(location.hash.slice(1));if(h&&document.querySelector('[data-f="'+h.replace(/[^A-Za-z0-9]/g,'')+'"]'))filt(h.replace(/[^A-Za-z0-9]/g,''))}
var gb=document.querySelectorAll('[data-g]'),items=[].slice.call(document.querySelectorAll('.g-item'));
gb.forEach(function(x){x.addEventListener('click',function(){gb.forEach(function(y){y.setAttribute('aria-pressed',y===x)});items.forEach(function(i){i.hidden=!(x.dataset.g==='Tümü'||i.dataset.c===x.dataset.g)})})});
var lb=document.getElementById('lb'),cur=0,last=null;
function vis(){return items.filter(function(i){return !i.hidden})}
function show(k){var v=vis();if(!v.length)return;cur=(k+v.length)%v.length;var i=v[cur];document.getElementById('lb-art').innerHTML=i.querySelector('.g-art').innerHTML;document.getElementById('lb-cap').textContent=i.dataset.c+' · '+i.dataset.cap}
function open(i){last=i;lb.hidden=false;show(vis().indexOf(i));lb.querySelector('.lb-x').focus()}
function close(){lb.hidden=true;if(last)last.focus()}
if(lb){items.forEach(function(i){i.addEventListener('click',function(){open(i)})});
lb.querySelector('.lb-x').addEventListener('click',close);lb.querySelector('.lb-p').addEventListener('click',function(){show(cur-1)});lb.querySelector('.lb-n').addEventListener('click',function(){show(cur+1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)})}
})();
