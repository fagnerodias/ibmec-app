/* Pílula · Econometria I · Aula 3 — base real wage2: 935 homens, EUA, 1980. Simples: 0,0598; com QI: 0,0391 (QI 0,0059); QI em educ: 3,534 */
{
const{W,H,C,clamp,seg,io,out,lerp,an,rng,gauss,br,com,txt,bloco,mat,rr,ponto,linha,caneta,curva,seta,sub,circ,no,selo,eixos,plano,desliza,fecho}=PIL;
const P=plano(150,540,1020,1330,8.4,18.6,4.6,8.2),COR=['#7B8490',C.ocre,C.teal];
const fonte=(g,s,k=1)=>com(g,k,()=>txt(g,s||'Base wage2 (Wooldridge): 935 homens, EUA, 1980',W/2,1490,{f:28,c:C.cinza,al:'center'}));
const A0=5.65829,A1=.03912,A2=.00586;
const ax={xt:[9,12,15,18],yt:[5,6,7,8],xl:'Anos de estudo',yl:'Logaritmo do salário',yx:90};
PIL.add({id:'eco03',disc:'eco',aula:3,titulo:'Regressão múltipla e viés de variável omitida',chamada:'Quando o QI entra, o retorno do estudo cai',capa:15,
prep(){const D=PIL.wage2,r=rng(8),q=D.map(p=>p[1]).sort((a,b)=>a-b),c1=q[Math.floor(q.length/3)],c2=q[Math.floor(q.length*2/3)],n=D.length,mx=D.reduce((a,p)=>a+p[0],0)/n,my=D.reduce((a,p)=>a+p[2],0)/n;return{D,mx,my,jx:D.map(()=>(r()-.5)*.62),g:D.map(p=>p[1]<c1?0:p[1]<c2?1:2),at:D.map(()=>r()),mq:D.reduce((a,p)=>a+p[1],0)/n}},
cenas:[
{tit:'Quando o QI entra, o retorno do estudo cai',extra:1.4,
 fala:'Com 935 trabalhadores, um ano a mais de estudo vem com 6% a mais de salário. Agora coloco o QI no modelo. O retorno do estudo cai para 3,9%. Os dados são os mesmos. O que aconteceu?',
 voz:'Com novecentos e trinta e cinco trabalhadores, um ano a mais de estudo vem com seis por cento a mais de salário. Agora coloco o QI no modelo. O retorno do estudo cai para três vírgula nove por cento. Os dados são os mesmos. O que aconteceu?',
 draw(g,t,d,S){const k1=an(t,1.4,3),k2=an(t,d*.56,d*.68),y0=1290,esc=105;linha(g,110,y0,970,y0,C.ink,5);const b=(x,v,c,a,s1,s2)=>com(g,a,()=>{g.fillStyle=c;rr(g,x,y0-v*esc,300,v*esc,[24,24,0,0]);g.fill();txt(g,br(v,1)+'%',x+150,y0-v*esc-34,{f:104,w:700,fam:'"Inter Tight"',c,al:'center'});txt(g,s1,x+150,y0+58,{f:42,w:700,al:'center'});txt(g,s2,x+150,y0+108,{f:34,w:500,c:C.cinza,al:'center'})});
  b(160,5.98*k1,C.azul,seg(t,1.2,1.8),'só estudo','no modelo');b(620,lerp(5.98,3.91,k2),C.teal,seg(t,d*.46,d*.54),'estudo + QI','no modelo');if(k2>.6)com(g,seg(k2,.6,1),()=>{linha(g,460,y0-5.98*esc,930,y0-5.98*esc,C.azul,4,1,[14,12]);seta(g,970,y0-5.9*esc,970,y0-4.05*esc,{c:C.err,lw:7,b:0})});fonte(g)}},
{tit:'O QI estava escondido na nuvem',extra:1.6,
 fala:'Olhe a nuvem de novo, agora com cor. Cinza é QI mais baixo; ocre, do meio; verde, mais alto. Os verdes estão mais à direita e também mais em cima: quem tem QI maior estudou mais e ganha mais.',
 draw(g,t,d,S){eixos(g,P,ax);S.D.forEach((p,i)=>{const h=d*.22+S.at[i]*d*.2,k=seg(t,h,h+.4),kk=out(seg(t,.2+S.at[i],.8+S.at[i]));g.globalAlpha=(.34+.16*k)*kk;ponto(g,P.X(p[0]+S.jx[i]),P.Y(p[2]),8+1.5*k,k>.5?COR[S.g[i]]:C.ink)});g.globalAlpha=1;
  const M=[0,1,2].map(j=>{let a=0,b=0,n=0;S.D.forEach((p,i)=>{if(S.g[i]===j){a+=p[0];b+=p[2];n++}});return[a/n,b/n]});M.forEach((m,j)=>{const k=out(seg(t,d*.58+j*.7,d*.58+j*.7+.6));if(k>0){g.fillStyle='#fff';g.strokeStyle=COR[j];g.lineWidth=10;g.beginPath();g.arc(P.X(m[0]),P.Y(m[1]),34*k,0,7);g.fill();g.stroke();if(j)seta(g,P.X(M[j-1][0])+30,P.Y(M[j-1][1])-22,P.X(m[0])-34,P.Y(m[1])+26,{c:C.ink,lw:6,b:0,k})}});
  com(g,seg(t,d*.24,d*.3),()=>['QI baixo','QI médio','QI alto'].forEach((s,j)=>{ponto(g,190+j*280,424,14,COR[j]);txt(g,s,214+j*280,436,{f:38,w:600})}));com(g,seg(t,d*.62,d*.68),()=>txt(g,'círculos grandes: média de cada grupo',P.r,P.b-26,{f:30,w:600,c:C.cinza,al:'right'}));fonte(g)}},
{tit:'A reta simples soma dois caminhos',extra:1.4,
 fala:'O estudo chega ao salário por um caminho direto. Mas anda junto com o QI, e o QI também puxa o salário. Quando o QI fica de fora, a reta entrega tudo ao estudo: o efeito dele e a carona.',
 draw(g,t,d,S){const A=[220,760],B=[860,760],Q=[540,1210];const flui=(P0,c,h)=>{if(t<h)return;for(let i=0;i<5;i++){const u=((t-h)*.38+i/5)%1,p=P0[Math.floor(u*40)];g.globalAlpha=Math.sin(u*Math.PI)*.95*seg(t,h,h+.6);ponto(g,p[0],p[1],11,c)}g.globalAlpha=1};
  const c1=curva(368,740,706,740,-.03),c2=curva(300,884,436,1112,-.05),c3=curva(650,1112,786,884,-.05);seta(g,368,740,706,740,{b:-.03,lw:8,k:an(t,1.2,2.2)});flui(c1,C.teal,2.4);
  const k=seg(t,d*.24,d*.3);com(g,k,()=>{linha(g,300,884,436,1112,C.ocre,8,k);seta(g,650,1112,786,884,{c:C.ocre,lw:8,b:-.05,k:an(t,d*.34,d*.42)})});flui(c2,C.ocre,d*.42);flui(c3,C.ocre,d*.42);
  no(g,...A,140,'Anos de\nestudo',C.teal,seg(t,.3,.9),{f:44});no(g,...B,140,'Salário',C.ink,seg(t,.6,1.2),{f:44});const fora=an(t,d*.58,d*.66);no(g,...Q,130,'QI',C.ocre,k,{f:60,tr:fora>.5,ct:'#7A5C22'});
  com(g,seg(t,1.8,2.6),()=>txt(g,'direto',540,690,{f:42,w:700,c:C.teal,al:'center'}));com(g,seg(t,d*.4,d*.46),()=>txt(g,'carona',540,1020,{f:42,w:700,c:'#7A5C22',al:'center'}));
  com(g,fora,()=>selo(g,'QI fora do modelo: a reta soma os dois',W/2,1434,{f:44,w:700,al:'center',bg:C.etint,c:C.err}))}},
{tit:'De onde vem?\nA conta fecha',extra:2.4,
 fala:'Dá para conferir. Cada ponto de QI vale 0,59% de salário, e cada ano de estudo vem com 3,5 pontos de QI a mais. Multiplique: 2,1% de carona. Somando ao efeito direto, 3,9%, voltamos aos 6% da reta simples.',
 voz:'Dá para conferir. Cada ponto de QI vale zero vírgula cinquenta e nove por cento de salário, e cada ano de estudo vem com três pontos e meio de QI a mais. Multiplique: dois vírgula um por cento de carona. Somando ao efeito direto, três vírgula nove, voltamos aos seis por cento da reta simples.',
 draw(g,t,d,S){const x0=110,esc=143,y=760,k1=an(t,d*.72,d*.8),k2=an(t,d*.54,d*.64);com(g,seg(t,.4,1),()=>mat(g,'simples = direto + *β*_{2} × *δ*',W/2,520,{f:74,al:'center'}));com(g,seg(t,1,1.6),()=>{txt(g,'β₂: quanto vale um ponto de QI',W/2,1010,{f:38,w:600,c:'#7A5C22',al:'center'});txt(g,'δ: pontos de QI a mais por ano de estudo',W/2,1066,{f:38,w:600,c:'#7A5C22',al:'center'})});
  com(g,seg(t,d*.18,d*.24),()=>{mat(g,'0,59%',330,1200,{f:88,c:C.ocre,al:'center'});txt(g,'por ponto de QI',330,1262,{f:34,c:C.cinza,w:600,al:'center'})});com(g,seg(t,d*.34,d*.4),()=>{mat(g,'×',540,1200,{f:80,al:'center'});mat(g,'3,53',750,1200,{f:88,c:C.ocre,al:'center'});txt(g,'pontos por ano',750,1262,{f:34,c:C.cinza,w:600,al:'center'})});
  com(g,seg(t,d*.52,d*.56),()=>mat(g,'= 2,07% de carona',W/2,1390,{f:80,al:'center',c:C.ocre}));
  const barra=(x,w,c,s,k)=>{if(k<=0)return;g.fillStyle=c;rr(g,x,y-80,w*k,130,16);g.fill();com(g,seg(k,.7,1),()=>txt(g,s,x+w/2,y+4,{f:52,w:700,c:'#fff',al:'center'}))};const D=3.912*esc;barra(x0,D,C.teal,'direto 3,9%',k1);barra(x0+D+6,2.071*esc-6,C.ocre,'+2,1%',k2);
  com(g,seg(t,d*.84,d*.9),()=>{linha(g,x0,y+90,x0+5.983*esc,y+90,C.ink,5);linha(g,x0,y+74,x0,y+106,C.ink,5);linha(g,x0+5.983*esc,y+74,x0+5.983*esc,y+106,C.ink,5);txt(g,'6,0% da reta simples',x0+3*esc,y+154,{f:48,w:700,al:'center'})});fonte(g)}},
{tit:'“Mantendo o QI constante”',extra:3,
 fala:'É isso que a regressão múltipla faz. Ela compara pessoas de QI parecido e só varia o estudo. Dentro de cada faixa, a reta sobe mais devagar: 3,9% por ano. Mude a faixa de QI: a reta sobe ou desce inteira, com a mesma inclinação.',
 voz:'É isso que a regressão múltipla faz. Ela compara pessoas de QI parecido e só varia o estudo. Dentro de cada faixa, a reta sobe mais devagar: três vírgula nove por cento por ano. Mude a faixa de QI: a reta sobe ou desce inteira, com a mesma inclinação.',
 sua:{dica:'Sua vez: arraste a faixa de QI e veja quem é comparado com quem',ini:S=>({q:100}),mover(x,y,u){u.q=lerp(75,130,clamp((x-160)/760))}},
 draw(g,t,d,S){const Q=plano(150,560,1020,1230,8.4,18.6,4.6,8.2),q=S.sua?S.u.q:lerp(100,80,an(t,d*.62,d*.72))+45*an(t,d*.76,d*.92)-0;eixos(g,Q,{xt:[9,12,15,18],yt:[5,6,7,8],yl:'Logaritmo do salário',yx:90});txt(g,'Anos de estudo',585,Q.b+92,{f:32,w:600,al:'center'});
  const k=S.sua?1:seg(t,d*.16,d*.24);let n=0;S.D.forEach((p,i)=>{const on=Math.abs(p[1]-q)<=4;if(on)n++;g.globalAlpha=on?lerp(.2,.85,k):lerp(.2,.09,k);ponto(g,Q.X(p[0]+S.jx[i]),Q.Y(p[2]),on?8+3*k:8,on&&k>.5?C.ocre:C.ink)});g.globalAlpha=1;
  com(g,S.sua?.6:seg(t,1,1.6)*.6,()=>linha(g,Q.X(9),Q.Y(S.my+.05984*(9-S.mx)),Q.X(18),Q.Y(S.my+.05984*(18-S.mx)),C.azul,6,1,[16,14]));
  const L=v=>A0+A1*v+A2*q,kl=S.sua?1:an(t,d*.34,d*.46);linha(g,Q.X(9),Q.Y(L(9)),Q.X(18),Q.Y(L(18)),C.teal,10,kl);com(g,kl,()=>{txt(g,'3,9% por ano',Q.X(9.1),Q.Y(7.78),{f:46,w:700,c:C.teal});linha(g,Q.X(14.2),Q.Y(4.86),Q.X(15),Q.Y(4.86),C.azul,6,1,[14,10]);txt(g,'sem o QI: 6%',Q.r,Q.Y(4.8),{f:36,w:600,c:C.azul,al:'right'})});
  com(g,k,()=>selo(g,'QI entre '+Math.round(q-4)+' e '+Math.round(q+4)+' · '+n+' pessoas',150,1384,{f:40,w:700,bg:C.otint,c:'#7A5C22'}));if(S.sua)desliza(g,160,1486,760,(q-75)/55);else fonte(g)}},
{tit:'Para que lado vai o viés?',extra:1.4,
 fala:'Para saber o lado do viés, multiplique dois sinais: o efeito da variável omitida em y e a relação dela com x. Sinais iguais, a reta exagera para cima. Sinais diferentes, puxa para baixo.',
 draw(g,t,d,S){const x=[430,730],y=[760,1060],s=270;com(g,seg(t,.4,1),()=>{txt(g,'relação da omitida com x',x[0]+s,520,{f:38,w:700,al:'center'});['+','−'].forEach((c,i)=>txt(g,c,x[i]+s/2,614,{f:84,w:700,al:'center',c:C.azul}));bloco(g,'efeito da omitida em y',90,850,280,{f:38,w:700,lh:50});['+','−'].forEach((c,i)=>txt(g,c,360,y[i]+30,{f:84,w:700,al:'center',c:C.azul}))});
  [[0,0,1],[1,1,1],[0,1,0],[1,0,0]].forEach(([i,j,p],n)=>{const h=d*(p?.52:.76)+(n%2)*.7,k=out(seg(t,h,h+.6));g.strokeStyle=C.linha;g.lineWidth=5;rr(g,x[i]+8,y[j]-125+8,s-16,s-16,30);g.stroke();com(g,k,()=>{g.fillStyle=p?C.tint:C.otint;rr(g,x[i]+8,y[j]-125+8,s-16,s-16,30);g.fill();const cx=x[i]+s/2,cy=y[j]-10;seta(g,cx,cy+(p?46:-66),cx,cy+(p?-66:46),{c:p?C.teal:C.ocre,lw:11,b:0,k});txt(g,p?'para cima':'para baixo',cx,cy+100,{f:36,w:700,c:p?C.teal:'#7A5C22',al:'center'})})});
  com(g,seg(t,d*.62,d*.68),()=>txt(g,'QI e estudo: + com +',W/2,1340,{f:44,w:700,c:C.teal,al:'center'}));com(g,seg(t,d*.62,d*.68),()=>txt(g,'por isso 6% exagera os 3,9%',W/2,1398,{f:38,w:600,c:C.cinza,al:'center'}))}},
{tit:'Mais dados não resolvem',extra:2,
 fala:'E se eu coletar mais gente? Não resolve. A estimativa fica mais precisa, só que em torno dos 6%, não dos 3,9%. Amostra grande cura o acaso. Não cura a variável que faltou.',
 voz:'E se eu coletar mais gente? Não resolve. A estimativa fica mais precisa, só que em torno dos seis por cento, não dos três vírgula nove. Amostra grande cura o acaso. Não cura a variável que faltou.',
 sua:{dica:'Sua vez: aumente a amostra e veja para onde a curva converge',ini:S=>({k:.3}),mover(x,y,u){u.k=clamp((x-160)/760)}},
 draw(g,t,d,S){const X=v=>110+v/.1*860,y=1120,k=S.sua?S.u.k:an(t,d*.2,d*.66),n=Math.round(Math.exp(lerp(Math.log(200),Math.log(100000),k))/10)*10,s=.00596*Math.sqrt(935/n),alt=Math.min(560,170*Math.sqrt(n/200)*1.05);
  g.beginPath();for(let v=0;v<=.1001;v+=.0002)g[v?'lineTo':'moveTo'](X(v),y-alt*Math.exp(-.5*((v-.0598)/s)**2));g.strokeStyle=C.err;g.lineWidth=7;g.stroke();g.lineTo(X(.1),y);g.lineTo(X(0),y);g.globalAlpha=.14;g.fillStyle=C.err;g.fill();g.globalAlpha=1;linha(g,X(0),y,X(.1),y,C.ink,5);[0,2,4,6,8,10].forEach(v=>txt(g,v+'%',X(v/100),y+48,{f:32,w:600,c:C.cinza,al:'center'}));
  linha(g,X(.0391),y,X(.0391),540,C.teal,6,1,[16,12]);txt(g,'com o QI: 3,9%',X(.0391)-18,560,{f:42,w:700,c:C.teal,al:'right'});txt(g,'sem o QI: 6%',X(.0598)+30,510,{f:42,w:700,c:C.err});
  txt(g,'n = '+br(n,0),110,1296,{f:62,w:700,fam:'"Inter Tight"'});com(g,S.sua?1:seg(t,d*.7,d*.76),()=>selo(g,n>20000?'preciso e errado':'converge para 6%',980,1276,{f:46,w:700,al:'right',bg:C.etint,c:C.err}));if(S.sua)desliza(g,160,1430,760,k);else txt(g,'Ilustração com os coeficientes e o erro-padrão da base wage2',W/2,1490,{f:28,c:C.cinza,al:'center'})}},
{tit:'Controlar tudo? Também não',extra:1.2,
 fala:'Então é só controlar tudo? Não. Se eu controlo a ocupação, apago parte do efeito que quero medir, porque o estudo muda o salário justamente ao mudar a ocupação. Controle bom vem antes do tratamento, não depois.',
 draw(g,t,d,S){const y=900;const cor=an(t,d*.42,d*.5);seta(g,330,y,414,y,{lw:8,k:an(t,1.6,2.3),b:0,c:cor>.5?C.cinza:C.teal});seta(g,670,y,754,y,{lw:8,k:an(t,2.3,3),b:0,c:cor>.5?C.cinza:C.teal});no(g,205,y,122,'Estudo',C.teal,seg(t,.3,.9),{f:44});no(g,540,y,126,'Ocupação',cor>.5?C.err:C.ocre,seg(t,1.2,1.8),{f:42,ct:cor>.5?C.err:'#7A5C22'});no(g,880,y,122,'Salário',C.ink,seg(t,.6,1.2),{f:44});
  seta(g,245,y-128,836,y-128,{b:-.3,lw:7,k:an(t,3,4)});com(g,cor,()=>{caneta(g,curva(330,y-60,414,y+60,0),C.err,10,cor);caneta(g,curva(670,y-60,754,y+60,0),C.err,10,cor);txt(g,'controlada: esse caminho some',W/2,y+210,{f:42,w:700,c:C.err,al:'center'})});
  com(g,seg(t,d*.8,d*.86),()=>{selo(g,'antes do tratamento: controle bom',W/2,1270,{f:44,w:700,al:'center'});selo(g,'consequência dele: controle ruim',W/2,1370,{f:44,w:700,al:'center',bg:C.etint,c:C.err})})}},
{tit:'Para levar para a aula',extra:2.8,
 fala:'Controlar é comparar pessoas parecidas no que você incluiu. O que ficou de fora continua em u. No seu problema, qual é a variável que mais faz falta?',
 draw(g,t,d,S){fecho(g,t,d,['Variável omitida só gera viés se afeta y e anda com x.','Multiplique os sinais para saber o lado do viés.','Mais dados não corrigem; controle ruim piora.'],'No seu problema, qual variável omitida faz mais falta?',[.5,2,3.4])}}
]});
}
