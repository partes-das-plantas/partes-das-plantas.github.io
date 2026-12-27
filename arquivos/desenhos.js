const FALA={"a":[["Vamos",0],["ver",0.36],["de",0.534],["perto",0.662],["como",1.057],["as",1.231],["raízes",1.347],["e",1.846],["os",1.904],["caules",2.055],["funcionam!",2.45]],"b":[["Primeiro,",0],["temos",0.557],["as",0.882],["raízes!",1.01],["Elas",1.962],["ficam",2.264],["escondidinhas",2.554],["debaixo",3.367],["da",3.796],["terra",3.924],["e",4.319],["têm",4.423],["dois",4.644],["superpoderes:",4.934],["fixar",6.153],["a",6.711],["planta",6.792],["no",7.14],["solo,",7.303],["como",7.744],["uma",7.999],["âncora",8.255],["bem",8.731],["firme,",9.044],["e",9.752],["absorver",9.915],["água",10.53],["e",10.89],["nutrientes",10.983],["da",11.656],["terra",11.807],["para",12.179],["alimentar",12.376],["toda",13.061],["a",13.398],["planta.",13.479]],"c":[["Depois,",0],["entra",0.592],["em",0.848],["cena",0.975],["o",1.335],["caule!",1.428],["Ele",2.171],["é",2.415],["o",2.496],["grande",2.589],["sustentador",2.984],["e",3.738],["a",3.796],["estrada",3.866],["da",4.389],["planta!",4.516],["O",5.341],["caule",5.538],["sustenta",5.968],["os",6.444],["galhos,",6.606],["as",7.105],["folhas,",7.326],["as",7.825],["flores",8.034],["e",8.557],["os",8.626],["frutos.",8.812],["E",9.648],["ainda",9.822],["transporta",10.112],["a",10.786],["água",11.029],["e",11.331],["os",11.413],["nutrientes,",11.54],["lá",12.62],["das",12.829],["raízes",13.026],["até",13.618],["a",13.862],["pontinha",13.944],["mais",14.559],["alta",14.988],["da",15.256],["planta!",15.395]],"d":[["Quando",0],["fazemos",0.325],["uma",0.824],["poda",1.01],["leve",1.393],["e",1.846],["cuidadosa",1.962],["nos",2.763],["galhos",2.972],["certos,",3.332],["a",4.226],["planta",4.342],["continua",4.702],["firme",5.236],["e",5.712],["saudável.",5.817],["Mas,",6.908],["se",7.593],["o",7.744],["caule",7.814],["perde",8.139],["o",8.464],["apoio...",8.545],["olha",9.543],["lá,",9.799],["ela",10.344],["tomba!",10.635],["Por",11.471],["isso,",11.749],["cuidar",12.005],["das",12.423],["raízes",12.62],["e",13.131],["do",13.201],["caule",13.34],["é",13.711],["tão",13.827],["importante!",14.071]],"e":[["Muito",0],["bem,",0.337],["cientistas!",0.534],["As",1.474],["raízes",1.683],["seguram",2.136],["e",2.74],["alimentam,",2.81],["e",3.634],["o",3.773],["caule",3.866],["sustenta",4.238],["e",4.772],["transporta!",4.83],["Chegou",5.805],["a",6.223],["hora",6.304],["do",6.594],["desafio!",6.711],["Cliquem",7.976],["no",8.44],["botão",8.557],["PLAY",8.928],["para",9.207],["começar",9.392],["o",9.799],["jogo.",9.868],["Boa",10.577],["diversão!",10.89]]};
// Animacao do telao: draw(t) desenha o quadro do segundo t (1920x1080)
const cv=document.getElementById('c'),g=cv.getContext('2d');
const OFF={a:1.4,b:5.4,c:20.2,d:36.9,e:52.7},FIM=68.5;
const norm=s=>s.toLowerCase().replace(/[.,!?:]/g,'');
function W(p,w,n=1){let k=0;for(const [x,s] of FALA[p])if(norm(x)===w&&++k===n)return OFF[p]+s;throw 'palavra '+p+' '+w}
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u;
const P=(t,a,d)=>cl((t-a)/d),S=u=>u*u*(3-2*u),E=(t,a,d)=>S(P(t,a,d));
const back=u=>{if(u<=0)return 0;if(u>=1)return 1;const c=1.9;return 1+(c+1)*(u-1)**3+c*(u-1)**2};
const pop=(t,a,d=.45)=>back(P(t,a,d));
const janela=(t,a,b,d=.35)=>Math.min(pop(t,a),1-E(t,b,d));
function rnd(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const TAU=Math.PI*2;
function circ(x,y,r,f){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=f;g.fill()}
function lin(x0,y0,x1,y1,...cs){const q=g.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q}
function rad(x,y,r,...cs){const q=g.createRadialGradient(x,y,0,x,y,r);cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c));return q}
function at(x,y,s,r,fn){if(s<=0.001)return;g.save();g.translate(x,y);g.rotate(r||0);g.scale(s,s);fn();g.restore()}
function sombra(c,b,y){g.shadowColor=c;g.shadowBlur=b;g.shadowOffsetY=y||0}

