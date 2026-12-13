
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

(function(){
 if(document.getElementById('ci-grid')){xfilter({chips:'.xchips [data-f]',items:'.ci',count:'#ci-count',one:'pair',many:'pairs'});
  var m=document.getElementById('xmodal');
  document.querySelectorAll('.dbtn').forEach(function(b){b.addEventListener('click',function(){document.getElementById('xm-t').textContent=b.dataset.t;document.getElementById('xm-d').textContent=b.dataset.d;if(m.showModal)m.showModal();else m.setAttribute('open','')})});
  document.getElementById('xm-x').addEventListener('click',function(){m.close?m.close():m.removeAttribute('open')});
  m.addEventListener('click',function(e){if(e.target===m&&m.close)m.close()});}
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 var A=document.getElementById('sh-art');if(!A)return;d2step(document,calc);var C={"red": ["Cherry", "#FF3B30"], "blue": ["Cobalt", "#2F5BFF"], "yellow": ["Banana", "#FFD60A"], "mint": ["Mint", "#7CF2C9"], "pink": ["Bubblegum", "#FF8AD8"], "orange": ["Tangerine", "#FF8A1F"], "purple": ["Grape", "#8E4DFF"], "navy": ["Navy", "#14142B"]},LN={ankle:['Ankle',12,100],crew:['Crew',14,150],knee:['Knee-high',17,200]};
 function sock(id,main,acc,cuff,pat,Lh,x,rot){
  var d='M0 0 H60 V'+Lh+' H100 Q132 '+Lh+' 132 '+(Lh+28)+' Q132 '+(Lh+56)+' 100 '+(Lh+56)+' H18 Q0 '+(Lh+56)+' 0 '+(Lh+36)+'Z',p='';
  if(pat==='stripes'){for(var y=26;y<Lh+60;y+=22)p+='<rect x="-4" y="'+y+'" width="140" height="10" fill="'+acc+'"/>'}
  if(pat==='dots'){for(var yy=40;yy<Lh+50;yy+=26)for(var xx=(Math.round(yy/26)%2?12:28);xx<130;xx+=32)p+='<circle cx="'+xx+'" cy="'+yy+'" r="6" fill="'+acc+'"/>'}
  if(pat==='zig'){for(var y2=38;y2<Lh+50;y2+=24)p+='<path d="M-4 '+y2+' l16 -10 l16 10 l16 -10 l16 10 l16 -10 l16 10 l16 -10 l16 10" stroke="'+acc+'" stroke-width="6" fill="none"/>'}
  if(pat==='checks'){for(var y3=26,r=0;y3<Lh+60;y3+=16,r++)for(var x3=(r%2?16:0);x3<140;x3+=32)p+='<rect x="'+x3+'" y="'+y3+'" width="16" height="16" fill="'+acc+'"/>'}
  if(pat==='hearts'){for(var y4=46,rr=0;y4<Lh+50;y4+=30,rr++)for(var x4=(rr%2?14:32);x4<130;x4+=36)p+='<path d="M'+x4+' '+(y4+6)+' q-9 -7 -9 -13 a5 5 0 0 1 9 -3 a5 5 0 0 1 9 3 q0 6 -9 13Z" fill="'+acc+'"/>'}
  return '<g transform="translate('+x+' 0) rotate('+rot+' 60 100)"><clipPath id="cp'+id+'"><path d="'+d+'"/></clipPath><path d="'+d+'" fill="'+main+'"/><g clip-path="url(#cp'+id+')">'+p+'<path d="M-4 '+(Lh+30)+' Q20 '+(Lh+18)+' 40 '+(Lh+70)+' L-4 '+(Lh+70)+'Z" fill="'+acc+'" stroke="#14142B" stroke-width="3"/><path d="M92 '+Lh+' Q96 '+(Lh+28)+' 90 '+(Lh+60)+' H140 V'+Lh+'Z" fill="'+acc+'" stroke="#14142B" stroke-width="3"/><rect x="-4" y="-2" width="70" height="28" fill="'+cuff+'" stroke="#14142B" stroke-width="4"/></g><path d="'+d+'" fill="none" stroke="#14142B" stroke-width="5" stroke-linejoin="round"/></g>'}
 function calc(){var pt=document.querySelector('[name=pt]:checked').value,c1=C[document.querySelector('[name=c1]:checked').value],c2=C[document.querySelector('[name=c2]:checked').value],c3=C[document.querySelector('[name=c3]:checked').value],ln=LN[document.querySelector('[name=ln]:checked').value],n=d2val('pairs'),gift=document.getElementById('gift').checked;
  var Lh=ln[2];A.innerHTML='<svg viewBox="0 0 320 '+(Lh+110)+'" role="img" aria-label="Your sock pair: '+pt+' pattern in '+c1[0]+', '+c2[0]+' accents and a '+c3[0]+' cuff"><rect width="320" height="'+(Lh+110)+'" rx="18" fill="#FFFAF0"/><path d="M20 28 Q160 54 300 24" stroke="#14142B" stroke-width="4" fill="none"/><g transform="translate(40 40)">'+sock(1,c1[1],c2[1],c3[1],pt,Lh,0,-3)+'</g><g transform="translate(160 44)">'+sock(2,c1[1],c2[1],c3[1],pt,Lh,0,3)+'</g></svg>';
  var base=ln[1],pc=pt==='plain'?0:2,per=base+pc,sub=per*n,disc=n>=3?sub*.1:0,t=sub-disc+(gift?3:0);
  var h='<li><span>'+ln[0]+' socks × '+n+'</span><b>'+d2euro(base*n)+'</b></li>'+(pc?'<li><span>Custom pattern × '+n+'</span><b>+'+d2euro(pc*n)+'</b></li>':'')+(disc?'<li><span>3+ pairs discount 10%</span><b>−'+d2euro(disc)+'</b></li>':'')+(gift?'<li><span>Gift wrap</span><b>+€3</b></li>':'');
  document.getElementById('sh-lines').innerHTML=h;document.getElementById('sh-total').textContent=d2euro(t);document.getElementById('sh-note').textContent=n>=3?'Discount applied: 10% off.':'Add '+(3-n)+' more pair'+(3-n>1?'s':'')+' for 10% off.'}
 document.querySelectorAll('[name=pt],[name=c1],[name=c2],[name=c3],[name=ln],#gift').forEach(function(i){i.addEventListener('change',calc)});calc()
})();