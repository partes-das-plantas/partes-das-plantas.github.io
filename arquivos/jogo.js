// Jogo da gotinha: raizes -> caule -> folha -> flor. Usa os desenhos de desenhos.js e a tela #c.
window.Jogo=(()=>{
const FALAS={regar:"Oi! Eu sou a gotinha! A plantinha está com sede. Aperte o regador para regar a terra!",terra:"As raízes cresceram! Agora me leve pela terra. Pegue os três nutrientes e chegue até a raiz!",falta:"Ainda falta nutriente! Procure as estrelinhas na terra.",raizok:"Muito bem! A raiz absorveu a água e os nutrientes!",caule:"Vamos subir pelo caule! Gire os canos para a água passar.",q1:"Qual parte segura a planta na terra e absorve a água?",q2:"O caule é a estrada da planta. O que passa por dentro dele?",q3:"O que o caule sustenta lá em cima?",folha:"Chegamos à folha! Ela faz o alimento da planta. Descubra do que ela precisa!",r1:"Eu brilho lá no céu e mando luz para a folha. Quem sou eu?",r2:"Ninguém me vê, mas eu balanço as folhas. Quem sou eu?",r3:"Eu entrei pela raiz e subi pelo caule. Quem sou eu?",folhaok:"Que delícia! Com luz, ar e água, a folha fez o alimento da planta!",ordem:"A planta floresceu! Coloque a história dela em ordem. O que vem primeiro?",certo:"Isso mesmo!",boa:"Muito bem!",quase:"Quase! Pense mais um pouquinho.",fim:"Parabéns, cientista! A semente caiu na terra, e uma nova plantinha nasceu! Você ajudou a planta inteira!"};
const el=i=>document.getElementById(i),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ligado=false,parado=false,cena=null,T=0,ultimo=0,k=1,ox=0,oy=0,alvos=[],foco=-1,ponta=null,festas=[],voz=null,ultimaFala='regar',erros=[0,0,0,0],fase=0,inicioT=0,ger=0;
const sorte=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),mistura=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=sorte(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
// ---------- sons e fala ----------
const vozes={},sons={};
function som(n,v=.6){const a=sons[n]||(sons[n]=new Audio('arquivos/'+n+'.mp3'));try{a.currentTime=0}catch(e){}a.volume=v;a.play().catch(()=>{})}
function fala(id,guarda=true){if(voz)voz.pause();voz=vozes[id]||(vozes[id]=new Audio('arquivos/falas/'+id+'.mp3'));try{voz.currentTime=0}catch(e){}voz.play().catch(()=>{});el('legenda').textContent=FALAS[id];if(guarda)ultimaFala=id}
// espera em tempo do jogo: para junto quando a janela de sair esta aberta
let agenda=[];const depois=(s,fn)=>agenda.push([T+s,fn]);
function festa(x,y,r=170,c='#ffe066'){festas.push([T,x,y,r,c])}
// ---------- toque ----------
function alvo(x,y,w,h,nome,fn){alvos.push({x,y,w,h,nome,fn})}
function dentro(p,a){return Math.abs(p[0]-a.x)<=a.w/2&&Math.abs(p[1]-a.y)<=a.h/2}
const ponto=e=>[(e.clientX*cv.width/innerWidth-ox)/k,(e.clientY*cv.height/innerHeight-oy)/k];
function desce(e){if(!ligado||parado)return;e.preventDefault();foco=-1;ponta=ponto(e);const a=alvos.slice().reverse().find(a=>dentro(ponta,a));if(a)a.fn();else if(cena.toque)cena.toque(ponta)}
function move(e){if(!ligado||parado||!ponta)return;ponta=ponto(e);if(cena.arrasta)cena.arrasta(ponta)}
function sobe(){ponta=null}
function tecla(e){if(!ligado||parado||e.target.closest&&e.target.closest('button'))return;const s={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
 if(s&&cena.seta){e.preventDefault();cena.seta(...s);return}
 if(s&&alvos.length){e.preventDefault();foco=foco<0?0:(foco+(s[0]+s[1])+alvos.length)%alvos.length}
 if((e.key==='Enter'||e.key===' ')&&alvos.length){e.preventDefault();const a=alvos[Math.max(0,foco)];if(a)a.fn()}}
cv.addEventListener('pointerdown',desce);addEventListener('pointermove',move);addEventListener('pointerup',sobe);addEventListener('pointercancel',sobe);addEventListener('keydown',tecla);
// ---------- fundos guardados ----------
function guarda(fn){const o=document.createElement('canvas');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(k,0,0,k,ox,oy);fn();o.width=cv.width;o.height=cv.height;o.getContext('2d').drawImage(cv,0,0);return o}
function poe(o){g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(o,0,0);g.restore()}
function tamanho(){if(!ligado)return;const q=Math.min(devicePixelRatio||1,1.5);cv.width=innerWidth*q;cv.height=innerHeight*q;k=Math.min(cv.width/1920,cv.height/1080);ox=(cv.width-1920*k)/2;oy=(cv.height-1080*k)/2;if(cena&&cena.monta)cena.monta()}
addEventListener('resize',tamanho);
// ---------- pecas de desenho ----------
function caixa(x,y,w,h,r,f,s,l=8){g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,r);g.fillStyle=f;g.fill();if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}}
function texto(t,x,y,tam,cor,peso=800){g.font=`${peso} ${tam}px Fonte`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=cor;g.fillText(t,x,y)}
function rocha(x,y,r,a=0){at(x,y,1,a,()=>{g.beginPath();g.ellipse(0,4,r*1.12,r*.92,0,0,TAU);g.fillStyle='rgba(30,14,5,.4)';g.fill();g.beginPath();g.moveTo(-r,r*.3);g.bezierCurveTo(-r*1.1,-r*.6,-r*.4,-r,r*.1,-r*.86);g.bezierCurveTo(r*.8,-r*.8,r*1.12,-r*.1,r*.96,r*.42);g.bezierCurveTo(r*.7,r*.92,-r*.75,r*.95,-r,r*.3);g.fillStyle=lin(0,-r,0,r,'#d6c6b3','#a8927d','#7c6754');g.fill();g.beginPath();g.ellipse(-r*.3,-r*.42,r*.4,r*.16,-.3,0,TAU);g.fillStyle='rgba(255,255,255,.35)';g.fill()})}
function solzinho(x,y,s,t){at(x,y,s,0,()=>{g.save();g.rotate(t*.3);g.fillStyle='#ffc63a';for(let i=0;i<10;i++){g.rotate(TAU/10);g.beginPath();g.moveTo(-15,-62);g.quadraticCurveTo(0,-104,15,-62);g.fill()}g.restore();circ(0,0,60,rad(-16,-18,84,'#fff3b0','#ffd84d','#ffb92e'));at(0,4,1.2,0,()=>rosto(t,0))})}
function arzinho(x,y,s,t){at(x,y,s,0,()=>{g.lineCap='round';for(const [w,c] of [[26,'#fff'],[15,'#7cc6ee']]){g.strokeStyle=c;g.lineWidth=w;for(const [yy,l,d] of [[-34,60,0],[4,78,1],[42,46,2]]){const b=5*Math.sin(t*3+d);g.beginPath();g.moveTo(-80+b,yy);g.lineTo(l-28+b,yy);g.bezierCurveTo(l+16+b,yy,l+16+b,yy-38,l-14+b,yy-34);g.stroke()}}})}
function bola(x,y,s){at(x,y,s,.3,()=>{circ(0,0,56,rad(-16,-18,84,'#fff','#ffe3e3','#ff9b9b'));g.save();g.beginPath();g.arc(0,0,56,0,TAU);g.clip();g.lineWidth=22;for(const [c,a] of [['#ff5d5d',0],['#4dabf7',2.1],['#51cf66',4.2]]){g.strokeStyle=c;g.beginPath();g.arc(Math.cos(a)*62,Math.sin(a)*62,48,0,TAU);g.stroke()}g.restore();g.beginPath();g.ellipse(-20,-24,12,7,-.6,0,TAU);g.fillStyle='rgba(255,255,255,.8)';g.fill()})}
function minhoquinha(x,y,s,t){at(x,y,s,0,()=>{g.lineCap='round';for(const [w,c] of [[42,'#c45f78'],[34,'#ff9db4']]){g.beginPath();for(let i=0;i<=18;i++){const v=i/18,a=-70+120*v,b=20-10*Math.sin(v*7+t*3)-38*v*v;i?g.lineTo(a,b):g.moveTo(a,b)}g.strokeStyle=c;g.lineWidth=w;g.stroke()}at(48,-20,.72,0,()=>rosto(t,0))})}
function raizinha(x,y,s){at(x,y,s,0,()=>{g.lineCap='round';for(const [e,c] of [[7,'#8a5a30'],[0,'#e8c48e']])for(const [a,b,X,Y,w] of [[0,-55,-4,62,18],[0,-30,-62,24,12],[0,-30,60,28,12],[-3,8,-36,58,9],[-2,4,36,60,9],[-34,3,-70,-4,6],[34,6,72,0,6]]){g.strokeStyle=c;g.lineWidth=w+e;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+X)/2+6,(b+Y)/2-8,X,Y);g.stroke()}caixa(0,-66,150,14,7,'#6dbb52')})}
function semente(x,y,s,a=0){at(x,y,s,a,()=>{g.beginPath();g.moveTo(0,-52);g.bezierCurveTo(46,-22,42,48,0,52);g.bezierCurveTo(-42,48,-46,-22,0,-52);g.fillStyle=lin(-34,-40,34,46,'#c98d52','#94592b','#6b3c1a');g.fill();g.strokeStyle='#5a3115';g.lineWidth=4;g.stroke();g.beginPath();g.ellipse(-12,-8,7,20,.25,0,TAU);g.fillStyle='rgba(255,235,200,.5)';g.fill()})}
function broto(x,y,s,t=0){at(x,y,s,0,()=>{g.lineCap='round';g.strokeStyle='#3f8f33';g.lineWidth=13;g.beginPath();g.moveTo(0,46);g.quadraticCurveTo(-4,10,0,-22);g.stroke();folha(0,-18,.66,-.5+.06*Math.sin(t*2));folha(0,-18,.66,Math.PI+.5-.06*Math.sin(t*2));g.beginPath();g.ellipse(0,52,62,16,0,0,TAU);g.fillStyle='#8a5530';g.fill()})}
function regador(x,y,s,a){at(x,y,s,a,()=>{g.lineCap='round';g.strokeStyle='#1c6fb0';g.lineWidth=20;g.beginPath();g.arc(70,-12,62,-1.35,1.35);g.stroke();g.strokeStyle='#2b8fd6';g.lineWidth=28;g.beginPath();g.moveTo(-64,34);g.lineTo(-150,-54);g.stroke();at(-158,-62,1,-.8,()=>{caixa(0,-6,84,24,10,'#1c6fb0')});g.beginPath();g.moveTo(-72,-62);g.lineTo(72,-62);g.lineTo(88,80);g.quadraticCurveTo(0,98,-88,80);g.closePath();g.fillStyle=lin(-88,0,88,0,'#6cc0f5','#3b9fe3','#1f7cc0');g.fill();g.beginPath();g.ellipse(0,-62,72,15,0,0,TAU);g.fillStyle='#155a92';g.fill();florzinha(0,16,1,.2)})}
function trilha(){const n=['Raízes','Caule','Folha','Flor'],y=72;g.lineCap='round';g.lineWidth=16;for(let i=0;i<3;i++){g.strokeStyle=i<fase?'#4aa336':'rgba(255,255,255,.75)';g.beginPath();g.moveTo(690+i*180+46,y);g.lineTo(690+(i+1)*180-46,y);g.stroke()}
 n.forEach((q,i)=>{const x=690+i*180,s=i===fase?1.12+.05*Math.sin(T*4):.94;at(x,y,s,0,()=>{circ(0,0,46,i<fase?'#4aa336':i===fase?'#ffb23e':'#fff');circ(0,0,38,i<=fase?'#fff':'#e6efe3');g.save();g.globalAlpha=i<=fase?1:.45;[()=>raizinha(0,4,.36),()=>{caixa(0,0,17,56,8,'#6fbd48','#38762a',4);folha(6,4,.26,-.5)},()=>folha(-24,6,.44,-.2),()=>florzinha(0,0,.68,T*.2)][i]();g.restore();if(i<fase){circ(32,-28,16,'#2f8f3a');g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(25,-28);g.lineTo(31,-21);g.lineTo(41,-35);g.stroke()}})})}