// ---------- mundo ----------
const CHAO=600,H=440;
const nuvens=[[200,130,1.1],[820,70,.8],[1420,170,1.25],[1900,90,.9]];
function nuvem(x,y,s){at(x,y,s,0,()=>{g.fillStyle='rgba(255,255,255,.93)';for(const [a,b,r] of [[-70,10,38],[-28,-14,52],[28,-8,46],[72,12,34],[0,18,44]]){g.beginPath();g.arc(a,b,r,0,TAU);g.fill()}})}
function sol(t){at(1610,150,1,0,()=>{circ(0,0,260,rad(0,0,260,'rgba(255,240,170,.75)','rgba(255,240,170,0)'));g.save();g.rotate(t*.12);g.fillStyle='rgba(255,214,84,.85)';for(let i=0;i<12;i++){g.rotate(TAU/12);g.beginPath();g.moveTo(-13,-92);g.quadraticCurveTo(0,-150-8*Math.sin(t*2+i),13,-92);g.fill()}g.restore();circ(0,0,80,rad(-22,-22,110,'#fff3b0','#ffd84d','#ffb92e'))})}
const R0=rnd(7),pedras=[...Array(34)].map(()=>[-500+R0()*2900,CHAO+110+R0()*720,12+R0()*30,R0()*3,R0()]),graos=[...Array(420)].map(()=>[-500+R0()*2900,CHAO+34+R0()*820,1.5+R0()*3.5,R0()]);
const tufos=[...Array(170)].map((_,i)=>[-520+i*17.5+R0()*10,16+R0()*24,R0()]);
function ceu(t){g.fillStyle=lin(0,-300,0,CHAO,'#6cc5f2','#a9e0fa','#e8f8ec');g.fillRect(-900,-900,3800,CHAO+920);sol(t);for(const [x,y,s] of nuvens)nuvem((x+t*9)%2300-150,y,s);
 g.fillStyle=lin(0,360,0,CHAO,'#b6e3a1','#93d07f');g.beginPath();g.moveTo(-900,CHAO+10);for(let x=-900;x<=2900;x+=40)g.lineTo(x,470+46*Math.sin(x*.0031+1)+18*Math.sin(x*.009));g.lineTo(2900,CHAO+10);g.fill();
 g.fillStyle=lin(0,460,0,CHAO,'#8ccf6d','#6dbb52');g.beginPath();g.moveTo(-900,CHAO+10);for(let x=-900;x<=2900;x+=40)g.lineTo(x,538+30*Math.sin(x*.0043+3));g.lineTo(2900,CHAO+10);g.fill()}
