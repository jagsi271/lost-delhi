/* The Museum of Lost Delhi. Everything here is an extra: each page reads and links without it. */
(function(){'use strict';
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* the tear */
$('[data-tear]').forEach(function(t){
 var r=t.querySelector('input'),b=t.querySelector('.offbtn'),home=+r.value;b.hidden=false;
 function set(v){t.style.setProperty('--t',Math.max(.001,v/100))}
 function off(){t.classList.add(calm?'gone':'fall');if(!calm)setTimeout(function(){t.classList.add('gone');t.classList.remove('fall')},780);b.textContent='Paste it back';t.off=1;r.value=0;r.setAttribute('aria-valuetext',"Today's layer is off")}
 function back(){t.classList.remove('gone','fall');t.off=0;r.value=home;set(home);b.textContent='Tear it off';r.removeAttribute('aria-valuetext')}
 r.addEventListener('input',function(){if(t.off){t.classList.remove('gone','fall');t.off=0;b.textContent='Tear it off';r.removeAttribute('aria-valuetext')}set(+r.value)});
 r.addEventListener('change',function(){if(+r.value<9)off()});
 b.addEventListener('click',function(){t.off?back():off()});
});
/* the long wall: walk buttons and drag */
var w=document.getElementById('long');
if(w){
 var k=document.querySelector('.walk'),bs=$('button',k),bays=$('.bay',w);k.hidden=false;
 function ends(){bs[0].disabled=w.scrollLeft<8;bs[1].disabled=w.scrollLeft+w.clientWidth>w.scrollWidth-8}
 bs.forEach(function(b){b.addEventListener('click',function(){var d=+b.dataset.walk,x=w.scrollLeft,n=bays.map(function(e){return e.offsetLeft-w.offsetLeft}),to=d>0?n.filter(function(v){return v>x+20})[0]:n.filter(function(v){return v<x-20}).pop();if(to==null)to=d>0?w.scrollWidth:0;w.scrollTo({left:to,behavior:calm?'auto':'smooth'})})});
 w.addEventListener('scroll',ends,{passive:true});ends();
 var sx,sl,mv;w.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;sx=e.clientX;sl=w.scrollLeft;mv=0});
 addEventListener('pointermove',function(e){if(sx==null)return;var d=e.clientX-sx;if(Math.abs(d)>5){mv=1;w.classList.add('drag')}if(mv)w.scrollLeft=sl-d});
 addEventListener('pointerup',function(){sx=null;setTimeout(function(){w.classList.remove('drag')},0)});
 w.addEventListener('dragstart',function(e){e.preventDefault()});w.addEventListener('click',function(e){if(mv){e.preventDefault();mv=0}},true);
}
/* the catalogue */
var fold=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
var f=document.querySelector('[data-find]');
if(f){
 var q=document.getElementById('q'),rows=$('.cat tbody tr'),tb=rows[0].parentNode,c=f.querySelector('.count'),none=document.querySelector('.none'),ix=null,asked;
 function need(){if(asked)return;asked=1;var s=document.createElement('script');s.src='c/index.js';s.onload=function(){ix={};for(var i in window.LD_INDEX)ix[i]=fold(window.LD_INDEX[i]);run()};document.head.appendChild(s)}
 function run(){var t=fold(q.value).split(/\s+/).filter(Boolean),n=0,sel=$('[data-k]',f);rows.forEach(function(r){var s=ix&&ix[r.id]||fold(r.textContent),ok=t.every(function(x){return s.indexOf(x)>=0})&&sel.every(function(o){return !o.value||r.dataset[o.dataset.k]===o.value});r.hidden=!ok;r.style.display=ok?'':'none';n+=ok});c.textContent=n+(n===1?' entry':' entries');none.hidden=!!n}
 q.addEventListener('focus',need);q.addEventListener('input',function(){need();run()});$('[data-k]',f).forEach(function(o){o.addEventListener('change',run)});
 f.querySelector('[data-sort]').addEventListener('change',function(){var v=this.value,L=rows.slice();if(v)L.sort(function(a,b){return v==='az'?a.querySelector('a').textContent.localeCompare(b.querySelector('a').textContent):(a.dataset.y-b.dataset.y)*(v==='old'?1:-1)});L.forEach(function(r){tb.appendChild(r)})});
 var h=/[?&]q=([^&]+)/.exec(location.search);if(h){q.value=decodeURIComponent(h[1]);need();run()}
}
/* the bibliography */
var b=document.querySelector('[data-bib]');
if(b){var bi=b.querySelector('input'),bs2=b.querySelector('select'),bc=b.querySelector('.count'),li=$('.biblist li'),tx=li.map(function(l){return fold(l.textContent)});
 var go=function(){var t=fold(bi.value).split(/\s+/).filter(Boolean),n=0;li.forEach(function(l,i){var ok=(!bs2.value||l.dataset.ty===bs2.value)&&t.every(function(x){return tx[i].indexOf(x)>=0});l.style.display=ok?'':'none';n+=ok});bc.textContent=n+(n===1?' source':' sources')};bi.addEventListener('input',go);bs2.addEventListener('change',go)}