// ---------- fase 1a: regar ----------
const BX=90;
function Regar(){let fundo,murcha,n=0,rega=-9,fim=0;const c={
 monta(){fundo=guarda(()=>{g.translate(0,BX);ceu(2);terra(2)});murcha=guarda(()=>{g.save();g.translate(900,CHAO+BX);g.scale(.88,.88);planta(2,{k:1,hum:1});g.restore();g.globalCompositeOperation='source-atop';g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(150,112,48,.58)';g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='source-over'})},
 desenha(){poe(fundo);const v=n?S(cl((T-rega)/1.2)):0,kr=n?lerp((n-1)/3,n/3,v)*1.25:0,vig=n?lerp((n-1)/3,n/3,v):0;
  g.save();g.translate(900,CHAO+BX);g.scale(.88,.88);if(kr>0)desRaizes(kr,.5+.5*Math.sin(T*4));g.restore();
  if(vig>0){g.save();g.translate(900,CHAO+BX);g.scale(.88,.88);planta(T,{k:1,hum:vig<.6?1:0});g.restore()}
  if(vig<1){g.save();g.globalAlpha=1-vig;if(!vig)g.globalAlpha=1;poe(murcha);g.restore()}
  const u=T-rega,ativo=u<1.3;if(ativo)for(let i=0;i<22;i++){const p=(u*1.5+i*.137)%1;if(u<1.1)gota(1050-((i*53)%300),400+p*270,.42*(1-p*.3),.12)}
  g.save();sombra('rgba(20,60,90,.35)',20,8);regador(ativo?1290:1460,ativo?300:400+8*Math.sin(T*3),1.15,ativo?-.42:0);g.restore();
  if(!ativo&&n<3){at(1460,400,1+.04*Math.sin(T*5),0,()=>{g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=9;g.setLineDash([26,20]);g.lineDashOffset=-T*40;g.beginPath();g.arc(-6,0,205,0,TAU);g.stroke();g.setLineDash([])});alvo(1450,400,440,420,'Regar',()=>{n++;rega=T;som('agua',.6);if(n===3&&!fim){fim=1;depois(1.6,()=>{fala('terra');festa(900,CHAO+250,420);som('brilho')});depois(3.4,()=>vai(Terra()))}})}
  gota(430,430+14*Math.sin(T*2.4),2.6,.05*Math.sin(T*2),true,T);
  for(let i=0;i<3;i++)(circ(1370+i*90,640,38,'rgba(255,255,255,.8)'),g.save(),g.globalAlpha=i<n?1:.25,gota(1370+i*90,638,.95,0),g.restore());
 }};return c}

// ---------- fase 1b: caminho pela terra ----------
const MAPA=['S..#...#..*##','##.#.#.#.####','.....#...#..R','.#####.###.##','...#*..#....#','##...#...##*#'],CEL=118,MX=252,MY=222;
const livre=(c,r)=>r>=0&&r<MAPA.length&&c>=0&&c<13&&MAPA[r][c]!=='#';
function Terra(){let fundo,cel=[0,0],de=[0,0],mov=1,dest=null,pego={},bate=-9,bd=[0,0],fim=0,avisou=-9;const X=c=>MX+c*CEL,Y=r=>MY+r*CEL,nut=()=>Object.keys(pego).length;
 function anda(dx,dy){if(mov<1||fim)return false;const [a,b]=cel;if(!livre(a+dx,b+dy)){if(T-bate>.4){bate=T;bd=[dx,dy];som('bate',.45)}return false}
  if(MAPA[b+dy][a+dx]==='R'&&nut()<3){dest=null;if(T-avisou>3){avisou=T;erros[0]++;fala('falta',false);som('erro',.35)}bate=T;bd=[dx,dy];return false}
  de=cel;cel=[a+dx,b+dy];mov=0;return true}
 const mira=p=>{dest=[Math.round((p[0]-MX)/CEL),Math.round((p[1]-MY)/CEL)]};
 return{monta(){fundo=guarda(()=>{g.fillStyle=lin(0,-300,0,1300,'#7d4c2a','#5a341c','#3d2010');g.fillRect(-2000,-2000,6000,6000);for(const [x,y,r,q] of graos){g.fillStyle=q>.5?'rgba(255,214,160,.2)':'rgba(30,12,4,.35)';g.beginPath();g.arc(x,(y-CHAO)*1.35-40,r*1.3,0,TAU);g.fill()}
   g.lineCap='round';for(const [w,c] of [[116,'#4a2712'],[100,'#a87245'],[78,'#ba8453']]){g.strokeStyle=c;g.lineWidth=w;for(let r=0;r<6;r++)for(let q=0;q<13;q++)if(livre(q,r)){g.beginPath();g.moveTo(X(q),Y(r));g.lineTo(X(q)+.1,Y(r));if(livre(q+1,r)){g.moveTo(X(q),Y(r));g.lineTo(X(q+1),Y(r))}if(livre(q,r+1)){g.moveTo(X(q),Y(r));g.lineTo(X(q),Y(r+1))}g.stroke()}}
   for(let r=0;r<6;r++)for(let q=0;q<13;q++)if(!livre(q,r))rocha(X(q)+((q*7+r*3)%5-2)*3,Y(r),42+((q*5+r*11)%4)*3,((q+r*3)%7-3)*.12)})},
 toque:mira,arrasta:mira,seta(x,y){dest=null;anda(x,y)},
 passo(dt){if(mov<1)mov=Math.min(1,mov+dt*6.2);if(mov>=1&&!fim){const q=cel.join(),t=MAPA[cel[1]][cel[0]];if(t==='*'&&!pego[q]){pego[q]=T;som('ding',.6);festa(X(cel[0]),Y(cel[1]),130)}
   if(t==='R'){fim=T;dest=null;fala('raizok');som('brilho');festa(X(12),Y(2),260);depois(4,()=>{fase=1;vai(Caule(0),'caule')})}
   else if(dest){const dx=dest[0]-cel[0],dy=dest[1]-cel[1];if(!dx&&!dy)dest=null;else{const h=[Math.sign(dx),0],v=[0,Math.sign(dy)],o=Math.abs(dx)>=Math.abs(dy)?[h,v]:[v,h];const m=o.find(([a,b])=>(a||b)&&livre(cel[0]+a,cel[1]+b));if(!anda(...(m||o[0])))dest=null}}}},
 desenha(){poe(fundo);const pr=nut()===3;
  // raiz que espera a gotinha
  g.lineCap='round';if(pr){g.save();sombra('rgba(255,236,120,.95)',40+14*Math.sin(T*5))}for(const [e,c] of [[12,'#6d4121'],[0,pr?'#ffe9a8':'#e8c48e']])for(const [x0,y0,x1,y1,w] of [[2100,Y(2)-190,X(12),Y(2),64],[1890,Y(2)-90,1800,Y(2)+150,26],[1960,Y(2)-120,1905,Y(2)+300,24]]){g.strokeStyle=c;g.lineWidth=w+e;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2+30,(y0+y1)/2-24,x1,y1);g.stroke()}if(pr)g.restore();
  if(!pr)at(X(12),Y(2),1,0,()=>{g.globalAlpha=.9;circ(0,0,38,'#6d4121');texto(nut()+'/3',0,2,34,'#ffe9a8')});
  for(let r=0;r<6;r++)for(let q=0;q<13;q++)if(MAPA[r][q]==='*'){const p=pego[q+','+r];if(!p){circ(X(q),Y(r),52,rad(X(q),Y(r),52,'rgba(255,236,130,.8)','rgba(255,236,130,0)'));estrela(X(q),Y(r)+5*Math.sin(T*3+q),2.4,.2*Math.sin(T*2+r),['#ffd23f','#ff7eb6','#8f7bf0'][r%3])}}
  const m=S(mov),b=Math.max(0,1-(T-bate)/.25),x=lerp(X(de[0]),X(cel[0]),m)+bd[0]*16*Math.sin(b*3.1),y=lerp(Y(de[1]),Y(cel[1]),m)+bd[1]*16*Math.sin(b*3.1);
  const s=fim?Math.max(0,1-(T-fim)/1.2):1;circ(x,y+6,54*s,'rgba(150,215,255,.35)');gota(x,y-4,1.5*s,.08*Math.sin(T*6),true,T);
  if(T<c0+9&&mov>=1&&!dest&&cel[0]+cel[1]===0){for(let i=0;i<3;i++){const u=(T*.9+i*.33)%1;g.globalAlpha=Math.sin(u*Math.PI);g.strokeStyle='#fff';g.lineWidth=12;g.lineJoin='round';const q=X(0)+70+u*170;g.beginPath();g.moveTo(q-16,Y(0)-20);g.lineTo(q+6,Y(0));g.lineTo(q-16,Y(0)+20);g.stroke();g.globalAlpha=1}}
 }}}
let c0=0;

// ---------- fase 2: canos do caule ----------
const DX=[0,1,0,-1],DY=[-1,0,1,0],ABRE={I:[0,2],L:[0,1]};
function fazCanos(C,R){const G=[...Array(R)].map(()=>[...Array(C)].map(()=>({t:Math.random()<.4?'I':'L',r:sorte(0,3),g:0})));let c=sorte(0,C-1);const ent=c;let vem=2;
 for(let r=R-1;r>=0;r--){let alvoC=sorte(0,C-1);if(C>1&&alvoC===c&&Math.random()<.75)alvoC=(c+sorte(1,C-1))%C;while(c!==alvoC){const s=alvoC>c?1:3;G[r][c].ab=[vem,s];c+=DX[s];vem=(s+2)%4}G[r][c].ab=[vem,0];vem=2}
 for(const l of G)for(const q of l)if(q.ab){const [a,b]=q.ab;q.t=(a+2)%4===b?'I':'L';q.certo=true}
 const o={G,C,R,ent,sai:c};let v=0;do{for(const l of G)for(const q of l)q.r=sorte(0,3);v++}while((agua(o).ok||agua(o).cam.length>1)&&v<60);return o}
const bocas=q=>ABRE[q.t].map(a=>(a+q.r)%4);
function agua(o){const cam=[];let c=o.ent,r=o.R-1,vem=2;for(let i=0;i<60;i++){const q=o.G[r]&&o.G[r][c];if(!q)return{cam,ok:false};const b=bocas(q);if(!b.includes(vem))return{cam,ok:false,para:[c,r]};const s=b[0]===vem?b[1]:b[0];cam.push([c,r,vem,s]);if(r===0&&s===0&&c===o.sai)return{cam,ok:true};c+=DX[s];r+=DY[s];vem=(s+2)%4}return{cam,ok:false}}
const PERG=[['q1',[['Raiz',(x,y)=>raizinha(x,y,1.25)],['Flor',(x,y)=>florzinha(x,y,2.1,T*.2)],['Folha',(x,y)=>folha(x-75,y+12,1.35,-.2)]]],
 ['q2',[['Água e nutrientes',(x,y)=>{gota(x-48,y,2.1,0);estrela(x+56,y+6,3,T*.6)}],['Pedras',(x,y)=>{rocha(x-26,y+12,54,.1);rocha(x+48,y-14,36,-.3)}],['Minhocas',(x,y)=>minhoquinha(x+6,y,1.15,T)]]],
 ['q3',[['Galhos, folhas e flores',(x,y)=>{g.lineCap='round';g.strokeStyle='#4a9636';g.lineWidth=14;g.beginPath();g.moveTo(x-80,y+60);g.quadraticCurveTo(x,y+30,x+60,y-30);g.stroke();folha(x-30,y+34,.7,-1.3);folha(x+10,y+14,.7,.5);florzinha(x+66,y-36,1.35,T*.2)}],['As raízes',(x,y)=>raizinha(x,y,1.25)],['As nuvens',(x,y)=>{caixa(x,y,300,210,30,'#8fd3f7');nuvem(x,y+8,1)}]]]];
function Caule(andar){const o=fazCanos(...[[3,3],[4,3],[5,4]][andar]),cs=o.R===4?146:190,x0=1060-(o.C-1)*cs/2,y0=(o.R===4?332:352),X=c=>x0+c*cs,Y=r=>y0+r*cs;let fundo,ok=0,porta=0,ordem=mistura([0,1,2]),riscado={},erro=-9,qual=-1,certa=0,mudou=T;
 const tubo=(x,y,b,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.lineJoin='round';const p=b.map(d=>[x+DX[d]*cs/2,y+DY[d]*cs/2]);g.beginPath();g.moveTo(...p[0]);g.quadraticCurveTo(x,y,...p[1]);g.stroke()};
 const sub=()=>{const f=(T-ok)/1.9,n=ag.cam.length,i=Math.min(n-1,Math.floor(f*n)),u=cl(f*n-i),[c,r,a,b]=ag.cam[i],A=[X(c)+DX[a]*cs/2,Y(r)+DY[a]*cs/2],B=[X(c)+DX[b]*cs/2,Y(r)+DY[b]*cs/2],M=[X(c),Y(r)];return[0,1].map(j=>(1-u)**2*A[j]+2*u*(1-u)*M[j]+u*u*B[j])};
 let ag=agua(o);
 return{o,monta(){fundo=guarda(()=>{g.fillStyle=lin(0,0,1920,0,'#4a9636','#8fd362','#c9f09a','#8fd362','#4a9636');g.fillRect(-2000,-2000,6000,6000);g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=10;for(let i=-20;i<40;i++){g.beginPath();g.moveTo(i*96,-600);for(let y=-600;y<1700;y+=60)g.lineTo(i*96+12*Math.sin(y*.006+i),y);g.stroke()}
   caixa(1060,580,Math.max(o.C*cs+110,820),730,48,'rgba(255,255,255,.6)','#38762a',12)})},
 desenha(){poe(fundo);
  // mini planta mostra o andar
  caixa(255,590,300,720,44,'rgba(255,255,255,.75)','#38762a',8);g.save();g.translate(255,850);g.scale(.88,1.02);caixa(0,-235,64,480,26,'#7fc653','#38762a',8);g.restore();florzinha(255,320,1.9,T*.2);raizinha(255,890,.75);
  for(let i=0;i<3;i++){const y=735-i*140,f=i<andar||i===andar&&certa;caixa(255,y,96,70,18,f?'#4aa336':'#fff','#38762a',7);texto(f?'✓':i+1,255,y+2,42,f?'#fff':'#38762a')}
  const gy=735-(andar+(certa?S(cl((T-certa)/1.1)):0))*140;gota(160,gy+5*Math.sin(T*3),1.35,0,true,T);
  if(!porta){
   const xe=X(o.ent),ye=Y(o.R-1)+cs/2,xs=X(o.sai),ys=Y(0)-cs/2;
   for(const [x,y,d] of [[xe,ye+26,1],[xs,ys-26,0]]){caixa(x,y,cs*.42,56,10,'#e9fbd2','#2f6f25',8);if(d||ok)caixa(x,y,cs*.22,56,6,'#49b4f3')}
   const cheio={};ag.cam.forEach(([c,r])=>cheio[c+','+r]=1);
   o.G.forEach((l,r)=>l.forEach((q,c)=>{const x=X(c),y=Y(r);caixa(x,y,cs-12,cs-12,24,cheio[c+','+r]?'#c8ecff':['#fff0b8','#ffd9e8','#e3d8ff','#ffdfc2'][(c+r*2)%4],cheio[c+','+r]?'#49b4f3':['#f2b929','#f27aa9','#9a7bea','#f29a4a'][(c+r*2)%4],6);const gira=Math.max(0,1-(T-(q.tg||-9))/.16);g.save();g.beginPath();g.roundRect(x-cs/2+6,y-cs/2+6,cs-12,cs-12,24);g.clip();g.translate(x,y);g.rotate(-gira*Math.PI/2);g.translate(-x,-y);const b=bocas(q);tubo(x,y,b,cs*.42,'#2f6f25');tubo(x,y,b,cs*.32,'#e9fbd2');if(cheio[c+','+r]){tubo(x,y,b,cs*.22,'#49b4f3');tubo(x,y,b,cs*.07,'#c9efff')}g.restore();
    if(!ok)alvo(x,y,cs-8,cs-8,'Girar cano',()=>{q.r=(q.r+1)%4;q.tg=T;mudou=T;som('gira',.4);ag=agua(o);if(ag.ok){ok=T;som('agua',.6);depois(2.1,()=>{porta=T;fala(PERG[andar][0]);som('pop')})}})}));
   if(!ok&&T-mudou>10){const p=ag.para||(ag.cam.length?null:[o.ent,o.R-1]);if(p&&o.G[p[1]]&&o.G[p[1]][p[0]]){g.strokeStyle='#ff9f1c';g.lineWidth=9+4*Math.sin(T*6);g.beginPath();g.roundRect(X(p[0])-cs/2+6,Y(p[1])-cs/2+6,cs-12,cs-12,24);g.stroke()}}
   if(ok){const p=sub();gota(p[0],p[1],1.5,0,true,T)}else gota(xe,ye+62+4*Math.sin(T*4),1.1,0,true,T)
  }else{const ops=PERG[andar][1];caixa(1060,580,1240,730,48,'#fffdf3','#38762a',12);
   texto('Porta do andar '+(andar+1),1060,292,56,'#38762a');
   ordem.forEach((i,j)=>{const u=pop(T,porta+.12*j),x=1060+(j-1)*390,y=610,cor=['#4dabf7','#f27aa9','#9a7bea'][j],tr=i===qual&&T-erro<.5?14*Math.sin(T*50):0;if(u<=0)return;const bom=certa&&i===0;at(x+tr,y,u*(bom?1.05+.02*Math.sin(T*6):1),0,()=>{g.globalAlpha=riscado[i]||certa&&i?.35:1;caixa(0,0,360,410,36,bom?'#d9f7c4':'#fff',bom?'#2f9e44':cor,12);ops[i][1](0,-46);const pal=ops[i][0],tam=pal.length>14?34:44;if(pal.length>18){const m=pal.lastIndexOf(' ',pal.length*.62|0);texto(pal.slice(0,m),0,118,tam,'#3a4a2a');texto(pal.slice(m+1),0,158,tam,'#3a4a2a')}else texto(pal,0,136,tam,'#3a4a2a');g.globalAlpha=1});
    if(!certa&&!riscado[i]&&u>=1)alvo(x,y,360,410,ops[i][0],()=>{if(i===0){certa=T;som('ding',.7);fala(andar===1?'boa':'certo',false);festa(x,y,300);depois(2.1,()=>{if(andar<2){vai(Caule(andar+1),'caule')}else{fase=2;vai(Folha())}})}else{riscado[i]=1;qual=i;erro=T;erros[1]++;som('erro',.4);fala('quase',false)}})})}
 }}}

// ---------- fase 3: a cozinha da folha ----------
function Folha(){const cha=['r1','r2','r3'],it=[[0,(x,y,s)=>solzinho(x,y,s,T),'Sol'],[1,(x,y,s)=>arzinho(x,y,s*.92,T),'Ar'],[2,(x,y,s)=>gota(x,y,s*2.3,0,true,T),'Água'],[-1,(x,y,s)=>rocha(x,y,62*s,.1),'Pedra'],[-2,(x,y,s)=>bola(x,y,s),'Bola'],[-3,(x,y,s)=>minhoquinha(x,y,s*1.05,T),'Minhoca']],lug=mistura([[250,320],[250,575],[1670,320],[1670,575],[250,830],[1670,830]]);let vez=-1,posto={},erro=-9,qual=9,fim=0,fundo;
 return{inicio(){depois(5.2,()=>{if(vez<0){vez=0;fala(cha[0])}})},monta(){fundo=guarda(()=>{g.fillStyle=lin(0,-300,0,1300,'#6cc5f2','#b9e8fb','#e9f9ee');g.fillRect(-2000,-2000,6000,6000);for(const [x,y,s] of [[520,190,1],[1400,150,1.1],[960,960,1.4],[60,960,1.2],[1850,980,1.2]])nuvem(x,y,s)})},
 desenha(){poe(fundo);const br=fim?cl((T-fim)/1):0;if(br)circ(960,560,620,rad(960,560,620,`rgba(255,244,150,${.9*br})`,'rgba(255,244,150,0)'));
  at(960,560,1+.012*Math.sin(T*2)+(br*.03*Math.sin(T*6)),0,()=>{g.lineCap='round';g.strokeStyle='#4a9636';g.lineWidth=46;g.beginPath();g.moveTo(-440,150);g.quadraticCurveTo(-520,240,-560,560);g.stroke();folha(-470,60,8.4,-.06,br);at(0,-70,2.6,0,()=>rosto(T,0,1.2))});
  for(let i=0;i<3;i++){const x=720+i*240,y=690,p=posto[i],a=i===vez&&!fim;circ(x,y,92+(a?5*Math.sin(T*5):0),a?'#ffb23e':'#2f7d2b');circ(x,y,80,p?'#fffbe0':'#dff5cf');if(!p)texto('?',x,y+4,88,a?'#f07a1c':'#9cc78a')}
  it.forEach((q,j)=>{const [id,des,nome]=q,p=posto[id];let [x,y]=lug[j];x+=8*Math.sin(T*1.3+j);y+=12*Math.sin(T*1.7+j*2);if(p){const u=S(cl((T-p)/.6));des(lerp(x,720+id*240,u),lerp(y,690,u),lerp(1,.72,u));return}
   if(fim){g.save();g.globalAlpha=1-br;des(x,y,1);g.restore();return}
   const tr=qual===id&&T-erro<.5?14*Math.sin(T*50):0;circ(x,y,116,['#ffb23e','#ff7eb6','#8f7bf0','#4dabf7','#51cf66','#ff8a5c'][j]);circ(x,y,104,'#fff');des(x+tr,y,1);
   if(vez>=0||T-c0>1.2)alvo(x,y,240,240,nome,()=>{if(vez<0){vez=0;fala(cha[0]);return}if(vez>2)return;if(id===vez){posto[id]=T;som('ding',.7);festa(720+id*240,690,190);vez++;if(vez<3){fala('certo',false);const v=vez;depois(1.5,()=>{if(vez===v)fala(cha[v])})}else{depois(.9,()=>{fim=T;fala('folhaok');som('brilho')});depois(6.8,()=>{fase=3;vai(Ordem())})}}else{qual=id;erro=T;erros[2]++;som('erro',.4);fala('quase',false);ultimaFala=cha[vez]}})});
  if(fim)for(let i=0;i<14;i++){const u=((T-fim)*.5+i*.071)%1,a=i*2.4;estrela(960+Math.cos(a)*u*560,540+Math.sin(a)*u*360,(1-u)*2.2,u*5,i%2?'#ffd23f':'#fff')}
 }}}

// ---------- fase 4: a historia da flor ----------
function Ordem(){const nomes=['Flor','Fruto','Semente','Nova plantinha'],des=[(x,y)=>florzinha(x,y,2.4,T*.2),(x,y)=>fruto(x,y+12,2.2),(x,y)=>semente(x,y,1.45,.2),(x,y)=>broto(x,y-4,1.5,T)];let l=mistura([0,1,2,3]);if(l.join()==='0,1,2,3')l=[2,0,3,1];let n=0,posto={},erro=-9,qual=-1,fundo;
 return{monta(){fundo=guarda(()=>{ceu(2);terra(2);for(const x of [130,1790]){g.save();g.translate(x,CHAO);g.scale(.8,.8);desRaizes(1.3,0);planta(2,{k:1});g.restore()}})},
 desenha(){poe(fundo);for(let i=0;i<4;i++){const x=465+i*330,y=320;caixa(x,y,270,280,36,i<n?'#fffbe0':'rgba(255,255,255,.7)',i===n?'#f07a1c':'#4aa336',i===n?12+3*Math.sin(T*5):8);if(i>=n)texto(i+1,x,y,120,i===n?'#f07a1c':'#a9cf99');if(i<3){g.strokeStyle='#fff';g.lineWidth=14;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x+154,y-20);g.lineTo(x+176,y);g.lineTo(x+154,y+20);g.stroke()}}
  l.forEach((id,j)=>{const x0=465+j*330,y0=770,p=posto[id],u=p?S(cl((T-p)/.6)):0,x=lerp(x0,465+id*330,u),y=lerp(y0,320,u),tr=qual===id&&T-erro<.5?14*Math.sin(T*50):0;at(x+tr,y,1,0,()=>{caixa(0,0,270,280,36,'#fffdf3',p?'#4aa336':'#f0a53a',10);des[id](0,-28);texto(nomes[id],0,106,nomes[id].length>9?32:42,'#3a4a2a')});
   if(!p)alvo(x0,y0,270,280,nomes[id],()=>{if(id===n){posto[id]=T;n++;som('ding',.7);festa(465+id*330,320,200);if(n===4)depois(1.6,()=>vai(Fim()));else fala('certo',false)}else{qual=id;erro=T;erros[3]++;som('erro',.4);fala('quase',false)}})})
 }}}

// ---------- final ----------
function Fim(){let fundo;const ini=T,tempo=T-inicioT;fase=4;fala('fim');som('vitoria',.6);return{monta(){fundo=guarda(()=>{g.translate(0,60);ceu(2);terra(2);g.save();g.translate(520,CHAO);g.scale(.88,.88);desRaizes(1.3,.4);g.restore()})},
 desenha(){poe(fundo);const t=T-ini;g.save();g.translate(0,60);g.save();g.translate(520,CHAO);g.scale(.88,.88);planta(T,{k:1,flor:.5+.5*Math.sin(T*3)});g.restore();
  // a semente cai, entra na terra e brota
  const q=cl((t-.6)/1),y=lerp(330,CHAO+34,q*q);if(t<2.6)semente(950,y,.7*(1-cl((t-2)/.6)),t*3*(1-q));const b=cl((t-2.4)/2.6);if(b>0){g.save();g.translate(950,CHAO);g.scale(.56,.56);desRaizes(1.2*b,.5);planta(T,{k:b});g.restore()}g.restore();
  if(t>4.6){const u=pop(T,ini+4.6);at(1450,540,u,0,()=>{g.save();sombra('rgba(20,60,20,.35)',26,10);caixa(0,0,620,740,44,'#fffdf3');g.restore();caixa(0,0,620,740,44,'#fffdf3','#4aa336',12);texto('Você conseguiu!',0,-292,66,'#2f8f3a');
    ['Raízes','Caule','Folha','Flor'].forEach((n,i)=>{const y=-195+i*92,e=erros[i],s=e?e<3?2:1:3;g.font='800 46px Fonte';g.textAlign='left';g.textBaseline='middle';g.fillStyle='#3a4a2a';g.fillText(n,-250,y);for(let j=0;j<3;j++)estrela(60+j*82,y,j<s?2.1*pop(T,ini+5+i*.25+j*.1):1.7,0,j<s?'#ffc531':'#e2e6da')});
    const m=Math.floor(tempo/60),s=Math.floor(tempo%60);texto('Tempo: '+(m?m+' min ':'')+s+' s',0,172,40,'#5d6b50');caixa(0,280,460,112,56,lin(0,220,0,340,'#ffb23e','#f7761f'),'#fff',10);texto('Jogar de novo',0,282,54,'#fff')});if(u>=1)alvo(1450,820,460,116,'Jogar de novo',()=>{som('pop');comeca()})}
  gota(800,330+16*Math.sin(T*2.2),2,.08*Math.sin(T*2),true,T);confete(T,ini+.2,3);confete(T,ini+4.8,3)}}}

// ---------- motor ----------
function vai(c,f){agenda=[];cena=c;c0=T;foco=-1;ponta=null;cena.monta&&cena.monta();troca=T;cena.inicio&&cena.inicio();if(f)fala(f);else if(fase===2)fala('folha');else if(fase===3)fala('ordem')}
let troca=-9;
function quadroJogo(){alvos=[];g.setTransform(k,0,0,k,ox,oy);g.globalAlpha=1;g.lineJoin='round';cena.desenha();trilha();
 for(const [t,x,y,r,c] of festas)brilhos(T,x,y,t,r,16,c);festas=festas.filter(f=>T-f[0]<1.2);
 if(foco>=0&&alvos[foco]){const a=alvos[foco];g.strokeStyle='#2f6fb0';g.lineWidth=12;g.beginPath();g.roundRect(a.x-a.w/2,a.y-a.h/2,a.w,a.h,30);g.stroke()}
 const u=cl((T-troca)/.6);if(u<1){g.save();g.beginPath();g.rect(-3000,-3000,8000,8000);g.arc(960,540,1500*S(u),0,TAU,true);g.fillStyle='#2f7d2b';g.fill();g.restore()}
 cv.style.cursor=ponta||alvos.length?'pointer':'default'}
function passa(dt){T+=dt;const a=agenda.filter(x=>x[0]<=T);agenda=agenda.filter(x=>x[0]>T);const c=cena;a.forEach(x=>{if(cena===c)x[1]()});if(cena.passo)cena.passo(dt);quadroJogo()}
function laco(ms){if(!ligado)return;const dt=Math.min(.12,(ms-ultimo)/1000||0);ultimo=ms;if(!parado)passa(dt);requestAnimationFrame(laco)}
function comeca(){fase=0;erros=[0,0,0,0];festas=[];inicioT=T;vai(Regar(),'regar')}
function liga(nv,volta){if(ligado)return;ligado=true;parado=false;nuvens.length=0;nuvens.push(...nv);document.body.classList.add('jogando');Object.keys(FALAS).forEach((n,i)=>setTimeout(()=>{if(!vozes[n]){vozes[n]=new Audio('arquivos/falas/'+n+'.mp3');vozes[n].preload='auto'}},i*120));if(volta&&cena){tamanho();fala(ultimaFala)}else{cena=null;tamanho();comeca()}ultimo=performance.now();requestAnimationFrame(laco)}
function desliga(){if(!ligado)return;ligado=false;if(voz)voz.pause();nuvens.length=0;document.body.classList.remove('jogando');cv.style.cursor=''}
function pausa(p){parado=p;if(voz){if(p){voz._ia=!voz.paused;voz.pause()}else if(voz._ia)voz.play().catch(()=>{})}}
document.addEventListener('visibilitychange',()=>{if(ligado&&document.hidden&&voz)voz.pause()});
return{liga,desliga,pausa,repete:()=>fala(ultimaFala),ligado:()=>ligado,
 _:{passa:s=>{for(let i=0;i<s*30;i++)passa(1/30)},toca:(x,y)=>{ponta=null;const a=alvos.slice().reverse().find(a=>dentro([x,y],a));if(a)a.fn();else if(cena.toque)cena.toque([x,y]);return a&&a.nome},mapa:MAPA,estado:()=>({fase,erros:erros.slice(),alvos:alvos.map(a=>[a.nome,a.x,a.y]),fala:ultimaFala,T}),pula:n=>{fase=n;vai([Regar,()=>Caule(0),Folha,Ordem,Fim][n](),n===1?'caule':undefined)},terra:()=>vai(Terra(),'terra'),caule:a=>{fase=1;vai(Caule(a),'caule')},canos:()=>cena}}
})();
