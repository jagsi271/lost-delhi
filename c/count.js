/* A visit counter (GoatCounter: no cookies, nobody identified). The number sits in the lower right corner, too small to read unless you zoom in. */
(function(){'use strict';
var P='/lost-delhi',G='https://kahaan.goatcounter.com';
window.goatcounter={path:P,title:'The Museum of Lost Delhi',no_events:true};
var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter=G+'/count';document.body.appendChild(s);
fetch(G+'/counter/'+encodeURIComponent(P)+'.json').then(function(r){return r.json()}).then(function(d){if(d.count==null)return;
 var e=document.createElement('div');e.className='tally';e.setAttribute('aria-hidden','true');e.textContent=d.count+(d.count==='1'?' visit':' visits');document.body.appendChild(e)}).catch(function(){});
})();
