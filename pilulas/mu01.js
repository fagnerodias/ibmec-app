/* Pílula · Análise Multivariada · Aula 1 — caso ilustrativo da disciplina: Rede Vértice, 1.200 alunos */
{
const{W,H,C,clamp,seg,io,out,lerp,an,rng,gauss,br,com,txt,larg,bloco,mat,rr,ponto,linha,caneta,curva,seta,sub,circ,no,selo,eixos,plano,desliza,fecho}=PIL;
const NP=120,G3=[C.teal,C.ocre,C.azul];
const nota=(g,s,k=1)=>com(g,k,()=>txt(g,s||'Dados ilustrativos · cada bolinha representa 10 alunos',W/2,1490,{f:28,c:C.cinza,al:'center'}));
/* normal padrão acumulada, para o p-valor */
const phi=z=>{const t=1/(1+.2316419*Math.abs(z)),p=.3989422804*Math.exp(-z*z/2)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>0?1-p:p};
const Q1=plano(150,560,1020,1300,0,7,-.12,1.12),Q2=plano(150,560,1020,1300,0,10,0,10),Q3=plano(150,560,1020,1300,-3,3,-3,3);
const logi=x=>1/(1+Math.exp(-(1.35-1.25*x)));
/* desenha as bolinhas numa mistura entre duas formações */
function bolas(g,S,A,B,k,corA,corB,al=.85){for(let i=0;i<NP;i++){const q=io(clamp(k*1.5-S.at[i]*.5)),a=A[i],b=B[i];g.globalAlpha=al;ponto(g,lerp(a[0],b[0],q),lerp(a[1],b[1],q)-Math.sin(q*Math.PI)*60*S.at[i],13,q<.5?corA(i):corB(i))}g.globalAlpha=1}
const cinz=()=>C.cinza;
/* o que cada formação mostra além das bolinhas */
const cen={
 class(g,S,k){eixos(g,Q1,{k:seg(k,0,.3),xt:[0,1,2,3,4,5,6,7],xl:'Vezes por semana na academia'});com(g,seg(k,0,.3),()=>{txt(g,'cancelou',Q1.l-90,Q1.Y(1)-44,{f:36,w:700,c:C.err});txt(g,'ficou',Q1.l-90,Q1.Y(0)+62-110,{f:36,w:700,c:C.teal})});
  const n=an(k,.35,.85);if(n>0){g.strokeStyle=C.ink;g.lineWidth=9;g.lineCap='round';g.beginPath();for(let x=0;x<=7*n+.001;x+=.05)g[x?'lineTo':'moveTo'](Q1.X(x),Q1.Y(logi(x)));g.stroke()}
  com(g,seg(k,.8,1),()=>txt(g,'chance de cancelar',Q1.X(1.75),Q1.Y(.62),{f:38,w:600}))},
 clus(g,S,k){eixos(g,Q2,{k:seg(k,0,.3),xl:'Frequência',yl:'Gasto extra',yx:0});S.cg.forEach((c,j)=>{const q=out(seg(k,.4+j*.14,.7+j*.14));if(q>0){g.globalAlpha=.13;g.fillStyle=G3[j];g.beginPath();g.ellipse(Q2.X(c[0]),Q2.Y(c[1]),190*q,170*q,0,0,7);g.fill();g.globalAlpha=1;com(g,q,()=>selo(g,'perfil '+'ABC'[j],Q2.X(c[0])+(j===2?-285:0),Q2.Y(c[1])+[-198,188,0][j],{f:38,al:'center',w:700,bg:'#fff',bd:G3[j],c:G3[j]}))}})},
 red(g,S,k){eixos(g,Q3,{k:seg(k,0,.3),xl:'Indicador 1',yl:'Indicador 2',yx:0});const n=an(k,.35,.7),v=2.7*n,u=.7071;linha(g,Q3.X(-v*u*1.35),Q3.Y(-v*u*1.35),Q3.X(v*u*1.35),Q3.Y(v*u*1.35),C.teal,9);com(g,seg(k,.68,.8),()=>txt(g,'índice',Q3.X(1.35),Q3.Y(2.62),{f:46,w:700,c:C.teal}))}
};
PIL.add({id:'mu01',disc:'mu',aula:1,titulo:'Da pergunta à técnica',chamada:'Mesma base, três perguntas, três técnicas',capa:12.5,
prep(){const r=rng(21),at=[],gr=[],cl=[],cz=[],rd=[],pj=[],cg=[[2.4,2.6],[7.6,3.2],[6,7.7]],can=[];
  for(let i=0;i<NP;i++){at.push(r());gr.push([150+(i%12)*71,600+Math.floor(i/12)*71])}
  /* cancelamento: sorteado pela própria curva logística */
  let fx=[];for(let i=0;i<NP;i++){fx.push(clamp(3.2+gauss(r)*1.55,.15,6.8))}
  for(let i=0;i<NP;i++){const c=r()<logi(fx[i]);can.push(c);cl.push([Q1.X(fx[i]),Q1.Y(c?1:0)+(r()-.5)*64])}
  for(let i=0;i<NP;i++){const j=i%3;cz.push([Q2.X(clamp(cg[j][0]+gauss(r)*.78,.2,9.8)),Q2.Y(clamp(cg[j][1]+gauss(r)*.78,.3,9.8))])}
  for(let i=0;i<NP;i++){const a=gauss(r)*1.25,b=gauss(r)*.38,u=.7071,x=clamp((a-b)*u,-2.8,2.8),y=clamp((a+b)*u,-2.8,2.8),p=(x+y)/2;rd.push([Q3.X(x),Q3.Y(y)]);pj.push([Q3.X(p),Q3.Y(p)])}
  return{at,gr,cl,cz,rd,pj,cg,can,f:{class:cl,clus:cz,red:rd},cor:{class:i=>can[i]?C.err:C.teal,clus:i=>G3[i%3],red:()=>C.azul}}},
cenas:[
{tit:'“Façam uma análise multivariada”',extra:.8,
 fala:'A diretoria de uma rede de academias manda a base com 1.200 alunos e pede: façam uma análise multivariada e nos digam o que fazer. Por onde você começa?',
 voz:'A diretoria de uma rede de academias manda a base com mil e duzentos alunos e pede: façam uma análise multivariada e nos digam o que fazer. Por onde você começa?',
 draw(g,t,d,S){S.gr.forEach((p,i)=>{const h=.3+S.at[i]*3,k=out(seg(t,h,h+.8));if(k<=0)return;g.globalAlpha=k*.8;ponto(g,p[0],p[1]-(1-k)*300+Math.sin(t*1.6+i)*3,13,C.cinza)});g.globalAlpha=1;
  const q=out(seg(t,3.6,4.3));com(g,q,()=>{g.shadowColor='rgba(38,55,70,.18)';g.shadowBlur=40;g.shadowOffsetY=12;g.fillStyle='#fff';rr(g,110,700+50*(1-q),860,440,40);g.fill();g.shadowColor='transparent';const y=700+50*(1-q);txt(g,'De: Diretoria · Rede Vértice',160,y+76,{f:36,w:600,c:C.cinza});linha(g,160,y+104,920,y+104,C.linha,3);
   bloco(g,'Temos 1.200 alunos nas 4 unidades. Façam uma análise multivariada e nos digam o que fazer.',160,y+176,770,{f:48,w:600,lh:66})});nota(g,'Caso ilustrativo da disciplina',seg(t,4,5))}},
{tit:'Não é pelo software',liga:0,extra:.6,
 fala:'Não é abrindo o software. Sem pergunta, toda técnica dá resultado, e nenhuma dá resposta. A ordem é outra: primeiro a decisão que alguém precisa tomar. Dela sai a pergunta. E só da pergunta sai a técnica.',
 draw(g,t,d,S){const f1=seg(t,0,.1)*(1-seg(t,d*.38,d*.43));com(g,f1,()=>{const FF=[S.cl,S.cz,S.rd,S.gr];const T=t*1.15,a=Math.floor(T)%4,b=(a+1)%4;bolas(g,S,FF[a],FF[b],T%1,cinz,cinz,.55);txt(g,'?',W/2,1080,{f:460,w:700,fam:'"Inter Tight"',c:'rgba(176,65,58,.8)',al:'center'})});
  const X=W/2,h=[d*.52,d*.7,d*.86],Y=[610,950,1290];[['Decisão',C.ink],['Pergunta',C.teal],['Técnica',C.azul]].forEach(([s,c],i)=>{no(g,X-190,Y[i],118,s,c,seg(t,h[i]-.5,h[i]+.3),{f:44});if(i<2)seta(g,X-190,Y[i]+132,X-190,Y[i+1]-134,{c,lw:6,k:an(t,h[i+1]-1.1,h[i+1]-.3)});
   com(g,seg(t,h[i]+.1,h[i]+.8),()=>bloco(g,['o que vamos fazer com o resultado?','o que preciso saber para decidir?','o que responde a essa pergunta?'][i],X-20,Y[i]-10,400,{f:42,w:500,lh:54}))})}},
{tit:'Pergunta 1:\nquem vai cancelar?',extra:.8,
 fala:'Decisão: para quem ligar antes que saia? Então a pergunta é quem vai cancelar. Existe uma variável-resposta, sim ou não. O verbo é classificar, e o caminho é a regressão logística.',
 draw(g,t,d,S){const k=seg(t,.5,2.6);cen.class(g,S,seg(t,2,d*.72));bolas(g,S,S.gr,S.cl,k,cinz,S.cor.class);com(g,seg(t,d*.8,d*.86),()=>selo(g,'classificar → regressão logística',W-60,468,{f:44,w:700,al:'right'}));nota(g)}},
{tit:'Pergunta 2:\nque perfis existem?',extra:.8,
 fala:'Outra decisão: que planos criar? Agora a pergunta é que perfis de alunos existem. Ninguém é variável-resposta aqui. O verbo é agrupar, e o caminho é a análise de cluster.',
 draw(g,t,d,S){const k=seg(t,.5,2.6);com(g,1-seg(t,.2,.8),()=>cen.class(g,S,1));cen.clus(g,S,seg(t,2,d*.75));bolas(g,S,S.cl,S.cz,k,S.cor.class,i=>t>d*.34+S.at[i]?S.cor.clus(i):C.cinza);com(g,seg(t,d*.8,d*.86),()=>selo(g,'agrupar → cluster',W-60,468,{f:44,w:700,al:'right'}));nota(g)}},
{tit:'Pergunta 3:\ncomo resumir?',extra:1,
 fala:'Terceira decisão: que unidade premiar? Há muitos indicadores, e eles andam juntos. A pergunta é como resumir tudo em um índice. O verbo é reduzir, e o caminho é a análise de componentes principais, a PCA.',
 voz:'Terceira decisão: que unidade premiar? Há muitos indicadores, e eles andam juntos. A pergunta é como resumir tudo em um índice. O verbo é reduzir, e o caminho é a análise de componentes principais, a P C A.',
 draw(g,t,d,S){const k=seg(t,.5,2.6),p=seg(t,d*.55,d*.72);com(g,1-seg(t,.2,.8),()=>cen.clus(g,S,1));cen.red(g,S,seg(t,2,d*.6));if(p>0){const q=io(p);S.rd.forEach((a,i)=>{g.globalAlpha=.3*Math.sin(q*Math.PI)+.0;linha(g,a[0],a[1],S.pj[i][0],S.pj[i][1],C.ocre,3)});g.globalAlpha=1;bolas(g,S,S.rd,S.pj,p,()=>C.azul,()=>C.teal)}else bolas(g,S,S.cz,S.rd,k,S.cor.clus,S.cor.red);
  com(g,seg(t,d*.82,d*.88),()=>selo(g,'reduzir → PCA',W-60,468,{f:44,w:700,al:'right'}));nota(g,'Dados ilustrativos · com dois indicadores, para caber no desenho')}},
{tit:'A mesma base, três técnicas',extra:3.4,
 fala:'Viu? Os dados não mudaram. O que mudou foi a pergunta. Quem escolhe a técnica é ela, não o software.',
 sua:{dica:'Sua vez: toque em cada pergunta e veja a base se reorganizar',ini:S=>({de:'gr',para:'class',t0:0}),mover(x,y,u,S,fase){if(fase!=='ini'||y>520||y<330)return;const n=['class','clus','red'][clamp(Math.floor((x-60)/320),0,2)];if(n!==u.para){u.de=u.para;u.para=n;u.t0=S.agora}}},
 draw(g,t,d,S){const N=['class','clus','red'],R=['Quem cancela?','Que perfis?','Que índice?'],TE=['Logística','Cluster','PCA'];let de,para,k,ex;
  if(S.sua){de=S.u.de;para=S.u.para;k=seg(S.agora-S.u.t0,0,1.3);ex=seg(S.agora-S.u.t0,.9,2.4)}else{const c=d/3.0,i=Math.min(2,Math.floor(t/c)),u=t-i*c;para=N[i];de=i?N[i-1]:'red';k=seg(u,.1,1.3);ex=seg(u,.9,2.2)}
  const pos=n=>n==='gr'?S.gr:S.f[n],cor=n=>n==='gr'?cinz:S.cor[n];cen[para](g,S,ex);bolas(g,S,pos(de),pos(para),k,cor(de),cor(para));
  N.forEach((n,i)=>{const on=n===para,x=60+i*324;g.fillStyle=on?C.teal:'#fff';g.strokeStyle=on?C.teal:C.linha;g.lineWidth=4;rr(g,x,350,312,96,26);g.fill();g.stroke();txt(g,R[i],x+156,411,{f:38,w:700,c:on?'#fff':C.ink,al:'center'})});
  com(g,ex,()=>selo(g,TE[N.indexOf(para)],W-60,500,{f:46,w:700,al:'right',bg:C.otint,c:'#7A5C22'}));nota(g)}},
{tit:'Olhe a natureza do dado',extra:1.2,
 fala:'Antes de rodar, olhe a natureza de cada variável. Unidade, você só conta. Plano, você põe em ordem, mas não soma. Mensalidade, você soma e tira média. O tipo do dado limita a conta, e a conta limita a técnica.',
 draw(g,t,d,S){const L=[['Unidade','nominal','contar','#6D4BB8',.17],['Plano','ordinal','ordenar',C.ocre,.31],['Mensalidade','métrica','tirar média',C.teal,.5]];L.forEach(([a,b,c,cor,h],i)=>{const y=470+i*340,k=out(seg(t,d*h,d*h+.6));com(g,k,()=>{ponto(g,86,y+4,16,cor);txt(g,a,120,y+20,{f:50,w:700,fam:'"Inter Tight"'});txt(g,b,120,y+70,{f:36,w:600,c:cor});selo(g,c,120,y+136,{f:38,w:700,bg:'#fff',bd:cor,c:cor});
   const x0=510,u=t-d*h;if(i===0){['Asa Norte','Asa Sul','Águas C.','Taguat.'].forEach((s,j)=>{const x=x0+j*132,n=[4,3,5,3][j];for(let q=0;q<n;q++){const kk=out(seg(u,.5+j*.25+q*.12,.9+j*.25+q*.12));com(g,kk,()=>ponto(g,x+50,y+110-q*34-20*(1-kk),14,cor))}txt(g,s,x+50,y+168,{f:24,w:600,c:C.cinza,al:'center'})})}
   if(i===1){[['Básico',120,70],['Plus',160,130],['Premium',240,210]].reduce((x,[s,w,hh],j)=>{const kk=out(seg(u,.5+j*.5,1+j*.5));g.globalAlpha=.25+.25*j;g.fillStyle=cor;rr(g,x,y+130-hh*kk,w-8,hh*kk,[12,12,0,0]);g.fill();g.globalAlpha=1;com(g,kk,()=>txt(g,s,x+w/2-4,y+172,{f:30,w:600,c:C.ink,al:'center'}));return x+w},x0)}
   if(i===2){linha(g,x0,y+80,x0+500,y+80,C.ink,5,out(seg(u,.3,1)));[89,129,169].forEach((v,j)=>{const x=x0+60+j*190,kk=out(seg(u,.8+j*.3,1.2+j*.3));com(g,kk,()=>{linha(g,x,y+60,x,y+100,C.ink,5);txt(g,'R$ '+v,x,y+146,{f:34,w:600,al:'center'})})});const kk=an(u,2.4,3.4);if(kk>0){const x=lerp(x0+440,x0+250,kk);com(g,kk,()=>{ponto(g,x,y+80,20,cor);txt(g,'média',x,y+38,{f:38,w:700,c:cor,al:'center'})})}}})})}},
{tit:'Significativo não é\no mesmo que importante',extra:2.6,
 fala:'E um último cuidado. Com 1.200 alunos, satisfação de 3,9 contra 3,8 dá um p de 0,03. É significativo. Mas o tamanho do efeito é 0,14: as duas curvas quase se sobrepõem. Você reformaria uma unidade por isso?',
 voz:'E um último cuidado. Com mil e duzentos alunos, satisfação de três vírgula nove contra três vírgula oito dá um p de zero vírgula zero três. É significativo. Mas o tamanho do efeito é zero vírgula catorze: as duas curvas quase se sobrepõem. Você reformaria uma unidade por isso?',
 sua:{dica:'Sua vez: arraste o número de alunos. O p muda, o efeito não',ini:S=>({k:.62}),mover(x,y,u){u.k=clamp((x-160)/760)}},
 draw(g,t,d,S){const Q=plano(110,560,970,1080,1.6,6.1,0,.62),dp=.7,f=(m,x)=>Math.exp(-.5*((x-m)/dp)**2)/(dp*2.5066);const des=(m,c,k)=>{if(k<=0)return;g.beginPath();g.moveTo(Q.X(1.6),Q.b);for(let x=1.6;x<=lerp(1.6,6.1,k)+.001;x+=.05)g.lineTo(Q.X(x),Q.Y(f(m,x)));g.lineTo(Q.X(lerp(1.6,6.1,k)),Q.b);g.globalAlpha=.18;g.fillStyle=c;g.fill();g.globalAlpha=1;g.strokeStyle=c;g.lineWidth=7;g.beginPath();for(let x=1.6;x<=lerp(1.6,6.1,k)+.001;x+=.05)g[x===1.6?'moveTo':'lineTo'](Q.X(x),Q.Y(f(m,x)));g.stroke()};
  const s=S.sua;des(3.8,C.azul,s?1:an(t,1,2.6));des(3.9,C.ocre,s?1:an(t,1.8,3.4));linha(g,Q.l,Q.b,Q.r,Q.b,C.ink,4);
  com(g,s?1:seg(t,3,3.8),()=>{linha(g,Q.X(3.8),Q.b,Q.X(3.8),Q.Y(f(3.8,3.8)),C.azul,5);linha(g,Q.X(3.9),Q.b,Q.X(3.9),Q.Y(f(3.9,3.9)),C.ocre,5);txt(g,'demais: 3,8',Q.X(3.8)-26,Q.t-14,{f:42,w:700,c:C.azul,al:'right'});txt(g,'Taguatinga: 3,9',Q.X(3.9)+22,Q.t-14,{f:42,w:700,c:'#7A5C22'});txt(g,'satisfação dos alunos',W/2,Q.b+50,{f:34,w:600,al:'center',c:C.cinza})});
  const kk=s?S.u.k:lerp(0,.6,an(t,d*.24,d*.42)),n=s?Math.round(Math.exp(lerp(Math.log(40),Math.log(12000),kk))/20)*20:Math.round(Math.exp(lerp(Math.log(40),Math.log(1200),kk/.6))),z=(.1/dp)*Math.sqrt(n*.1875),p=2*(1-phi(z)),sig=p<.05,vz=s?1:seg(t,d*.2,d*.25);
  com(g,vz,()=>{txt(g,'n = '+br(n,0),110,1230,{f:62,w:700,fam:'"Inter Tight"'});txt(g,p<.001?'p < 0,001':'p = '+br(p),110,1318,{f:62,w:700,fam:'"Inter Tight"',c:sig?C.teal:C.cinza});selo(g,sig?'significativo':'não significativo',110,1394,{f:38,w:700,bg:sig?C.tint:'#EEF0EE',c:sig?C.teal:C.cinza})});
  com(g,s?1:seg(t,d*.58,d*.64),()=>{txt(g,'efeito',980,1210,{f:40,w:600,c:'#7A5C22',al:'right'});mat(g,'*d* = 0,14',980,1310,{f:92,c:C.ocre,al:'right'});selo(g,'pequeno',980,1394,{f:38,w:700,al:'right',bg:C.otint,c:'#7A5C22'})});
  if(s)desliza(g,160,1476,760,kk);else nota(g,'Dados ilustrativos')}},
{tit:'Para levar para a aula',extra:2.8,
 fala:'Guarde a ordem: decisão, pergunta, dado, técnica. Até a aula, pense: que decisão você tomaria com a base da empresa em que trabalha ou quer trabalhar?',
 draw(g,t,d,S){fecho(g,t,d,['Decisão: o que muda depois do resultado?','Pergunta: há uma variável-resposta? Qual é o verbo?','Técnica: é a consequência das duas primeiras.'],'Que decisão você tomaria com a base da empresa em que trabalha?',[.5,1.9,3.3])}}
]});
}