/* the maps */
var maps=$('[data-map]');
if(maps.length){
 var tabs=document.querySelector('.tabs'),tb2=$('button',tabs);tabs.hidden=false;
 function show(k){maps.forEach(function(m){m.hidden=m.id!=='map-'+k});tb2.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.tab===k)})}
 tb2.forEach(function(x){x.addEventListener('click',function(){show(x.dataset.tab)})});
 maps.forEach(function(m){var g=m.querySelector('.ground2'),p=m.querySelector('.pan'),z=1;
  m.querySelector('.ctl input').addEventListener('input',function(){g.style.setProperty('--t',Math.max(.001,this.value/100))});
  $('[data-z]',m).forEach(function(x){x.addEventListener('click',function(){var o=z,cx=(p.scrollLeft+p.clientWidth/2)/g.offsetWidth,cy=(p.scrollTop+p.clientHeight/2)/g.offsetHeight;z=Math.min(4,Math.max(1,z*(x.dataset.z>0?1.5:1/1.5)));if(z!==o){g.style.setProperty('--zoom',z);p.scrollLeft=cx*g.offsetWidth-p.clientWidth/2;p.scrollTop=cy*g.offsetHeight-p.clientHeight/2}})});
  var a;p.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&!e.target.closest('.pin'))a=[e.clientX,e.clientY,p.scrollLeft,p.scrollTop]});addEventListener('pointermove',function(e){if(a){p.scrollLeft=a[2]-e.clientX+a[0];p.scrollTop=a[3]-e.clientY+a[1]}});addEventListener('pointerup',function(){a=null});p.addEventListener('dragstart',function(e){e.preventDefault()})});
 var aim=function(){var e=location.hash.length>1&&document.getElementById(location.hash.slice(1)),m=e&&e.closest('[data-map]');show(m?m.id.slice(4):'walled-city');if(m){var p=m.querySelector('.pan'),g=m.querySelector('.ground2');g.style.setProperty('--zoom',1.6);p.scrollLeft=e.offsetLeft-p.clientWidth/2;p.scrollTop=e.offsetTop-p.clientHeight/2;m.scrollIntoView();e.focus({preventScroll:true})}};
 addEventListener('hashchange',aim);aim();
}
/* the post card */
var pc=document.querySelector('[data-write]');
if(pc&&window.fetch){
 var say=pc.querySelector('.sent'),go2=pc.querySelector('button'),fl=$('textarea,[type=email]',pc),busy=0,done=0;
 pc.addEventListener('submit',function(e){e.preventDefault();if(busy)return;
  if(done){done=0;pc.reset();pc.classList.remove('posted');fl.forEach(function(x){x.readOnly=false});go2.textContent='Post it';say.textContent='';fl[0].focus();return}
  if(!fl[0].value.trim()){fl[0].value='';pc.reportValidity();return}
  busy=1;go2.textContent='Posting';say.className='sent';say.textContent='Your card is on its way.';
  var o={};new FormData(pc).forEach(function(v,k){o[k]=v});
  var ab=new AbortController(),tm=setTimeout(function(){ab.abort()},25000);
  fetch(pc.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o),signal:ab.signal}).then(function(r){return r.json().then(function(j){if(!r.ok||!j.success)throw r.status})}).then(function(){
   done=1;pc.querySelector('[data-day]').textContent=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}).toUpperCase();pc.classList.add('posted');fl.forEach(function(x){x.readOnly=true});go2.textContent='Write another';say.textContent='Sent. Thank you, your card has reached the museum.'
  }).catch(function(x){say.className='sent bad';go2.textContent='Post it again';say.textContent=x===429?'Not sent: too many cards came in just now. Your words are still here, so try again in a few minutes.':'Not sent. Your words are still here. Check your connection and try again in a minute.'}).then(function(){clearTimeout(tm);busy=0})
 })
}
})();
