// Tijdelijke feestversiering: verschijnt alleen van 15 december t/m 6 januari en verdwijnt daarna vanzelf.
(function(){
  var d=new Date(),m=d.getMonth()+1,g=d.getDate();
  if(!((m===12&&g>=15)||(m===1&&g<=6)))return;
  var h=document.querySelector('.hero');if(!h)return;
  h.classList.add('feest');
  var en=document.documentElement.lang==='en',jaar=m===12?d.getFullYear()+1:d.getFullYear();
  // Lichtsnoer: een doorhangende draad met lampjes in de kleuren van de site
  var kl=['#2f6b4f','#c9973f','#a3402a','#c9973f'],w=1200,n=24,p='',l='';
  for(var i=0;i<n;i++){
    var x=(i+.5)*w/n,y=14+Math.sin((i%6+.5)/6*Math.PI)*20,c=kl[i%4];
    l+='<g class="lamp" style="color:'+c+';animation-delay:-'+(Math.random()*8).toFixed(1)+'s;animation-duration:'+(3.5+Math.random()*4).toFixed(1)+'s"><rect x="'+(x-2.5)+'" y="'+(y-1)+'" width="5" height="5" rx="1" fill="#8d7d63"/><ellipse cx="'+x+'" cy="'+(y+10)+'" rx="5.5" ry="8" fill="'+c+'"/></g>';
  }
  for(var s=0;s<4;s++){var a=s*w/4;p+='M'+a+',0 Q'+(a+w/8)+',52 '+(a+w/4)+',0 '}
  var sn=document.createElement('div');sn.className='snoer';sn.setAttribute('aria-hidden','true');
  sn.innerHTML='<svg viewBox="0 0 '+w+' 70" preserveAspectRatio="none"><path class="draad" d="'+p+'"/>'+l+'</svg>';
  // De lampjes volgen de draad: zet ze op de juiste hoogte van de boog
  h.prepend(sn);
  // Laat het snoer aan de onderrand van het menu hangen (vaste balk op de computer, gewone balk op de telefoon)
  function hang(){var nv=document.querySelector('nav');sn.style.top=(nv&&getComputedStyle(nv).position==='fixed'?nv.offsetHeight-1:0)+'px'}
  hang();addEventListener('resize',hang);
  var dr=sn.querySelector('.draad');
  sn.querySelectorAll('.lamp').forEach(function(gr,i){var x=(i+.5)*w/n,t=0,lo=0,hi=dr.getTotalLength();for(var k=0;k<30;k++){t=(lo+hi)/2;if(dr.getPointAtLength(t).x<x)lo=t;else hi=t}var y=dr.getPointAtLength(t).y,e=gr.querySelectorAll('rect,ellipse');e[0].setAttribute('y',y-1);e[1].setAttribute('cy',y+10)});
  // Sneeuw: een paar dozijn vlokjes
  var vl=document.createElement('div');vl.className='sneeuw';vl.setAttribute('aria-hidden','true');
  var hh=h.offsetHeight+20,v='';
  for(var j=0;j<70;j++){v+='<i style="left:'+(Math.random()*100)+'%;--s:'+(3+Math.random()*4).toFixed(1)+'px;--t:'+(9+Math.random()*9).toFixed(1)+'s;--d:-'+(Math.random()*18).toFixed(1)+'s;--x:'+(Math.random()*60-30).toFixed(0)+'px;--h:'+hh+'px;opacity:'+(.5+Math.random()*.45).toFixed(2)+'"></i>'}
  vl.innerHTML=v;h.prepend(vl);
  // Groet onder de introtekst
  var ht=h.querySelector('.ht');
  if(ht){var gr=document.createElement('div');gr.className='feestgroet';
    gr.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.4 5 5.6.8-4 3.9.9 5.5L12 14.6 7.1 17.2l.9-5.5-4-3.9 5.6-.8z"/></svg>'+(en?'Happy holidays and all the best for '+jaar:'Fijne feestdagen en een goed '+jaar);
    ht.appendChild(gr)}
})();
