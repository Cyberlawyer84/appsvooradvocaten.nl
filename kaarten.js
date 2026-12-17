// Kalender: maart met 4 lege vakjes vooraan; bezette dagen lichten een voor een op
(function(){var k=document.getElementById('kal');if(!k)return;var x,bezet=[3,4,5,12,18,19,20],h='';
for(var i=0;i<4;i++)h+='<i class="l"></i>';
for(var d=1;d<=31;d++){var n=bezet.indexOf(d);h+=n<0?'<i></i>':'<i class="b" style="--d:'+(n*0.35)+'s"></i>'}
k.innerHTML=h})();
// QR-code (alleen decoratie, niet scanbaar): drie hoekblokken plus een vast patroon
(function(){var q=document.getElementById('qrc');if(!q)return;var y,N=11,h='',s=7;
function hoek(r,c){var a=[[0,0],[0,N-3],[N-3,0]];for(var i=0;i<3;i++){var y=r-a[i][0],x=c-a[i][1];if(y>=0&&y<3&&x>=0&&x<3)return !(y===1&&x===1)}return null}
for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=hoek(r,c);if(v===null){s=(s*37+11)%101;v=s%2===0}
h+=v?'<i class="z" style="--d:'+((r+c)*0.03).toFixed(2)+'s"></i>':'<i></i>'}
q.innerHTML=h})();
// Alleen bewegen als de kaart in beeld is
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('speelt',e.isIntersecting)})},{threshold:.2});
document.querySelectorAll('.app-card').forEach(function(c){io.observe(c)});
