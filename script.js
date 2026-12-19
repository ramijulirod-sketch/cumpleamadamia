(()=>{
const $=i=>document.getElementById(i),ctx=$('c').getContext('2d'),W=320,H=180;
const R=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x|0,y|0,w|0,h|0)};
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
const mk=f=>{const o=document.createElement('canvas');o.width=W;o.height=H;f(o.getContext('2d'));return o};
const sky=(c,K,h)=>K.forEach((k,i)=>R(c,0,i*h,W,h,k));
const grass=(c,a,b)=>{R(c,0,a,W,b-a,'#4fa43f');let j=0;for(let y=a;y<b;y+=16,j++){let i=0;for(let x=0;x<W;x+=16,i++)if((i+j)&1)R(c,x,y,16,Math.min(16,b-y),'#57ad47')}sd=11;for(let i=0;i<300;i++){const x=rnd()*W,y=a+rnd()*(b-a);R(c,x,y,1,2,rnd()<.5?'#3f8c33':'#72c452')}};
const flw=(c,n,a,b)=>{const K=['#fff','#ffd84d','#ff7a9a','#ff5a4d'];sd=5;for(let i=0;i<n;i++){const x=rnd()*(W-4)|0,y=(a+rnd()*(b-a))|0,k=K[rnd()*4|0];R(c,x+1,y,1,1,k);R(c,x,y+1,3,1,k);R(c,x+1,y+2,1,1,k);R(c,x+1,y+1,1,1,'#ffd84d')}};
const tree=(c,x,y)=>{R(c,x-4,y-26,8,26,'#7a4a21');R(c,x-2,y-26,2,26,'#5e3818');R(c,x-22,y-52,44,28,'#2f7d32');R(c,x-16,y-62,32,12,'#2f7d32');R(c,x-26,y-44,52,14,'#2f7d32');R(c,x-14,y-50,10,6,'#3f9a42');R(c,x+4,y-40,10,6,'#3f9a42');R(c,x-20,y-38,8,5,'#3f9a42')};
const bench=(c,x,y)=>{R(c,x,y-16,32,4,'#8b5a2b');R(c,x,y-10,32,4,'#a8703a');R(c,x+2,y-6,3,8,'#5b3a1e');R(c,x+27,y-6,3,8,'#5b3a1e');R(c,x+2,y-16,2,10,'#5b3a1e');R(c,x+28,y-16,2,10,'#5b3a1e')};
const skyD=['#79c4ea','#8fd3f4','#a6dcf7'];
const BG={};
BG.menu = new Image();
BG.menu.src = "oruro.png";
BG.park = new Image();
BG.park.src = '6 de octubre.png';
BG.cafe = new Image();
BG.cafe.src = 'fermin.png';
BG.beach = new Image();
BG.beach.src = 'rancheria.png';
BG.picnic = new Image();
BG.picnic.src = 'virgen.png';
BG.night=mk(c=>{sky(c,['#0d1033','#121744','#171d52','#1d2563','#232c72'],24);for(let d=-10;d<=10;d++){const w=Math.sqrt(100-d*d)*2;R(c,262-w/2,36+d,w,1,'#fff6c8')}
sd=21;for(let x=0;x<W;x+=18){const h=24+(rnd()*34|0);R(c,x,110-h,16,h,'#10143a');for(let y=110-h+4;y<106;y+=8){if(rnd()<.5)R(c,x+3,y,3,3,'#ffd84d');if(rnd()<.5)R(c,x+10,y,3,3,'#ffd84d')}}
R(c,0,110,W,70,'#1f4a2c');R(c,0,138,W,42,'#3a3f5a');for(let x=0;x<W;x+=24)R(c,x,138,2,42,'#333852');R(c,24,40,3,100,'#222');R(c,293,40,3,100,'#222');
R(c,138,138,44,4,'#e8e0d0');R(c,157,142,6,20,'#c9c0ae');R(c,144,136,8,2,'#fff');R(c,168,136,8,2,'#fff');R(c,159,130,2,8,'#fff')});
BG.wed = new Image();
BG.wed.src = 'soca.png';
sd=2;const ST=[...Array(45)].map(()=>[rnd()*W|0,rnd()*90|0]);
const OU={m:{hair:'#4a2c17',shirt:'#010611',pants:'#3d393c'},l:{hair:'#302104',shirt:'#020814',pants:'#1a317e',long:1},w:{hair:'#4a2c17',shirt:'#1f1f2b',pants:'#1f1f2b',tie:'#d4476b'},v:{hair:'#1b1b24',shirt:'#fff',dress:1,long:1,veil:1},d:{hair:'#ff0000',shirt:'#d40000',pants:'#8b0000',devil:1}};
function person(x,y,o,s,ph){const Y=Math.sin((t+ph)/200)>0?0:-1,r=(a,b,w,h,k)=>R(ctx,a,b+Y,w,h,k),sk='#f0c29a';
ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(s,s);R(ctx,-7,-1,14,2,'rgba(0,0,0,.25)');
if(o.dress){r(-7,-14,14,12,o.shirt)}else{r(-4,-10,3,10,o.pants);r(1,-10,3,10,o.pants)}
r(-4,-2,3,2,'#222');r(1,-2,3,2,'#222');r(-5,-22,10,10,o.shirt);r(-7,-21,2,8,o.shirt);r(5,-21,2,8,o.shirt);r(-7,-13,2,2,sk);r(5,-13,2,2,sk);
if(o.devil){R(ctx,-7,-38,2,8,'#fff');R(ctx,5,-38,2,8,'#fff');R(ctx,-8,-40,4,2,'#ffd84d');R(ctx,4,-40,4,2,'#ffd84d');}
if(o.tie){r(-1,-22,3,3,'#fff');r(0,-19,1,6,o.tie)}
r(-4,-30,8,8,sk);r(-5,-32,10,4,o.hair);r(-5,-30,2,3,o.hair);r(3,-30,2,3,o.hair);
if(o.long){r(-5,-30,2,14,o.hair);r(3,-30,2,14,o.hair)}
r(-2,-27,1,2,'#222');r(1,-27,1,2,'#222');r(-1,-24,2,1,'#c0505a');r(-3,-25,1,1,'#f08a8a');r(2,-25,1,1,'#f08a8a');
if(o.veil){r(-6,-33,12,2,'#fff');r(-6,-33,2,22,'rgba(255,255,255,.75)');r(4,-33,2,22,'rgba(255,255,255,.75)')}
ctx.restore()}
const HT=['01010','11111','11111','01110','00100'];
const heart=(x,y,s,k)=>HT.forEach((r,j)=>[...r].forEach((v,i)=>v==='1'&&R(ctx,x+i*s,y+j*s,s,s,k)));
const cloud=(x,y)=>{R(ctx,x,y+4,30,8,'#fff');R(ctx,x+5,y,18,6,'#fff');R(ctx,x+16,y+2,12,5,'#fff')};
const GS=[[34,128],[70,128],[250,128],[286,128],[22,152],[58,152],[262,152],[298,152]].map((p,i)=>({x:p[0],y:p[1],o:{hair:['#4a2c17','#1b1b24','#c9a24a','#8a4a2a'][i%4],shirt:['#e8a33d','#5aa469','#8e5ac8','#d4476b','#3b6fd4','#e86a3d'][i%6],pants:'#44485a',dress:i%2,long:i%2}}));
const S=[
{id:'park',t:'CAPÍTULO 1 · EL LIBRO',y:152,o:['m','l'],p:[220,250],L:[
['N','Es de noche  Julian camina por la 6 de octubre.',[220,250]],
['N','De pronto, a Andrea se le cae un libro el cuento de la.'],
['M','¡Oye, se te cayó esto!',[230,260]],
['L','¡Gracias! Es un libro que estoy  leyendo.'],
['M','¿De qué trata?'],
['L','un régimen teocrático y autoritario surgido tras una crisis de fertilidad donde las mujeres pierden casi todos sus derechos y las pocas fértiles son obligadas a procrear para la élite.un régimen teocrático y autoritario surgido tras una crisis de fertilidad donde las mujeres pierden casi todos sus derechos y las pocas fértiles son obligadas a procrear para la élite.'],
['?','¿Qué responde Julian?',[
['Debe tener una triste historia.',[['M','Debe tener una triste historia. ¿Me lo prestas algún día?'],['L','¡Claro! Pero me lo devuelves, ¿eh?']]],
['Si la lei, te apetece comer',[['M','Si la lei, te apetece comer '],['L','que bien claro comamos']]]]],
['L','Te gusta la ranga?.',null,1],
['M','Claro me encanta.'],
['N','Y la ranga los reunio para el resto de sus dias.']]},
{id:'cafe',t:'CAPÍTULO 2 · Api',y:165,o:['m','l'],p:[0,340],L:[
['N','Dias despues, Julian invita a tomar Api con  Pastel a  Andrea.',[180,210],0],
['L','¡Qué lugar tan cultural y que rico nunca visite Oruro.'],
['M','Aquí hacen el mejor Api del mundo.'],
['?','¿Con pastel o buñuelo?',[
['Los dos pastel.',[['N','Pedimos dos pasteles.'],['L','A esto se  le pone azucar.']]],
['Uno con pastel otro con buluelo.',[['N','Los dos deciden quien pastel y buñuelo.'],['L','Yo quiero pastel']]]]],
['N','Mientras toman  el  api Andrea se quema.',null,1],
['L','Esta muy calienteeee.'],
['M','jajaj  si hay  que pedir un vasito para enfriarlo.']]},
{id:'beach',t:'CAPÍTULO 3 · RANCHERIA',y:170,o:['m','l'],p:[-20,340],L:[
['N','Pasan las semanas   y van a comer a la rancheria.',[185,205],0],
['L','Me encanta este tipo de comidas'],
['M','Obvio  la rancheria es lo mas  rico que  hay aunque  tenga grasa.'],
['L','Si  muy rico muuuy'],
['?','¿Quieren en plato??',[
['Si dos de 15 por favor.',[['N','Aca estan  sus platos joveneees.']]],
['Uno de 20 otro de  15.',[['N','Julian come otro mas  de 20.']]]]],
['M','Quieres refresco',[185,195],1],
['L','¡Sí! ¡Mil veces sí!'],
['N','Y así, otro dia mas  de  una  historia de Oruro.']]},
{id:'picnic',t:'CAPÍTULO 4 · COSAS DE NOVIOS',y:158,o:['d','l'],p:[-20,340],L:[
['N','Pasan los meses. Viven mil aventuras juntos: viajes, películas, bailes todo',[135,185],0],
['N','Hoy visitan el monumento a la virgen del socavon es Carnavales.'],
['L','Te queda muy bien  el traje.'],
['M','Siii soy el  mejor diablo'],
['?','Julian te da pañuelo',[
['Recibes  su  pañuelo.',[['N','Se abrazan y si alguien te a  hablado de  amor eterno en  el Carnaval  acorte  negra de este diablo de la fratenidad.']]],
['no.',[['N','Que malaaaa']]]]],
['L','Ya  quiero que estemos mucho  mas tiempo.',null,1],
['M','Contigo, hasta el último día.']]},
{id:'night',t:'CAPÍTULO 5 · LA GRAN PREGUNTA',y:165,o:['m','l'],p:[-20,340],L:[
['N','Pasan los años. Una noche estrellada, Julian invita a Andre a una cena en la terraza.',[120,200],0],
['L','Julian, ¿qué es todo esto? ¡Está precioso!'],
['M','Andrea, desde aquel día que te conoci, mi vida es mejor.',null,1],
['N','Julian saca una pequeña caja con un anillo brillante.'],
['M','Andrea, esta no es broma  no?'],
['?','¿Qué responde Andrea?',[
['¡Sí, claro que sí!',[['L','¡Sí, claro que sí! ¡Quiero pasar mi vida contigo!']]],
['No.',[['L','que mala']]]]],
['N','Y ACEPTA y son  felices Y SE CASAran   en Oruro.']]},
{id:'wed',t:'CAPÍTULO 6 · EL GRAN DÍA',y:150,o:['w','v'],p:[143,177],L:[
['N','Llega el día más esperado. Familia y amigos se reúnen en la basilica menor del socavon.',null,1],
['M','Estás hermosa.'],
['L','Y tú muy elegante. Estoy tan emocionada...'],
['N','Frente a todos, prometen cuidarse, respetarse y quererse siempre.'],
['M','Prometo hacerte reír todos los días.'],
['L','Prometo ser tu hogar, pase lo que pase.'],
['N','Los declaran marido y mujer. ¡Lluvia de confeti!',null,2],
['N','Andrea y Julian se casaron. Y vivieron felices para siempre.']]}];
const NM={M:'JULIAN',L:'ANDREA',N:'NARRADOR','?':'TÚ DECIDES'},CL={M:'#3b6fd4',L:'#d4476b',N:'#7a6a3a','?':'#2a2a2a'};
let state='menu',sc=-1,li=0,lines=[],typing=null,choosing=false,tm=0,hOn=1,hs=[],cf=[],pos={m:140,l:180},tar={m:140,l:180};
function fin(){clearInterval(tm);typing=null;$('nx').classList.remove('hide')}
function say(w,s){const e=$('who');e.textContent=NM[w];e.style.background=CL[w];e.classList.remove('hide');$('opts').innerHTML='';$('nx').classList.add('hide');$('txt').textContent='';clearInterval(tm);typing=s;let i=0;tm=setInterval(()=>{i++;$('txt').textContent=s.slice(0,i);if(i>=s.length)fin()},24)}
function choose(l){choosing=true;clearInterval(tm);typing=null;const e=$('who');e.textContent=NM['?'];e.style.background=CL['?'];e.classList.remove('hide');$('txt').textContent=l[1];$('nx').classList.add('hide');const o=$('opts');o.innerHTML='';
l[2].forEach(op=>{const b=document.createElement('button');b.className='btn';b.textContent='▶ '+op[0];b.onclick=ev=>{ev.stopPropagation();choosing=false;o.innerHTML='';lines.splice(li+1,0,...op[1].map(a=>a.slice()));next()};o.appendChild(b)})}
function show(){const l=lines[li];if(l[0]==='?')return choose(l);if(l[2])tar={m:l[2][0],l:l[2][1]};if(l[3]!==undefined)hOn=l[3];say(l[0],l[1])}
function next(){if(choosing)return;if(typing!==null){$('txt').textContent=typing;fin();return}li++;if(li>=lines.length){sc+1<S.length?startScene(sc+1):endGame();return}show()}
function startScene(i){sc=i;const s=S[i];lines=s.L.map(a=>a.slice());li=-1;pos={m:s.p[0],l:s.p[1]};tar={m:s.p[0],l:s.p[1]};hOn=0;const ch=$('chap');ch.textContent=s.t;ch.classList.remove('on');void ch.offsetWidth;ch.classList.add('on');next()}
function start(){$('menu').classList.add('hide');state='play';hs=[];cf=[];startScene(0)}
function endGame(){state='end';$('who').classList.add('hide');$('nx').classList.add('hide');$('txt').textContent='Gracias por jugar. Esta historia de amor terminó con una boda.';$('end').classList.remove('hide')}
function toMenu(){$('end').classList.add('hide');$('menu').classList.remove('hide');state='menu';sc=-1;hs=[];cf=[];hOn=1;pos={m:140,l:180};tar={m:140,l:180};$('who').classList.add('hide');$('nx').classList.add('hide');$('txt').textContent='Pulsa INICIAR para comenzar la historia.'}
$('go').onclick=e=>{e.stopPropagation();start()};
$('back').onclick=e=>{e.stopPropagation();toMenu()};
$('stage').onclick=()=>{if(state==='play')next()};
$('box').onclick=()=>{if(state==='play')next()};
addEventListener('keydown',e=>{if(state==='play'&&!choosing&&(e.key===' '||e.key==='Enter')){e.preventDefault();next()}});
function loop(ts){t=ts;const id=state==='menu'?'menu':S[sc].id,F=id==='menu'?{y:168,o:['m','l']}:S[sc];
ctx.drawImage(BG[id],0,0,320,180);
if(id===''||id==='picnic'||id==='wed')for(let k=0;k<3;k++)cloud(((t/(80+k*40)+k*130)%380)-50,8+k*14);
if(id==='night'){ST.forEach((s,i)=>{if(((t/400+i)|0)%4)R(ctx,s[0],s[1],1,1,'#fff')});for(let i=0;i<20;i++){if(((t/500+i)|0)%5)R(ctx,i*16+4,22+Math.round(5*Math.sin((i%6)/6*Math.PI)),2,3,i%2?'#ffd84d':'#ff7a9a')}R(ctx,159,126+((t/120|0)%2),2,3,'#ffb347')}
pos.m+=(tar.m-pos.m)*.06;pos.l+=(tar.l-pos.l)*.06;
if(id==='wed')GS.forEach((g,i)=>person(g.x,g.y-(hOn===2?Math.abs(Math.sin(t/150+i))*4:0),g.o,.7,i*90));
person(pos.m,F.y,OU[F.o[0]],1,0);person(pos.l,F.y,OU[F.o[1]],1,300);
if(hOn&&Math.random()<.05)hs.push({x:(pos.m+pos.l)/2+(Math.random()-.5)*24,y:F.y-36,v:.25+Math.random()*.3,s:1+(Math.random()*2|0)});
hs=hs.filter(h=>{h.y-=h.v;h.x+=Math.sin(h.y/9)*.3;heart(h.x|0,h.y|0,h.s,h.s>1?'#ff4d6d':'#ff8fa3');return h.y>-12});
if(hOn===2)for(let i=0;i<3;i++)cf.push({x:Math.random()*W,y:-4,vy:.6+Math.random(),vx:(Math.random()-.5)*.6,k:['#ff4d6d','#ffd84d','#5ac8fa','#7bd88f','#fff'][Math.random()*5|0]});
cf=cf.filter(p=>{p.y+=p.vy;p.x+=p.vx;R(ctx,p.x,p.y,2,2,p.k);return p.y<H});
requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
