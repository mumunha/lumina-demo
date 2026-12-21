const lines=[
["O Leo está sozinho. Escolha um brinquedo para brincar com ele!","Que alegria! Você chamou o Leo para brincar. Jesus nos ensina a amar o próximo."],
["As flores da Bia estão com sede. Toque no regador!","Olha só! As flores se abriram. Que bom cuidar da natureza juntos!"],
["A Bia perdeu o ursinho. Onde ele está?","Você achou o ursinho! Ajudar um amigo é um gesto de amor."],
["As maçãs caíram! Toque nas três maçãs para ajudar o Leo.","Oba! Juntos, enchemos a cesta. Agora tem maçã para todo mundo!"],
["Anoiteceu! Acorde os três vaga-lumes para iluminar o caminho.","Você iluminou o caminho dos amigos! Cada gesto de amor é uma luz."],
["Seu jardim floresceu! Vamos espalhar esse carinho lá fora?","Vamos brincar de novo?"],
["Toque na seta para continuar.","Tente tocar no ursinho.","Toque no regador azul.","Toque na maçã vermelha.","Toque no vaga-lume.","Vamos brincar mais amanhã!"]
]

const bug=(w=135)=>svg(`<g stroke="#245453" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M63 41Q67 16 52 14M80 41Q92 12 102 22"/><circle cx="51" cy="14" r="4" fill="#285754"/><circle cx="103" cy="22" r="4" fill="#285754"/></g>
<g fill="white" stroke="#97dae0" stroke-width="2"><ellipse cx="103" cy="80" rx="32" ry="13" transform="rotate(-35 103 80)"/><ellipse cx="104" cy="97" rx="23" ry="11" transform="rotate(12 104 97)"/><ellipse cx="37" cy="75" rx="30" ry="13" transform="rotate(33 37 75)"/></g>
<circle cx="58" cy="107" r="29" fill="#fff799" opacity=".58"/><ellipse cx="59" cy="104" rx="21" ry="23" fill="#ffbc26"/><circle cx="58" cy="109" r="16" fill="#ffed62"/><ellipse cx="53" cy="113" rx="7" ry="4" fill="#fffbbd"/>
<g transform="rotate(9 70 65)"><rect x="48" y="70" width="43" height="30" rx="14" fill="#207367"/><path d="M55 87Q36 95 31 80M84 86q16 11 21-2" stroke="#215958" fill="none" stroke-width="7" stroke-linecap="round"/>
<rect x="32" y="31" width="79" height="59" rx="29" fill="#f6a425"/><rect x="32" y="29" width="79" height="57" rx="28" fill="#ffcf39"/><ellipse cx="71" cy="63" rx="34" ry="23" fill="#ffe57a"/>
<g fill="#193f40"><ellipse cx="55" cy="59" rx="5" ry="7"/><ellipse cx="86" cy="59" rx="5" ry="7"/><path d="M63 65q8 3 15 0Q71 82 63 65"/></g><g fill="white"><circle cx="54" cy="56" r="2"/><circle cx="85" cy="56" r="2"/></g><g fill="#ff9880"><ellipse cx="46" cy="68" rx="6" ry="3.5"/><ellipse cx="95" cy="68" rx="6" ry="3.5"/></g></g>
<path fill="#ffb625" d="M16 26l3 9 8 3-8 3-3 9-3-9-8-3 8-3zm103 82 2 6 6 2-6 2-2 7-2-7-6-2 6-2z"/>`,w,w,'0 0 140 140')