function terra(t){g.fillStyle=lin(0,CHAO,0,CHAO+760,'#9a6238','#7d4c2a','#5a341c','#422413');g.fillRect(-900,CHAO,3800,1500);
 g.fillStyle='rgba(60,30,12,.16)';for(const [y,a,f] of [[CHAO+170,18,.006],[CHAO+360,24,.0045]]){g.beginPath();g.moveTo(-900,y+900);for(let x=-900;x<=2900;x+=30)g.lineTo(x,y+a*Math.sin(x*f+y));g.lineTo(2900,y+900);g.fill()}
 for(const [x,y,r,k] of graos){g.fillStyle=k>.5?'rgba(255,214,160,.22)':'rgba(40,18,6,.3)';g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
 for(const [x,y,r,a,k] of pedras){if(Math.abs(x-960)<330&&y<CHAO+430)continue;at(x,y,1,a,()=>{g.beginPath();g.ellipse(0,0,r*1.35,r,0,0,TAU);g.fillStyle=lin(0,-r,0,r,k>.5?'#cdbba7':'#b39d88','#7f6a57');g.fill();g.beginPath();g.ellipse(-r*.35,-r*.4,r*.45,r*.2,-.3,0,TAU);g.fillStyle='rgba(255,255,255,.28)';g.fill()})}
 g.fillStyle='#4f9c3c';g.beginPath();g.moveTo(-900,CHAO+22);for(let x=-900;x<=2900;x+=24)g.lineTo(x,CHAO+20+8*Math.sin(x*.05));g.lineTo(2900,CHAO-8);g.lineTo(-900,CHAO-8);g.fill();
 for(const [x,h,k] of tufos){const w=Math.sin(t*1.7+x*.02)*5;g.fillStyle=k>.5?'#66b848':'#7ccb58';g.beginPath();g.moveTo(x-8,CHAO+8);g.quadraticCurveTo(x-2,CHAO-h*.5,x+w,CHAO-h);g.quadraticCurveTo(x+5,CHAO-h*.4,x+9,CHAO+8);g.fill()}}
// raizes
const raizes=(()=>{const r=rnd(21),o=[];function f(x,y,ang,len,w,ini,dur,niv,cam){const n=26,p=[[x,y]];let a=ang;const c=(r()-.5)*.05,base=ang;for(let i=0;i<n;i++){a+=c+(r()-.5)*.17+(base-a)*.05;x+=Math.cos(a)*len/n;y+=Math.sin(a)*len/n;if(niv<2||i>1)y=Math.max(y,niv===2?14:26);p.push([x,y])}
 const id=o.length;o.push({p,w,ini,dur,cam});if(niv>0){const q=niv===2?5:2;for(let k=0;k<q;k++){const i=Math.floor(n*(.22+.68*(k+r()*.5)/q)),lado=k%2?1:-1;f(p[i][0],p[i][1],a*.35+base*.65+lado*(.55+r()*.45),len*(.3+r()*.22),w*(1-i/n)*.62+2.2,ini+dur*i/n*.9,dur*.6,niv-1,cam.concat([[id,i]]))}}}
 f(0,-6,1.57,400,34,0,.7,2,[]);for(const [a,l,w,i] of [[2.5,370,24,.05],[.62,380,24,.08],[2.02,350,22,.14],[1.12,360,22,.17],[2.86,300,17,.22],[.3,310,17,.25]])f((1.57-a)*13,-4,a,l,w,i,.6,2,[]);return o})();
function desRaizes(k,brilho){if(k<=0)return;for(const passo of [0,1,2])for(const r of raizes){const u=cl((k-r.ini*.75)/(r.dur*.62));if(u<=0)continue;const n=r.p.length-1,m=S(u)*n;g.lineCap='round';
 g.strokeStyle=passo===0?'#6d4121':passo===1?(brilho?`rgb(${lerp(232,255,brilho)|0},${lerp(196,232,brilho)|0},${lerp(142,170,brilho)|0})`:'#e8c48e'):'rgba(255,246,222,.55)';
 for(let i=0;i<m;i++){const w=r.w*(1-i/n*.86)*Math.min(1,(m-i)/6+.25);const q=Math.min(1,m-i),a=r.p[i],b=r.p[i+1];if(passo===2&&w<7)continue;g.lineWidth=passo===0?w+5:passo===1?w:w*.22;const d=passo===2?-w*.2:0;g.beginPath();g.moveTo(a[0]+d,a[1]);g.lineTo(lerp(a[0],b[0],q)+d,lerp(a[1],b[1],q));g.stroke()}}}
function caminhoRaiz(i){const r=raizes[i],p=r.p.slice().reverse();let q=p;for(const [id,k] of r.cam.slice().reverse())q=q.concat(raizes[id].p.slice(0,k).reverse());return q}
// planta
function caulePt(u,sw){return [16*Math.sin(u*3.2)+sw*u*u,-H*u]}
const larg=u=>lerp(25,12,u);
function folha(x,y,s,a,k=0,cor){at(x,y,s,a,()=>{g.beginPath();g.moveTo(0,0);g.bezierCurveTo(22,-36,74,-38,112,0);g.bezierCurveTo(74,34,22,30,0,0);g.fillStyle=cor||lin(0,-30,60,30,k?'#c9f58a':'#8fdc5e',k?'#7ed44a':'#3f9e3a');g.fill();g.strokeStyle='rgba(30,90,30,.45)';g.lineWidth=2.5;g.stroke();g.beginPath();g.moveTo(4,0);g.quadraticCurveTo(55,-5,104,0);g.strokeStyle='rgba(235,255,210,.75)';g.lineWidth=3;g.stroke();g.lineWidth=1.8;for(const q of [28,50,72]){g.beginPath();g.moveTo(q,-2);g.lineTo(q+13,-16);g.moveTo(q,-2);g.lineTo(q+13,12);g.stroke()}})}
function florzinha(x,y,s,a){at(x,y,s,a,()=>{for(let i=0;i<6;i++){g.save();g.rotate(i*TAU/6);g.beginPath();g.ellipse(24,0,20,13,0,0,TAU);g.fillStyle=lin(8,0,42,0,'#ff8fc0','#ffd3e6');g.fill();g.restore()}circ(0,0,13,rad(-4,-4,16,'#fff2a8','#ffc531'))})}
function fruto(x,y,s){at(x,y,s,0,()=>{g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(2,-40,8,-46);g.strokeStyle='#5d8a35';g.lineWidth=5;g.stroke();circ(0,0,29,rad(-10,-12,44,'#ff9a86','#f2412f','#c41f1f'));g.beginPath();g.ellipse(-10,-12,8,5,-.6,0,TAU);g.fillStyle='rgba(255,255,255,.75)';g.fill();g.fillStyle='#5fae3f';for(let i=0;i<5;i++){g.save();g.translate(0,-25);g.rotate(-1.57+(i-2)*.75);g.beginPath();g.ellipse(9,0,10,4,0,0,TAU);g.fill();g.restore()}})}
// flor com rostinho; hum: 0 feliz, 1 susto
function rosto(t,hum,larguraBoca=1){const pis=(t%3.4)>3.24?.12:1;for(const x of [-17,17]){at(x,-6,1,0,()=>{g.scale(1,pis);circ(0,0,hum?9.5:8.5,'#3a2417');circ(-2.6,-3,3,'#fff')});circ(x*1.75,8,6.5,'rgba(255,110,110,.45)')}g.strokeStyle='#3a2417';g.lineWidth=4;g.lineCap='round';g.beginPath();if(hum){g.ellipse(0,15,6.5,8.5,0,0,TAU);g.fillStyle='#7a2d22';g.fill()}else{g.moveTo(-12*larguraBoca,9);g.quadraticCurveTo(0,24,12*larguraBoca,9);g.quadraticCurveTo(0,14,-12*larguraBoca,9);g.fillStyle='#a53a2c';g.fill()}g.stroke()}
function florao(x,y,s,a,t,hum=0){at(x,y,s,a,()=>{for(const [n,r,l,c1,c2,o] of [[14,52,34,'#ff9f1c','#ffc93c',.22],[14,44,30,'#ffc02e','#ffe37a',0]])for(let i=0;i<n;i++){g.save();g.rotate(i*TAU/n+o);g.beginPath();g.ellipse(r,0,l,14,0,0,TAU);g.fillStyle=lin(r-l,0,r+l,0,c1,c2);g.fill();g.restore()}circ(0,0,46,rad(-12,-14,60,'#ffe9b8','#f7c777','#dc9a45'));rosto(t,hum)})}
const galhos=[{u:.34,l:1,c:165,s:40,f:'fruto'},{u:.47,l:-1,c:180,s:55,f:'flor'},{u:.63,l:1,c:150,s:52,f:'flor'},{u:.76,l:-1,c:130,s:46,f:'fruto'}];
function galhoPt(q,v,sw){const [x,y]=caulePt(q.u,sw);return [x+q.l*q.c*v,y-q.s*1.6*v+q.s*.6*v*v+(q.f==='fruto'?18*v*v:0)]}
function formaCaule(k,sw,ex=0){const n=40,L=[],D=[];for(let i=0;i<=n;i++){const u=k*i/n,[x,y]=caulePt(u,sw),w=larg(u)*Math.min(1,.45+k)*(i===n?.6:1)+ex;L.push([x-w-(u<.05?(0.05-u)*260:0),y]);D.push([x+w+(u<.05?(0.05-u)*260:0),y])}g.beginPath();L.concat(D.reverse()).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()}
function planta(t,o){const k=o.k,sw=(o.vento||0)+9*Math.sin(t*1.3);if(k<=0)return;const seg=u=>cl((k-u)/.22);
 for(const q of galhos){const v=S(seg(q.u));if(v<=0)continue;const br=o.galho||0;for(const p of [0,1]){g.strokeStyle=p?(br>0?'#c9f27e':'#7fc653'):(br>0?'#fff6a8':'#3c7d2c');g.lineCap='round';for(let i=0;i<14;i++){const a=galhoPt(q,v*i/14,sw),b=galhoPt(q,v*(i+1)/14,sw);g.lineWidth=(p?0:(br>0?12*br+6:6))+lerp(17,7,i/14)*v;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}}}
 if(o.brilhoCaule){g.save();sombra('rgba(255,240,120,.95)',46*o.brilhoCaule);formaCaule(k,sw,5);g.fillStyle='#fff3a0';g.fill();g.fill();g.restore()}
 formaCaule(k,sw,3);g.fillStyle='#38762a';g.fill();formaCaule(k,sw);g.fillStyle=lin(-28,0,30,0,'#a6e070','#6fbd48','#4a9636');g.fill();
 if(o.raiox){g.save();formaCaule(k,sw,-5);g.clip();g.globalAlpha=o.raiox;g.fillStyle='#e9fbd2';g.fillRect(-300,-H-20,600,H+60);for(const d of [-.42,.42]){for(const [w,c] of [[1.05,'#58b7ee'],[.72,'#b9e6ff']]){g.beginPath();for(let i=0;i<=40;i++){const u=k*i/40,[x,y]=caulePt(u,sw);i?g.lineTo(x+d*larg(u),y):g.moveTo(x+d*larg(u),y)}g.strokeStyle=c;g.lineWidth=w*13;g.stroke()}g.setLineDash([16,30]);g.lineDashOffset=-0+-t*-0-(-t*95)*-1;g.strokeStyle='#2b95dd';g.lineWidth=6;g.stroke();g.setLineDash([])}g.restore()}
 galhos.forEach((q,i)=>{const v=seg(q.u);if(v<=.35)return;const e=back(cl((v-.35)/.65)),bal=.09*Math.sin(t*1.9+i),fo=1+(o.folha||0)*.28,ff=1+(q.f==='flor'?(o.flor||0):(o.fruto||0))*.42;
  for(const [vv,da,s] of [[.42,-1.0,.62],[.62,.75,.66],[.98,-.25,.78]]){const [x,y]=galhoPt(q,vv,sw);const a=q.l>0?da+bal:Math.PI-da-bal;folha(x,y,e*s*fo,a,o.folha||0)}
  const [x,y]=galhoPt(q,.86,sw);if(q.f==='flor')florzinha(x,y-10,e*ff*1.12,t*.2+i);else fruto(x,y+42,e*ff*.98)});
 for(const [u,l] of [[.2,-1],[.23,1],[.58,-1]]){const e=back(seg(u));if(e>0){const [x,y]=caulePt(u,sw);folha(x+l*14,y,e*.8*(1+(o.folha||0)*.25),l>0?-.35+.06*Math.sin(t*2):Math.PI+.35-.06*Math.sin(t*2),o.folha||0)}}
 const e=back(cl((k-.86)/.14));if(e>0){const [x,y]=caulePt(k,sw);florao(x,y-34,e*1.12*(1+(o.flor||0)*.12),.07*Math.sin(t*1.5)+(o.vento||0)*.0022,t,o.hum||0)}else{const [x,y]=caulePt(k,sw);folha(x,y,.4+k*.4,-.9);folha(x,y,.4+k*.4,Math.PI+.9)}}
function gota(x,y,s,a=0,cara=false,t=0){at(x,y,s,a,()=>{g.beginPath();g.moveTo(0,-30);g.bezierCurveTo(8,-12,21,-2,21,12);g.arc(0,12,21,0,Math.PI);g.bezierCurveTo(-21,-2,-8,-12,0,-30);g.fillStyle=lin(-10,-30,14,32,'#bdecff','#49b4f3','#1c83d8');g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2.5;g.stroke();g.beginPath();g.ellipse(-9,6,4,8,.3,0,TAU);g.fillStyle='rgba(255,255,255,.75)';g.fill();if(cara)at(0,11,.55,0,()=>rosto(t,0,1.1))})}
function estrela(x,y,s,a,c='#ffd23f'){at(x,y,s,a,()=>{g.beginPath();for(let i=0;i<10;i++){const r=i%2?7:16;g.lineTo(r*Math.sin(i*Math.PI/5),-r*Math.cos(i*Math.PI/5))}g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.stroke()})}
function aolongo(p,u){const m=cl(u)*(p.length-1),i=Math.min(p.length-2,Math.floor(m)),f=m-i;return [lerp(p[i][0],p[i+1][0],f),lerp(p[i][1],p[i+1][1],f)]}
const R1=rnd(5),part=[...Array(46)].map((_,i)=>{const id=Math.floor(R1()*raizes.length),c=caminhoRaiz(id),p=c[0];return {c,ag:i%5<3,ini:R1()*4,a:R1()*TAU,d:70+R1()*90,p}});
function particulas(t,ini,fim){if(t<ini||t>fim+3)return;for(const q of part){const T=4.2,tt=t-ini-q.ini*.8;if(tt<0)continue;const n=Math.floor(tt/T),u=tt/T-n;if(ini+q.ini*.8+n*T>fim)continue;let x,y,s=1;if(u<.3){const v=S(u/.3);x=lerp(q.p[0]+Math.cos(q.a)*q.d,q.p[0],v);y=lerp(Math.max(30,q.p[1]+Math.sin(q.a)*q.d),q.p[1],v);s=Math.min(1,u/.08)}else if(u<.7)[x,y]=aolongo(q.c,(u-.3)/.4);else{[x,y]=caulePt((u-.7)/.3,9*Math.sin(t*1.3));s=1-cl((u-.92)/.08)}
 if(q.ag)gota(x,y,.52*s);else{g.save();sombra('rgba(255,210,60,.9)',14);estrela(x,y,.95*s,t*2+q.a);g.restore()}}}
function minhoca(t,u){if(u<=0)return;at(1395,CHAO+205,back(u),0,()=>{circ(0,26,78,'rgba(50,25,10,.55)');g.lineCap='round';for(const [w,c] of [[44,'#c45f78'],[36,'#ff9db4']]){g.beginPath();for(let i=0;i<=20;i++){const v=i/20;const x=lerp(56,-20,v),y=44-90*v+12*Math.sin(v*5+t*3);i?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle=c;g.lineWidth=w;g.stroke()}at(-20,-46+12*Math.sin(5+t*3),.72,-.1,()=>rosto(t+1,0))})}
// etiqueta com texto
function etq(x,y,s,txt,cor,tam=54,sub){if(s<=.001)return;at(x,y,s,0,()=>{g.font=`800 ${tam}px Fonte`;const w=g.measureText(txt).width;let w2=0;if(sub){g.font=`700 ${tam*.56}px Fonte`;w2=g.measureText(sub).width}const L=Math.max(w,w2)+tam*1.3,A=sub?tam*2.35:tam*1.62;g.save();sombra('rgba(20,40,20,.35)',22,8);g.beginPath();g.roundRect(-L/2,-A/2,L,A,A*(sub?.3:.5));g.fillStyle='#fff';g.fill();g.restore();g.lineWidth=7;g.strokeStyle=cor;g.beginPath();g.roundRect(-L/2,-A/2,L,A,A*(sub?.3:.5));g.stroke();g.textAlign='center';g.textBaseline='middle';g.fillStyle=cor;g.font=`800 ${tam}px Fonte`;g.fillText(txt,0,sub?-tam*.42:tam*.05);if(sub){g.fillStyle='#3d4a3a';g.font=`700 ${tam*.56}px Fonte`;g.fillText(sub,0,tam*.55)}})}
function seta(x0,y0,x1,y1,u,cor){if(u<=0)return;const v=S(cl(u)),cx=(x0+x1)/2,cy=Math.min(y0,y1)-30,f=q=>[(1-q)**2*x0+2*q*(1-q)*cx+q*q*x1,(1-q)**2*y0+2*q*(1-q)*cy+q*q*y1];g.lineCap='round';for(const [w,c] of [[16,'#fff'],[8,cor]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=0;i<=20;i++){const p=f(v*i/20);i?g.lineTo(...p):g.moveTo(...p)}g.stroke()}const p=f(v);circ(...p,15,'#fff');circ(...p,10,cor)}
function ancora(x,y,s,a){at(x,y,s,a,()=>{g.lineCap='round';g.lineJoin='round';for(const [w,c] of [[25,'#fff'],[14,'#3568b8']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,-62,15,0,TAU);g.moveTo(0,-46);g.lineTo(0,58);g.moveTo(-30,-22);g.lineTo(30,-22);g.moveTo(-58,14);g.quadraticCurveTo(-44,58,0,60);g.quadraticCurveTo(44,58,58,14);g.moveTo(-58,14);g.lineTo(-70,30);g.moveTo(-58,14);g.lineTo(-40,26);g.moveTo(58,14);g.lineTo(70,30);g.moveTo(58,14);g.lineTo(40,26);g.stroke()}})}
function brilhos(t,x,y,ini,r=150,n=14,cor='#ffe066'){const u=(t-ini)/1.1;if(u<0||u>1)return;for(let i=0;i<n;i++){const a=i*TAU/n+i*.7,d=r*(.55+.45*(1-(1-u)**3))*(.75+.35*((i*37%10)/10));estrela(x+Math.cos(a)*d,y+Math.sin(a)*d,(1-u)*1.5,a+u*3,i%3?cor:'#fff')}}
function vento(t,ini,fim){const f=Math.min(E(t,ini,.4),1-E(t,fim,.5));if(f<=0)return;g.lineCap='round';for(let i=0;i<9;i++){const u=((t-ini)*.75+i*.37)%1,x=lerp(250,1650,u),y=130+i*47;g.strokeStyle=`rgba(255,255,255,${.85*f*Math.sin(u*Math.PI)})`;g.lineWidth=8;g.beginPath();for(let k=0;k<=14;k++){const xx=x+k*15;k?g.lineTo(xx,y+14*Math.sin(k*.45+t*5)):g.moveTo(xx,y+14*Math.sin(t*5))}g.stroke()}}
const R2=rnd(9),conf=[...Array(110)].map(()=>[R2()*1920,R2()*3,R2()*TAU,['#ff6b6b','#ffd93d','#4dabf7','#69db7c','#da77f2','#ff922b'][Math.floor(R2()*6)],.7+R2()*.7]);
function confete(t,ini,dur){const q=t-ini;if(q<0||q>dur+3)return;for(const [x,d,a,c,v] of conf){const u=q-d*.6;if(u<0)continue;const y=-40+u*330*v;if(y>1130)continue;at(x+40*Math.sin(u*2+a),y,1,a+u*4,()=>{g.scale(1,Math.cos(u*6+a));g.fillStyle=c;g.fillRect(-11,-7,22,14)})}}

// ---------- camera do mundo ----------
const px=960;
function cam(t,ks){let i=0;while(i<ks.length-1&&t>=ks[i+1][0])i++;const a=ks[i],b=ks[i+1];if(!b)return a.slice(2);const u=E(t,b[0]-a[1]*0-(b[1]),b[1]);return [0,1,2].map(j=>lerp(a[j+2],b[j+2],u))}
function camMundo(t){// [instante em que chega, duracao, x, y, zoom]
 const c=W('c','caule'),r=W('c','lá'),K=[[0,1,960,560,1.0],[OFF.b+1.2,1.5,960,760,1.12],[W('b','fixar')+.3,1.1,960,600,.98],[W('b','absorver')+.5,1.2,960,770,1.2],[W('b','toda')+.6,1.4,960,540,1.0],[c+.4,1.5,960,385,1.36],[W('c','sustenta')+.2,1.0,960,400,1.24]];
 let v=cam(t,K);
 const u=E(t,r-.75,.8);if(u>0){const p=heroi(t);const z=1-E(t,OFF.d-1.3,.7);v=[lerp(v[0],lerp(960,p[0],.6),u*z),lerp(v[1],p[1],u*z),lerp(v[2],1.75,u*z)]}return v}
const camH=caminhoRaiz(9).map(p=>[p[0]+px,p[1]+CHAO]);
function heroi(t){const a=W('c','lá'),b=W('c','pontinha'),f=OFF.c+15.5;const m=W('c','até');if(t<m)return aolongo(camH,E(t,a-.3,m-a+.3));const [x,y]=caulePt(E(t,m,f-m)*.97,9*Math.sin(t*1.3));return [x+px,y+CHAO]}
function mundo(t,fim){const d=t;let v=fim?[960,lerp(560,575,E(t,OFF.e,2)),lerp(1.12,.94,E(t,OFF.e-.6,1.6))]:camMundo(t);g.save();g.translate(960,540);g.scale(v[2],v[2]);g.translate(-v[0],-v[1]);
 const kPl=fim?1:E(t,.5,4.3),kR=fim?1.2:1.25*P(t,W('b','raízes')-.1,3.6);
 const ven=fim?0:Math.sin((t-W('b','fixar'))*3.2)*95*Math.min(E(t,W('b','fixar'),.5),1-E(t,W('b','firme')+.4,.8));
 const des=(w,d2=.75)=>fim?0:Math.max(0,Math.sin(Math.PI*P(t,W('c',w)-.05,d2)));
 ceu(t);terra(t);
 g.save();g.translate(px,CHAO);
 if(kR>0){const br=fim?.6+.4*Math.sin(t*4):Math.max(Math.sin(Math.PI*P(t,W('b','raízes'),1.6)),E(t,W('b','absorver'),.6)*(1-E(t,OFF.c,1)));g.save();if(br>0.02)sombra('rgba(255,236,150,'+.55*br+')',20);desRaizes(kR,br);g.restore()}
 const xr=fim?0:Math.min(E(t,W('c','estrada')-.1,.5),1);
 planta(t,{k:kPl,vento:ven,brilhoCaule:fim?E(t,W('e','caule'),.4)*(.7+.3*Math.sin(t*4)):Math.min(E(t,W('c','caule')-.1,.4),1-E(t,W('c','sustenta')+1,.6)),raiox:xr,galho:des('galhos'),folha:Math.max(des('folhas'),fim?0:.8*Math.sin(Math.PI*P(t,W('b','alimentar'),2))),flor:des('flores'),fruto:des('frutos',1)});
 particulas(t,fim?OFF.e-3:W('b','absorver')-.2,fim?FIM:W('c','lá')-1);
 g.restore();
 // terra na base
 g.fillStyle='#7ccb58';for(let i=0;i<9;i++){const x=px-62+i*15;g.beginPath();g.moveTo(x-9,CHAO+16);g.quadraticCurveTo(x,CHAO-10,x+3*Math.sin(t*2+i),CHAO-22-(i*7%11));g.quadraticCurveTo(x+6,CHAO-6,x+10,CHAO+16);g.fill()}
 if(!fim)minhoca(t,Math.min(P(t,W('b','escondidinhas'),.5),1-E(t,W('b','fixar'),.4)));
 if(!fim&&t>W('c','lá')-.35){const p=heroi(t),s=pop(t,W('c','lá')-.35);for(let i=5;i>0;i--){const q=heroi(t-i*.09);circ(q[0],q[1],11-i*1.4,'rgba(120,205,255,.5)')}gota(p[0],p[1],1.15*s,.12*Math.sin(t*7),true,t)}
 g.restore();return v}
const tela=(v,x,y)=>[(x-v[0])*v[2]+960,(y-v[1])*v[2]+540];

// ---------- cena do vaso ----------
function vasoCena(t){const d=OFF.d,w=(x,n)=>W('d',x,n);
 g.fillStyle=lin(0,0,0,1080,'#ffe9c9','#ffd9b0','#ffcfa5');g.fillRect(0,0,1920,1080);
 g.save();g.translate(960,470);g.rotate(t*.05);g.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<14;i++){g.rotate(TAU/14);g.beginPath();g.moveTo(0,0);g.lineTo(-120,-1500);g.lineTo(120,-1500);g.fill()}g.restore();
 // janela
 g.save();sombra('rgba(140,80,30,.25)',30,10);g.fillStyle='#fff';g.beginPath();g.roundRect(150,110,430,440,30);g.fill();g.restore();g.save();g.beginPath();g.roundRect(172,132,386,396,18);g.clip();g.fillStyle=lin(0,130,0,530,'#7ccdf5','#dff5ff');g.fillRect(172,132,386,396);nuvem(260+(t*10)%200,250,.6);circ(490,200,36,'#ffd84d');g.fillStyle='#8ccf6d';g.beginPath();g.ellipse(330,560,330,110,0,0,TAU);g.fill();g.restore();g.fillStyle='#fff';g.fillRect(357,130,16,400);g.fillRect(170,322,390,16);
 // mesa
 g.fillStyle=lin(0,830,0,1080,'#d99a5b','#b87538');g.fillRect(0,830,1920,260);g.fillStyle='rgba(255,235,200,.45)';g.fillRect(0,830,1920,12);g.strokeStyle='rgba(120,65,20,.2)';g.lineWidth=4;for(const y of [890,950,1015]){g.beginPath();g.moveTo(0,y);for(let x=0;x<=1920;x+=60)g.lineTo(x,y+5*Math.sin(x*.006+y));g.stroke()}
 const poda=w('leve')+.45,balanca=w('perde'),cai=w('tomba')-.05,volta=w('cuidar');
 const q=P(t,cai,.75),queda=q<.62?(q/.62)**2:1+.09*Math.sin((q-.62)/.38*Math.PI),vol=E(t,volta,1.3);
 let ang=(.13*Math.sin((t-balanca)*7)*Math.min(E(t,balanca,.5),1-E(t,cai-.05,.05)))+1.32*queda*(1-vol);if(t<cai&&t>w('apoio'))ang+=.18*E(t,w('apoio'),1.6)*1;else if(t>=cai)ang=Math.max(ang,.18*(1-vol));
 if(vol>0&&vol<1)ang-=.08*Math.sin(vol*Math.PI);
 const hum=t>balanca&&t<volta+.5?1:0,tremo=t>cai+.45&&t<cai+.8?7*Math.sin(t*60):0;
 g.save();g.translate(1010,830+tremo);
 g.beginPath();g.ellipse(0,4,190,24,0,0,TAU);g.fillStyle='rgba(90,45,10,.3)';g.fill();
 // vaso atras
 g.fillStyle='#5a341c';g.beginPath();g.ellipse(0,-205,136,26,0,0,TAU);g.fill();
 // planta pivota na boca do vaso
 g.save();g.translate(0,-205);g.rotate(ang);g.scale(.92,.92);
 const seco=t<poda+.05;const sg=(x,y,r)=>{at(x,y,1,r,()=>{g.lineCap='round';g.strokeStyle='#8a6a45';g.lineWidth=11;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(50,-30,96,-22);g.moveTo(52,-24);g.lineTo(78,-56);g.stroke();folha(94,-22,.5,.5,0,'#c49a56');folha(76,-54,.42,-.8,0,'#b98a45')})};
 planta(t,{k:1,vento:0,hum});if(seco)sg(24,-105,-.12);
 if(vol>0){at(-30,0,1,0,()=>{g.globalAlpha=vol;g.lineCap='round';g.strokeStyle='#a9713d';g.lineWidth=15;g.beginPath();g.moveTo(-14,20);g.lineTo(-14,-360);g.stroke();g.strokeStyle='#ff6b8b';g.lineWidth=9;for(const y of [-130,-290]){g.beginPath();g.ellipse(18,y,42,11,-.08,0,TAU);g.stroke()}g.globalAlpha=1})}
 g.restore();
 // galho seco caindo
 if(!seco){const u=t-poda;const yy=-300+Math.min(300,520*u*u);if(u<3)at(30+70*Math.min(u,.76),yy,1-cl((u-2.4)/.6),Math.min(u,.76)*2.2,()=>sg(0,0,0))}
 // vaso frente
 g.beginPath();g.moveTo(-138,-200);g.quadraticCurveTo(0,-166,138,-200);g.lineTo(104,-6);g.quadraticCurveTo(0,20,-104,-6);g.closePath();g.fillStyle=lin(-140,0,140,0,'#f08a4b','#e2703a','#b94f22');g.fill();g.beginPath();g.moveTo(-154,-226);g.quadraticCurveTo(0,-186,154,-226);g.lineTo(148,-170);g.quadraticCurveTo(0,-130,-148,-170);g.closePath();g.fillStyle=lin(-150,0,150,0,'#ff9f62','#ee7d45','#c65a2a');g.fill();for(let i=-2;i<3;i++)florzinha(i*44,-78+6*Math.abs(i)*-1,.42,i);
 g.restore();
 // tesoura
 const te=Math.min(E(t,w('poda')-.3,.55),1-E(t,poda+.45,.5));if(te>0){const ab=t<poda?.42+.1*Math.sin(t*9):.42*(1-E(t,poda,.1))+.03;at(lerp(1700,1262,te),lerp(300,505,te),1.15,-.2,()=>{for(const l of [-1,1]){g.save();g.rotate(l*ab);g.fillStyle=lin(-150,0,0,0,'#f1f5f9','#9fb0c0');g.beginPath();g.moveTo(-150,l*2);g.quadraticCurveTo(-60,l*-16,8,l*-9);g.lineTo(8,l*9);g.closePath();g.fill();g.strokeStyle='#ff5d73';g.lineWidth=17;g.beginPath();g.ellipse(72,l*20,40,27,l*.3,0,TAU);g.stroke();g.restore()}circ(0,0,8,'#5b6b7a')})}
 brilhos(t,1080,520,poda+.05,170);brilhos(t,1010,400,w('firme'),330,18,'#9be15d');
 etq(1500,330,janela(t,w('firme')-.1,w('mas')-.1),'Firme e saudável!','#2f9e44',56);
 // poeira do tombo
 const po=(t-cai-.42)/.8;if(po>0&&po<1)for(let i=0;i<12;i++)circ(1430+(i-6)*46*(1+po),815-40*po*((i*3)%4),(18+i%4*8)*(1-po),'rgba(240,215,180,.8)');
 at(1590,330,janela(t,cai+.42,volta-.05),-.1+.03*Math.sin(t*14),()=>{g.font='800 120px Fonte';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=26;g.strokeStyle='#fff';g.strokeText('PLOFT!',0,0);g.fillStyle='#e8590c';g.fillText('PLOFT!',0,0)});
 for(let i=0;i<9;i++){const u=(t-volta-.7-i*.22)/2;if(u>0&&u<1)at(760+i*62+18*Math.sin(u*6+i),760-420*u,(1-u)*1.3*Math.min(1,u*6),.2*Math.sin(u*5+i),()=>{g.beginPath();g.moveTo(0,22);g.bezierCurveTo(-46,-8,-22,-38,0,-14);g.bezierCurveTo(22,-38,46,-8,0,22);g.fillStyle=i%2?'#ff6b8b':'#ff8fab';g.fill()})}
 etq(1510,330,janela(t,w('raízes'),OFF.e-.75),'Cuide das raízes','#a35a24',52);etq(1510,450,janela(t,w('caule',2),OFF.e-.75),'e do caule!','#2f9e44',52);
}

// ---------- quadro ----------
function draw(t){g.setTransform(cv.width/1920,0,0,cv.width/1920,0,0);g.globalAlpha=1;
 const T1=OFF.d-.65,T2=OFF.e-.6;
 const circulo=(ini,fn)=>{const u=E(t,ini,.7);if(u<=0)return false;g.save();if(u<1){g.beginPath();g.arc(960,540,1130*u,0,TAU);g.clip()}fn();g.restore();if(u<1){g.beginPath();g.arc(960,540,1130*u,0,TAU);g.strokeStyle='#fff';g.lineWidth=22;g.stroke()}return true};
 if(t<T1+.7){const v=mundo(t,false);
  // titulo
  const ti=Math.min(pop(t,1.1,.6),1-E(t,OFF.b-.3,.4));at(960,175,ti,0,()=>{g.textAlign='center';g.textBaseline='middle';g.font='800 128px Fonte';g.lineJoin='round';sombra('rgba(20,60,20,.35)',18,8);g.lineWidth=30;g.strokeStyle='#fff';g.strokeText('Raízes e Caules',0,0);g.shadowColor='transparent';g.fillStyle=lin(-450,0,450,0,'#a35a24','#d98a2b','#4aa336','#2f8f3a');g.fillText('Raízes e Caules',0,0)});brilhos(t,960,175,1.5,520,24);
  // raizes
  let p=tela(v,1090,CHAO+190),s=janela(t,W('b','raízes')+.1,W('b','fixar')-.35);seta(1480,p[1]-150,p[0],p[1],s>0?P(t,W('b','raízes')+.25,.5)*(s>.5?1:0):0,'#a35a24');etq(1500,p[1]-160,s,'RAÍZES','#a35a24',76);brilhos(t,1500,p[1]-160,W('b','raízes')+.3,230);
  etq(420,760,janela(t,W('b','dois'),W('b','fixar')-.2),'2 superpoderes','#7048e8',58);brilhos(t,420,760,W('b','superpoderes'),260,18,'#d0bfff');
  vento(t,W('b','fixar'),W('b','firme')+.6);
  s=janela(t,W('b','fixar'),W('b','absorver')-.4);etq(400,190,s,'1. FIXAR','#3568b8',66,'segura a planta no solo');
  const an=janela(t,W('b','âncora')-.1,W('b','absorver')-.4);ancora(1440,820,1.7*an,.1*Math.sin(t*3));brilhos(t,1440,820,W('b','âncora')+.15,230,16,'#a5d8ff');
  s=janela(t,W('b','absorver'),W('b','toda')+1.2);etq(400,150,s,'2. ABSORVER','#1c7ed6',66,'água e nutrientes da terra');
  etq(1560,360,janela(t,W('b','água'),W('b','toda')+1.2),'água','#1c83d8',50);at(1440,362,janela(t,W('b','água'),W('b','toda')+1.2)*1.5,0,()=>gota(0,0,1));
  etq(1590,480,janela(t,W('b','nutrientes'),W('b','toda')+1.2),'nutrientes','#d98a00',50);estrela(1400,482,2.2*janela(t,W('b','nutrientes'),W('b','toda')+1.2),t);
  // caule
  p=tela(v,975,CHAO-235);s=janela(t,W('c','caule'),W('c','sustenta')-.1);etq(1510,430,s,'CAULE','#2f9e44',84);seta(1330,430,p[0]+26,p[1],s>.5?P(t,W('c','caule')+.15,.5):0,'#2f9e44');brilhos(t,1510,430,W('c','caule')+.2,250,16,'#b2f2bb');
  etq(420,330,janela(t,W('c','sustentador')-.1,W('c','sustenta')-.1),'sustenta','#2b8a3e',58);etq(420,470,janela(t,W('c','estrada')-.1,W('c','sustenta')-.1),'é a estrada da planta','#1c7ed6',46);
  const fora=W('c','ainda')-.15;[['galhos',330,360,'#5c940d'],['folhas',330,500,'#2f9e44'],['flores',1600,360,'#e64980'],['frutos',1600,500,'#e03131']].forEach(([w,x,y,c])=>{etq(x,y,janela(t,W('c',w)-.05,fora),w,c,60);brilhos(t,x,y,W('c',w),190,10)});
  etq(960,960,janela(t,W('c','transporta')-.05,W('c','lá')+.2),'transporta água e nutrientes','#1c7ed6',56);
  if(t>OFF.c+14)brilhos(t,960,400,OFF.c+15.4,330,20);
 }
 if(t>=T1&&t<T2+.7)circulo(T1,()=>vasoCena(t));
 if(t>=T2)circulo(T2,()=>{const v=mundo(t,true);
  const pl=W('e','desafio')-.25;const some=E(t,W('e','chegou')-.1,.6);
  let p=tela(v,1100,CHAO+170);etq(430,p[1],pop(t,W('e','raízes')-.05)*(1-some),'RAÍZES','#a35a24',68,'seguram e alimentam');p=tela(v,960,CHAO-250);etq(1500,p[1]+20,pop(t,W('e','caule')-.05)*(1-some),'CAULE','#2f9e44',68,'sustenta e transporta');
  confete(t,W('e','muito'),2);
  if(some>0){g.fillStyle=`rgba(12,50,30,${.42*some})`;g.fillRect(0,0,1920,1080);const b=pop(t,pl,.6),pu=1+.045*Math.sin((t-pl)*4.6);
   at(960,540,b,0,()=>{circ(0,0,520,rad(0,0,520,'rgba(255,240,150,.75)','rgba(255,240,150,0)'));g.save();g.rotate(t*.35);g.fillStyle=rad(0,0,640,'rgba(255,250,210,.34)','rgba(255,250,210,.2)','rgba(255,250,210,0)');for(let i=0;i<12;i++){g.rotate(TAU/12);g.beginPath();g.moveTo(0,0);g.lineTo(-66,-660);g.lineTo(66,-660);g.fill()}g.restore()});
   at(960,540,b*pu,0,()=>{g.save();sombra('rgba(0,40,10,.5)',40,18);g.beginPath();g.roundRect(-330,-125,660,250,125);g.fillStyle='#fff';g.fill();g.restore();g.beginPath();g.roundRect(-308,-103,616,206,103);g.fillStyle=lin(0,-103,0,103,'#ffb02e','#ff7a18','#f2560d');g.fill();g.beginPath();g.roundRect(-276,-90,552,70,35);g.fillStyle='rgba(255,255,255,.28)';g.fill();g.fillStyle='#fff';g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=16;g.beginPath();g.moveTo(-214,-46);g.lineTo(-134,0);g.lineTo(-214,46);g.closePath();g.fill();g.stroke();g.font='800 150px Fonte';g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.fillText('PLAY',72,8)});
   brilhos(t,960,540,pl+.2,560,30);brilhos(t,960,540,W('e','play'),520,26);
   for(let i=0;i<14;i++){const u=(t*.4+i*.37)%1;if(t>pl+.5)estrela(960+Math.cos(i*2.4)*(420+60*Math.sin(i)),540+Math.sin(i*2.4)*300,Math.sin(u*Math.PI)*1.5,t+i,'#fff3bf')}}
 });
}
