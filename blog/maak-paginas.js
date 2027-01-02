/* Maakt van elk bericht in posts.js een eigen pagina, in het Nederlands en Engels,
   en werkt de sitemap bij. Opnieuw uitvoeren na elke wijziging in posts.js:
     node blog/maak-paginas.js                                                        */
const fs=require('fs'),path=require('path'),vm=require('vm'),B=require('./blog.js');
const R=path.join(__dirname,'..'),SITE='https://appsvooradvocaten.nl',VERSIE=5;
const lees=f=>{const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),c);return c.POSTS};
const P={nl:lees('blog/posts.js'),en:lees('en/blog/posts.js')};
const X={
 nl:{terug:'← Alle berichten',app:'Bekijk app →',deel:'Deel op LinkedIn',kop:'Kopieer link',gek:'Gekopieerd',ook:'Meer over ',straks:'Dit bericht verschijnt op ',disc:'Transparantie: dit is geen betaalde samenwerking of affiliate. Ik heb geen financiële betrokkenheid bij de hier besproken app en ontvang er niets voor.'},
 en:{terug:'← All posts',app:'View app →',deel:'Share on LinkedIn',kop:'Copy link',gek:'Copied',ook:'More about ',straks:'This post will be published on ',disc:'Transparency: this is not a paid partnership or affiliate. I have no financial involvement with the app discussed here and receive nothing for it.'}};
const nav={},voet={};
for(const l of['nl','en']){const h=fs.readFileSync(path.join(R,l==='en'?'en/blog/index.html':'blog/index.html'),'utf8');
  nav[l]=h.match(/<nav>[\s\S]*?<\/nav>/)[0];voet[l]=h.match(/<footer>[\s\S]*?<\/footer>/)[0]}
const links=[];
for(const l of['nl','en'])for(const p of P[l]){
  const a=l==='en'?'nl':'en',ander=P[a].filter(x=>x.date===p.date)[P[l].filter(x=>x.date===p.date).indexOf(p)],x=X[l],e=B.esc;
  for(const v of['slug','topic','platform','intro'])if(!p[v]&&!(v==='platform'&&p.topic==='achtergrond'))throw Error(`"${p.title}" mist het veld ${v}`);
  if(!ander)throw Error(`Geen ${a}-versie met datum ${p.date}`);
  const pad=B.T[l].base+p.slug+'/',url=SITE+pad,apad=B.T[a].base+ander.slug+'/';
  const ogf=`/blog/og/${l}-${p.slug}.png`,og=SITE+(fs.existsSync(R+ogf)?ogf:l==='en'?'/og-image-en.png':'/og-image.png');
  const nl=l==='nl'?pad:apad,en=l==='en'?pad:apad,k=B.topic(p);
  const ook=P[l].filter(y=>y!==p&&B.topic(y)===k).sort((y,z)=>y.date<z.date?1:-1).map(y=>B.kaart(y,l,` data-d="${y.date}" hidden`)).join('');
  const n=nav[l].replace(new RegExp(`href="${B.T[a].base}"`),`href="${apad}"`);
  const ld=JSON.stringify({'@context':'https://schema.org','@type':'BlogPosting',headline:p.title,description:p.intro,datePublished:p.date,inLanguage:l,image:og,url,author:{'@type':'Person',name:'Jeroen Gunning'}}).replace(/</g,'\\u003c');
  const h=`<!DOCTYPE html>
<html lang="${l}">
<!-- Automatisch gemaakt door blog/maak-paginas.js; wijzig de tekst in posts.js. -->
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${e(p.title)} — Apps voor Advocaten</title>
  <meta name="description" content="${e(p.intro)}">
  <meta name="theme-color" content="#f5efe4">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="nl" href="${SITE+nl}">
  <link rel="alternate" hreflang="en" href="${SITE+en}">
  <link rel="alternate" hreflang="x-default" href="${SITE+nl}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Apps voor Advocaten">
  <meta property="og:locale" content="${l==='en'?'en_GB':'nl_NL'}">
  <meta property="og:title" content="${e(p.title)}">
  <meta property="og:description" content="${e(p.intro)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${og}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
  <link rel="icon" href="/favicon-32.png?v=2" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css?v=8">
  <link rel="stylesheet" href="/blog/blog.css?v=${VERSIE}">
  <script type="application/ld+json">${ld}</script>
</head>
<body>

${n}

<section class="bl"><div class="con">
<article class="bl-art" data-d="${p.date}" style="${B.kleur(p)}">
  <a class="bl-terug" href="${B.T[l].base}">${x.terug}</a>
  <p class="bl-leeg" id="bl-straks" hidden>${x.straks}${B.datum(p.date,l)}.</p>
  <div id="bl-inhoud" class="bl-art" style="display:contents">
  ${B.vlak(p)}
  <a class="bl-o" href="${B.T[l].base}?t=${k}">${B.naam(k,l)}</a>
  <h1>${e(p.title)}</h1>
  ${B.labels(p,l)}
  ${p.app||p.link?`<div class="bl-app">${p.app?`<strong>${e(p.app)}</strong>`:''}${p.link?`<a href="${e(p.link)}">${x.app}</a>`:''}</div>`:''}
  <div class="bl-body">${p.body}</div>
  <div class="bl-voet">${B.datum(p.date,l)} · Jeroen Gunning${p.type==='tip'&&!p.nodisc?`<p>${x.disc}</p>`:''}</div>
  <div class="bl-deel"><a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener">${x.deel}</a><button type="button" id="bl-kopieer" data-u="${url}" data-k="${x.gek}">${x.kop}</button></div>
  </div>
</article>
<div class="bl-ook" hidden><h2>${x.ook}${B.naam(k,l).toLowerCase()}</h2><div class="bl-grid">${ook}</div></div>
</div></section>

${voet[l]}

<script src="/blog/blog.js?v=${VERSIE}"></script>
<script>BLOG.bericht();</script>
<!-- Cloudflare Web Analytics --><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "ef8eed3faf3d45708bfdc234f0f8e7bd"}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
`;
  fs.mkdirSync(R+pad,{recursive:true});fs.writeFileSync(R+pad+'index.html',h);
  const vandaag=new Date().toLocaleDateString('sv-SE');
  if(p.date<=vandaag)links.push(`  <url>
    <loc>${url}</loc>
    <lastmod>${p.date}</lastmod>
    <xhtml:link rel="alternate" hreflang="nl" href="${SITE+nl}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE+en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE+nl}"/>
  </url>`);
}
let s=fs.readFileSync(R+'/sitemap.xml','utf8').replace(/\n?  <!-- blog:begin -->[\s\S]*?<!-- blog:eind -->/,'');
fs.writeFileSync(R+'/sitemap.xml',s.replace('</urlset>',`  <!-- blog:begin -->\n${links.join('\n')}\n  <!-- blog:eind -->\n</urlset>`));
console.log(`${P.nl.length+P.en.length} pagina's gemaakt, ${links.length} in de sitemap.`);