const $=id=>document.getElementById(id),svg=(inside,w=100,h=100,box='0 0 100 100')=>'<svg aria-hidden="true" viewBox="'+box+'">'+inside+'</svg>'
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const circle=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const ellipse=(x,y,a,b,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`
const path=(d,fill,stroke='none',w=0)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const line=(d,c,w)=>path(d,'none',c,w)
const group=(x,y,s,inside,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inside}</g>`
const star=(x,y,s,c='#ffdc53')=>group(x,y,s,path('M0-13Q2-2 10 0Q2 2 0 13Q-2 2-10 0Q-2-2 0-13',c))
const colors=['#ff756e','#ffb32d','#a87bec','#ff8bad','#55baf4']
const flower=(i,empty=false)=>times(6,j=>group(0,0,1,ellipse(0,-9,5.6,8,empty?'#ffffffae':colors[i%5]),60*j))+circle(0,0,6,empty?'#94cbdc':'#ffef7d')
const sprout=(i,bloom=true)=>line('M0 0 Q-4-22 0-38','#278357',4)+path('M0-4Q-22-4-24-21Q-3-21 0-4Q2-26 23-23Q20-6 0-4','#299861')+(bloom?group(0,-40,1.3,flower(i)):ellipse(0,-37,6,11,'#45a762'))
function land(night){
const tree=group(0,0,1,ellipse(0,0,65,13,'#40896345')+path('M-14 0L-9-75L-45-124L-5-93L10-160L12-88L57-116L15-64L19 0Z','#a56039')+line('M-4-3L0-57','#ca8050',8)+circle(0,-140,91,'#288f69')+circle(-50,-126,54,'#329e6d')+circle(53,-141,52,'#329e6d')+circle(-12,-175,78,'#53be68')+circle(51,-170,49,'#54bd68')+circle(-60,-174,46,'#5ac76c')+circle(-5,-207,45,'#80d96e')+ellipse(-50,-200,22,13,'#86dc72')+times(7,i=>ellipse((i*51)%140-70,-110-i*17,8,4,'#97df79')))
const cloud=ellipse(0,0,60,12,'#fffdf3')+circle(-18,-10,19,'#fffdf3')+circle(8,-18,26,'#fffdf3')+circle(30,-8,16,'#fffdf3')
return `<svg class="land" viewBox="0 0 400 780" preserveAspectRatio="none"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${night?'#35458c':'#7bd7ff'}"/><stop offset="1" stop-color="${night?'#e9a8cf':'#e3faf5'}"/></linearGradient><linearGradient id="meadow" x2="0" y2="1"><stop stop-color="#c4ed76"/><stop offset="1" stop-color="#68ca80"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h400v470H0z"/>
${night?times(25,i=>star((i*193)%400,10+i*13,.28+i%4*.1,'white'))+circle(320,266,36,'#fff5b1')+circle(334,254,32,'#967fb5'):circle(330,270,58,'#fff6b363')+circle(330,270,43,'#ffed8b')+group(11,194,1.1,cloud)+group(384,115,.8,cloud)+group(313,311,.78,cloud)+group(92,291,.59,cloud)}
${path('M0 301Q126 287 269 423L0 480','#74cda6')+path('M0 451Q304 265 400 334V480H0','#84d595')+path('M0 381Q180 350 400 440V535H0','#98dc77')}
${line('M0 391Q185 426 400 387','#eed097',10)+times(16,i=>group(i*28-10,365+24*Math.sin(i/5),1,path('M-7 52V0L0-8L7 0V52Z','#ffe8b6')))}
<path d="M0 404Q204 444 400 403V780H0Z" fill="url(#meadow)"/>
${path('M230 422Q51 489 230 558T190 780H370Q460 645 284 557T251 422','#ffdf965c')}
${group(2,452,.95,tree)+group(412,449,.79,tree)}
${times(60,i=>group(i*113%400,438+i*67%330,.48+i%4*.12,path('M0 0Q-10-1-12-9Q-4-10 0 0Q0-12 10-14Q10-4 0 0','#55b771')))}
${times(12,i=>group(i%2?393-i*4:3+i*4,464+i*25,.48+.07*(i%4),sprout(i)))}
${times(14,i=>circle(i*34-18,783+14*Math.sin(i),40+i%3*8,i%2?'#37aa72':'#47b86a'))}
${times(9,i=>group(i*51,790+Math.sin(i)*14,.68+i%3*.2,sprout(i)))}
${night?'<path d="M0 0H400V780H0Z" fill="#201957" opacity=".29"/>':''}</svg>`}
function kid(girl,happy,wave=false){
const skin=girl?'#a95938':'#ffb67b',shade=girl?'#90452e':'#e89262',hair=girl?'#38213a':'#58312c',shirt=girl?'#fb6571':'#279fc9'
return svg(ellipse(80,204,62,9,'#285f433d')+
times(2,i=>group(i?97:63,152,1,line('M0 0v36',skin,15)+line('M0 27v10','#fff7d8',16)+path('M-10 36Q-3 30 8 34L16 41Q19 50 11 50H-8Q-14 50-10 36',girl?'#683c73':'#e35b37')+line('M-9 48H13','#fff7de',4),i?-4:4))+
path('M46 133H114L112 166H85L80 154L75 166H48Z','#335586')+
line(wave?'M53 119Q33 130 16 99':'M53 119L30 146',skin,14)+circle(wave?16:30,wave?99:146,10,skin)+line('M105 120Q118 139 132 129',skin,14)+circle(132,129,10,skin)+
path('M57 105L38 117L45 135L54 130L49 151Q80 162 111 151L106 130L119 136L126 117L103 105Z',shirt)+
(girl?path('M56 108L63 128H98L103 108L110 112L106 130L121 166Q76 180 40 166L55 131L50 112Z','#ffae36')+circle(64,131,3,'white')+circle(97,131,3,'white'):line('M60 140H100','#77dbea',5))+
group(80,68,1,
(girl?circle(-51,-32,27,hair)+circle(52,-32,27,hair)+circle(-42,-19,14,'#ffb332')+circle(42,-19,14,'#ffb332'):'')+
ellipse(0,-8,58,55,hair)+circle(-51,7,12,skin)+circle(51,7,12,skin)+ellipse(0,4,51,46,shade)+ellipse(0,1,51,46,skin)+
(girl?times(6,i=>circle(-48+i*19,-25-Math.sin(i*.63)*17,15,hair))+group(40,-42,.78,flower(1)):path('M-52 0Q-71-48-31-52Q-52-64-15-58Q24-78 47-42Q63-27 49-3L36-24Q14-14 2-26Q-14-7-38-15L-48 5Z',hair)+line('M-32-39Q-21-48-7-47','#80452e',6))+
times(2,i=>group(i?21:-21,5,1,ellipse(0,0,6.3,8.6,'#301f30')+circle(-2,-3,2.6,'white')+ellipse(i?12:-12,12,9,4,girl?'#ef826d':'#ff8d77')+line(happy?'M-6-14Q0-18 6-14':i?'M-5-18L6-14':'M-6-14L5-18',hair,3)))+
(happy?path('M-12 18Q0 22 12 18Q9 33 0 33Q-9 33-12 18','#55233a')+path('M-7 29Q0 23 7 29Q0 37-7 29','#ff8092'):line('M-7 26Q0 19 7 26','#662f39',3.3)),girl?4:-4),160,220,'0 -6 160 222')}

const ink='#422837'
const ball=svg(circle(50,50,44,'#fff8df')+path('M7 57Q56 67 63 8Q90 16 94 49Q54 53 38 92Q12 83 7 57','#ff6357')+path('M10 32Q25 48 54 47Q33 21 36 8Q16 16 10 32M56 93Q62 62 52 49Q78 60 90 71Q79 90 56 93','#1daacc')+circle(52,49,13,'#ffcb38')+ellipse(32,24,9,5,'#ffffffa8'))
const bear=svg(ellipse(50,65,24,27,'#b46c3d')+ellipse(50,69,16,18,'#ffdc93')+times(2,i=>group(i?1:99,0,1,circle(i?24:-24,18,14,'#b96e3b')+circle(i?24:-24,18,8,'#ffbc75')+circle(i?22:-22,61,11,'#e99647')+circle(i?29:-29,82,14,'#d28440')+circle(i?29:-29,82,8,'#ffd599')))+ellipse(50,35,32,27,'#dc934b')+circle(38,32,4,ink)+circle(62,32,4,ink)+ellipse(50,45,14,10,'#ffe1a0')+ellipse(50,41,5,4,ink)+line('M45 48Q50 53 55 48',ink,2))
const kite=svg(line('M48 64Q84 74 56 90Q47 94 37 87','#734473',3)+path('M49 2L91 29L49 74L8 29Z','#ffbd23')+path('M49 2L91 29H49V74L8 29H49Z','#f95675')+line('M49 2V74M8 29H91','#fff1b9',3)+path('M79 70L56 80V62L79 88Z','#25b798'))
const can=svg(line('M34 41Q30 13 15 31Q-5 57 31 69','#1589c8',9)+path('M60 58L84 29L94 36L69 82Z','#219ce0')+path('M80 33L75 23L83 15L100 32L94 42Z','#1178bb')+path('M20 35H73V79Q71 92 48 91Q20 91 20 79Z','#30baf3')+ellipse(46,35,27,6,'#157cbd')+group(47,63,1,flower(1)))
const apple=svg(line('M50 30Q49 14 42 10','#753b31',6)+path('M51 24Q48 2 76 7Q74 24 51 24','#159451')+path('M50 28C12 6-2 55 27 86Q38 95 50 89Q71 99 84 68C104 26 71 14 50 28','#ef3944')+ellipse(37,53,21,25,'#ff524b')+line('M26 49Q26 39 34 38','#ffa786',7))
const basket=n=>svg(line('M16 55Q50-28 84 55','#a76a30',7)+times(n,i=>group([6,43,26][i],[19,19,1][i],.5,apple.replace('<svg ','<svg width="100" height="100" ')))+path('M6 48H94L83 85Q80 94 50 94Q20 94 17 85Z','#cc7c30')+line('M8 48H92M18 66H82M24 82H76','#ffbf56',9))
const icons={sound:line('M13 39H30L52 20V80L30 61H13ZM66 37Q79 50 66 63M77 24Q100 50 77 76','#186b65',8),mute:line('M13 39H30L52 20V80L30 61H13ZM68 40L88 60M88 40L68 60','#186b65',8),lock:line('M30 48V34a20 20 0 1 1 40 0V48','#186b65',10)+path('M17 41H83V90H17Z','#186b65')+circle(50,64,7,'white'),play:path('M23 16Q23 6 34 12L87 44Q96 50 87 56L34 89Q23 95 23 84Z','#713f19'),next:line('M16 50H84M55 19L86 50L55 81','#713f19',15),hand:path('M35 52V17Q44 3 52 17V39Q62 33 65 44Q75 39 79 51Q92 50 89 65L84 84Q68 100 41 90L14 60Q12 49 22 47L35 57Z','white','#604768',5)}
const icon=k=>svg(icons[k])
let level=-1,won=false,found=[],choice=0,sound=true,ctx,serial=0,timer,tipTimer
const today=()=>new Date().toDateString()
let profile={day:today(),plays:0,pro:false}
try{Object.assign(profile,JSON.parse(localStorage.getItem('lumina2')))}catch{}
function save(){try{localStorage.setItem('lumina2',JSON.stringify(profile))}catch{}}
function quota(){if(profile.day!==today()){profile.day=today();profile.plays=0;save()}return profile.pro||profile.plays<3}
function stop(){serial++;$('voice').onended=null;clearTimeout(timer);$('voice').pause();window.speechSynthesis?.cancel()}
function say(i,j){
stop();if(!sound)return
const v=$('voice'),ticket=serial
v.src=''+i+j+'.mp3'
v.play().catch(()=>{if(ticket===serial&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(lines[i][j]);u.lang='pt-BR';speechSynthesis.speak(u)}})}
function chime(win){
if(!sound)return
try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume()
;(win?[523,659,784,1047]:[659,880]).forEach((f,i)=>{const t=ctx.currentTime+i*.1,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.36);o.start(t);o.stop(t+.4)})}catch{}}
const pos=(x,y,w)=>`left:${x}%;top:${y}%;width:${w}%`
const art=(content,x,y,w,cls='prop')=>`<div class="${cls}" style="${pos(x,y,w)}">${content}</div>`
const hero=(g,x,y,w,happy=true)=>art(kid(g,happy,happy),x,y,w,'actor'+(won?' joy':''))
const bush=(i,bloom)=>svg(group(40,65,1,sprout(i,bloom)),80,80,'0 0 80 80')
const flowers=n=>'<div class="flowers">'+times(5,i=>svg(group(21,21,1,flower(i,i>=n)),42,42,'0 0 42 42'))+'</div>'
const message=()=>level===-1?'':`<button class="bubble" onclick="repeat()">${art(bug(),11,50,33,'light')}${lines[level][+won]}<small>${icon('sound')} Ouvir de novo</small></button>`
function repeat(){sound=true;setIcon();say(level,+won)}
function setIcon(){$('sound').innerHTML=icon(sound?'sound':'mute');$('sound').setAttribute('aria-label',sound?'Desligar som':'Ligar som')}
function toggle(){sound=!sound;setIcon();if(!sound)stop();else if(level>=0)repeat();else chime(false)}
const btn=(label,fn,cls='cta',name='')=>`<button class="${cls}" onclick="${fn}" ${name?'aria-label="'+name+'"':''}>${label}</button>`
const playButton=()=>!quota()?'<div class="cta rest">Até amanhã!</div>':btn(icon('play')+(level<0?'Brincar':'De novo!'),'begin()')
const toys=[[ball,bear,kite],[ball,can,kite],[kite,ball,bear]]
const names=[['Bola','Ursinho','Pipa'],['Bola','Regador','Pipa'],['Pipa','Bola','Ursinho']]
function object(i){
const multi=level>2
const [x,y]=!multi?[19+31*i,80]:level===3?[[17,76],[51,84],[83,72]][i]:[[19,41],[80,48],[32,77]][i]
const name=multi?(level===3?'Maçã ':'Vaga-lume ')+(i+1):names[level][i]
return `<button id="obj${i}" class="toy ${multi?'free':''}" aria-label="${name}" style="${pos(x,y,multi?22:25)}" onclick="touchToy(${i})">${multi?(level===3?apple:bug()):toys[level][i]}</button>`}
function scene(){
if(level===-1)return `<div class="title"><b>Lum<i>i</i>na</b><div>O jardim da Luz</div></div>`+art(bug(),50,39,34,'light')+hero(true,26,59,42)+hero(false,74,59,42)+art(ball,50,70,21,'reward')+playButton()
if(level===5)return hero(true,22,49,38)+hero(false,78,49,38)+art(bug(),50,39,25,'light')+times(5,i=>art(bush(i,true),12+i*19,67+4*(i%2),29,'reward'))+playButton()
let s=''
if(!level)s=won?hero(true,23,51,39)+hero(false,77,51,39)+art(toys[0][choice],50,choice===2?41:61,24,choice===0?'prop bouncing':'reward'):hero(false,50,49,49,false)
if(level===1)s=hero(true,24,48,41)+times(3,i=>art(bush(i,won),51+17*i,55+4*(i%2),29,won?'reward':'prop'))+(won?art(can,54,37,22,'prop pouring')+times(7,i=>'<i class="drop" style="left:'+(62+i*2)+'%;animation-delay:'+i*.1+'s"></i>'):'')
if(level===2)s=hero(true,50,49,46,won)+(won?art(bear,53,55,25,'reward'):'')
if(level===3)s=hero(false,30,49,39)+art(basket(found.length),68,57,36,'basket prop')
if(level===4)s=hero(false,52,52,33)+hero(true,78,65,31)+times(found.length,i=>art(bug(),[13,28,72][i],[59,40,34][i],16,'light'))
if(!won)return s+times(3,i=>found.includes(i)?'':object(i))
return s+art(bush(level,true),50,73,28,'reward')+btn(icon('next'),'advance()','cta next','Continuar')}
function draw(){
clearTimeout(tipTimer)
$('play').innerHTML=land(level===4)+`<div class="hud"><button class="round" id="sound" onclick="toggle()"></button>${level<0||level===5?btn(icon('lock')+' Adultos','gate()','parents'):flowers(level+Number(won))}</div>`+message()+scene()
setIcon()
if(level>=0&&!won&&level<5)tipTimer=setTimeout(hint,level===0?1800:3800)
}
function hint(){
document.querySelector('.hint')?.remove()
const target=level<3?$('obj'+level):document.querySelector('.toy')
target?.insertAdjacentHTML('beforeend','<span class="hint">'+icon('hand')+'</span>')}
function celebrate(){
$('play').insertAdjacentHTML('beforeend',times(22,i=>`<div class="spark" style="${pos(10+i*37%80,56+i*13%30,4+i%5)};--dx:${i%2?1:-1}${i*7%9}px;animation-delay:${i*.03}s">${svg(star(50,50,4,colors[i%5]))}</div>`))
}
function begin(){
if(!quota()){draw();say(6,5);return}
level=0;won=false;found=[];draw();say(0,0)}
function touchToy(i){
if(won||found.includes(i))return
if((level===1||level===2)&&i!==level){say(6,level===1?2:1);hint();return}
choice=i;found.push(i)
if(level>=3&&found.length<3){draw();chime(false);return}
won=true
if(level===4&&!profile.pro){quota();profile.plays++;save()}
draw();celebrate();chime(true);say(level,1)
if(sound)$('voice').onended=()=>{if(won&&sound){timer=setTimeout(()=>{if(won)say(6,0)},1800);$('voice').onended=null}}}
function advance(){level++;won=false;found=[];$('voice').onended=null;draw();say(level,0);if(level===5){celebrate();if(!quota())$('voice').onended=()=>{$('voice').onended=null;say(6,5)}}}

