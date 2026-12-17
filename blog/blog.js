/* Gedeeld door de Nederlandse en Engelse blog: kaarten, filters en zoeken.
   Wordt ook gebruikt door maak-paginas.js om de losse berichten te maken. */
var BLOG=(function(){
  var TOPICS={
    documenten:['#2f6b4f','#dfeae2','Dossier en documenten','Files and documents'],
    bestanden:['#8a5a0b','#f7e6c8','Bestanden en opruimen','Tidying up files'],
    bediening:['#2f5d86','#dde7f0','Slimmer werken','Working smarter'],
    typen:['#6a4a86','#e9e1f0','Typen en kopiëren','Typing and copying'],
    privacy:['#a3402a','#f6e0d8','Privacy en beveiliging','Privacy and security'],
    uren:['#1f6b70','#d8eae9','Uren en rekenen','Hours and sums'],
    achtergrond:['#5f5547','#ebe3d5','Achtergrond','Background']};
  var T={
    nl:{base:'/blog/',maand:'jan feb mrt apr mei jun jul aug sep okt nov dec'.split(' '),nieuw:'Nieuwste bericht',in:'Ingebouwd',alles:'Alles',een:' bericht',meer:' berichten',leeg:'Geen berichten gevonden. Probeer een ander woord of kies "Alles".',toon:'Toon meer berichten',of:'Mac en iPhone'},
    en:{base:'/en/blog/',maand:'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),nieuw:'Latest post',in:'Built in',alles:'All',een:' post',meer:' posts',leeg:'No posts found. Try another word or choose "All".',toon:'Show more posts',of:'Mac and iPhone'}};
  // Kleine iconen per onderwerp (in de kleur van het onderwerp); ze bewegen kort bij laden en bij hover.
  var IC={
    documenten:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 16h5"/><rect class="c-lak" x="8" y="11" width="8" height="2.4" fill="currentColor" stroke="none"/>',
    bestanden:'<path d="M3 9h7l2 2h9v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><rect class="c-file" x="9" y="2" width="6" height="8" rx="1" fill="#fff"/>',
    bediening:'<path d="M6 3l12 8-5 1.5L10 18z"/><circle class="c-klik" cx="6" cy="3" r="3" fill="currentColor" stroke="none"/>',
    typen:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><rect class="c-typ" x="6" y="11" width="10" height="2.2" rx="1" fill="currentColor" stroke="none"/><path class="c-cur" d="M18 9.5v5"/>',
    privacy:'<rect x="5" y="11" width="14" height="10" rx="2"/><path class="c-beugel" d="M8 11V7a4 4 0 018 0v4"/>',
    uren:'<circle cx="12" cy="12" r="9"/><path class="c-wijzer" d="M12 12V7"/><path d="M12 12h3"/>',
    achtergrond:'<path class="c-lamp" d="M9 17h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>'};
  function ico(k){return '<svg class="bl-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'}
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  function datum(d,l){var p=d.split('-');return +p[2]+' '+T[l].maand[p[1]-1]+' '+p[0]}
  function topic(p){return TOPICS[p.topic]?p.topic:'achtergrond'}
  function naam(k,l){return TOPICS[k][l==='en'?3:2]}
  function kleur(p){var t=TOPICS[topic(p)];return '--k:'+t[0]+';--s:'+t[1]}
  function vlak(p){var i=p.icon?(p.icon.charAt(0)==='/'?p.icon:'/blog/'+p.icon):'/apple-touch-icon.png';return '<div class="bl-vlak"><img src="'+esc(i)+'" alt="" width="132" height="132"></div>'}
  function labels(p,l){var pl=p.platform==='beide'?T[l].of:p.platform;return '<div class="bl-lab">'+(pl?'<span>'+pl+'</span>':'')+(p.builtin?'<span>'+T[l].in+'</span>':'')+'<time datetime="'+p.date+'">'+datum(p.date,l)+'</time></div>'}
  function kaart(p,l,extra){return '<a class="bl-k" href="'+T[l].base+p.slug+'/" style="'+kleur(p)+'"'+(extra||'')+'>'+vlak(p)+'<div class="bl-tx"><div class="bl-o">'+naam(topic(p),l)+'</div><h3>'+esc(p.title)+'</h3><p>'+esc(p.intro||'')+'</p>'+labels(p,l)+'</div></a>'}
  function vandaag(){var d=new Date(),z=function(n){return (n<10?'0':'')+n};return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())}

  function overzicht(){
    var l=document.documentElement.lang==='en'?'en':'nl',t=T[l],nu=vandaag(),STAP=9;
    // Berichten met een datum in de toekomst blijven verborgen tot die dag.
    var posts=POSTS.filter(function(p){return p.date<=nu&&p.slug}).sort(function(a,b){return a.date<b.date?1:-1});
    posts.forEach(function(p){p._z=(p.title+' '+(p.app||'')+' '+naam(topic(p),l)+' '+p.body.replace(/<[^>]+>/g,' ')).toLowerCase()});
    var u=new URLSearchParams(location.search),$=function(i){return document.getElementById(i)};
    var st={t:TOPICS[u.get('t')]?u.get('t'):'',p:u.get('p')==='Mac'||u.get('p')==='iPhone'?u.get('p'):'',q:u.get('q')||'',n:+u.get('n')||STAP};
    var q=$('bl-q');q.value=st.q;
    function past(p,zonder){
      return (zonder||!st.t||topic(p)===st.t)&&(!st.p||p.platform===st.p||p.platform==='beide')&&
        st.q.toLowerCase().split(/\s+/).every(function(w){return p._z.indexOf(w)>=0})}
    function teken(){
      var f=posts.filter(function(p){return past(p)}),basis=posts.filter(function(p){return past(p,1)}),los=st.t||st.p||st.q,kop='',rest=f;
      if(!los&&f.length){var p=f[0];rest=f.slice(1);
        kop='<a class="bl-uit" href="'+t.base+p.slug+'/" style="'+kleur(p)+'">'+vlak(p)+'<div class="bl-tx"><div class="bl-o">'+t.nieuw+' · '+naam(topic(p),l)+'</div><h2>'+esc(p.title)+'</h2><p>'+esc(p.intro||'')+'</p>'+labels(p,l)+'</div></a>'}
      $('bl-ond').innerHTML='<button type="button" data-t="" aria-pressed="'+!st.t+'">'+t.alles+' <span>'+basis.length+'</span></button>'+Object.keys(TOPICS).map(function(k){
        return '<button type="button" data-t="'+k+'" style="--k:'+TOPICS[k][0]+'" aria-pressed="'+(st.t===k)+'">'+ico(k)+''+naam(k,l)+' <span>'+basis.filter(function(p){return topic(p)===k}).length+'</span></button>'}).join('');
      document.querySelectorAll('.bl-seg button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.p===st.p)});
      $('bl-tel').textContent=f.length+(f.length===1?t.een:t.meer);
      $('bl-res').innerHTML=f.length?kop+'<div class="bl-grid">'+rest.slice(0,st.n).map(function(p){return kaart(p,l)}).join('')+'</div>'+(rest.length>st.n?'<button type="button" class="bl-meer">'+t.toon+'</button>':''):'<p class="bl-leeg">'+t.leeg+'</p>';
      // Filters in het adres bewaren, zodat "terug" na een bericht weer hetzelfde overzicht geeft.
      var w=new URLSearchParams();if(st.t)w.set('t',st.t);if(st.p)w.set('p',st.p);if(st.q)w.set('q',st.q);if(st.n>STAP)w.set('n',st.n);
      var s=w.toString();try{history.replaceState(null,'',location.pathname+(s?'?'+s:''))}catch(e){}
    }
    q.addEventListener('input',function(){st.q=q.value.trim();st.n=STAP;teken()});
    $('bl').addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      if('t' in b.dataset){st.t=b.dataset.t;st.n=STAP;teken();var x=document.querySelector('[data-t="'+st.t+'"]');x.focus({preventScroll:true});x.scrollIntoView({block:'nearest',inline:'nearest'})}
      else if('p' in b.dataset){st.p=b.dataset.p;st.n=STAP;teken()}
      else if(b.className==='bl-meer'){var oud=st.n;st.n+=STAP;teken();var k=document.querySelectorAll('.bl-k')[oud];if(k)k.focus({preventScroll:true})}
    });
    teken();
    // Iconen één keer laten bewegen als de knoppen in beeld komen, daarna alleen bij hover
    var ond=$('bl-ond');
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();ond.classList.add('in');setTimeout(function(){ond.classList.remove('in')},1800)}},{threshold:.5});io.observe(ond)}
    ond.addEventListener('mouseover',function(e){var b=e.target.closest('button');if(b&&!b.classList.contains('in')){b.classList.add('in');setTimeout(function(){b.classList.remove('in')},1500)}});
  }

  function bericht(){
    var a=document.querySelector('.bl-art'),nu=vandaag(),n=0;
    if(a.dataset.d>nu){document.getElementById('bl-inhoud').hidden=true;document.getElementById('bl-straks').hidden=false}
    document.querySelectorAll('.bl-ook .bl-k').forEach(function(k){if(k.dataset.d<=nu&&n<3){k.hidden=false;n++}});
    if(n)document.querySelector('.bl-ook').hidden=false;
    var c=document.getElementById('bl-kopieer');
    c.addEventListener('click',function(){navigator.clipboard.writeText(c.dataset.u).then(function(){var o=c.textContent;c.textContent=c.dataset.k;setTimeout(function(){c.textContent=o},2000)})});
  }
  return {TOPICS:TOPICS,T:T,esc:esc,datum:datum,topic:topic,naam:naam,kleur:kleur,vlak:vlak,labels:labels,kaart:kaart,overzicht:overzicht,bericht:bericht};
})();
if(typeof module!=='undefined')module.exports=BLOG;