function panel(html){stop();$('play').inert=true;$('family').innerHTML='<section class="panel" role="dialog" aria-modal="true">'+html+btn('Voltar','back()','')+'</section>'}
function back(){$('family').innerHTML='';$('play').inert=false;draw()}
function gate(){
const a=12+Math.floor(Math.random()*7),b=3+Math.floor(Math.random()*6)
panel(`<h2>Área dos adultos</h2><p>Para entrar, quanto é ${a} × ${b}?</p><input type="text" inputmode="numeric" placeholder="Resultado" id="answer" aria-label="Resultado"><div id="error" role="alert"></div>`+btn('Entrar','check('+a*b+')','main'))}
function check(n){if(+$('answer').value!==n){$('error').textContent='Confira a conta.';return}adult()}
function adult(){quota()
panel(`<h2>O jardim da Luz</h2><p>Cinco aventuras inspiradas no capítulo XI de <i>O Evangelho segundo o Espiritismo</i>, de Allan Kardec. Uma adaptação livre para brincar junto.</p><p><b>Depois da brincadeira</b><br>Quem você gostaria de convidar para brincar hoje?</p><small>Cada rodada inclui as cinco cenas. As tentativas são livres. O plano e o número de rodadas ficam neste navegador.</small><p><b>Grátis</b> · 3 rodadas por dia. Hoje, ${profile.plays} de 3 usadas.</p><p><b>Lumina Pro ${profile.pro?'ativo':''}</b> · Rodadas ilimitadas por R$ 14,90/mês.</p><small>Demonstração com preço ilustrativo. Sem compra ou cobrança real.</small>`+btn(profile.pro?'Voltar ao gratuito':'Simular Pro','changePlan()','main')+btn('Tela inicial','home()',''))}
function changePlan(){profile.pro=!profile.pro;save();adult()}
function home(){level=-1;won=false;back()}
draw()
