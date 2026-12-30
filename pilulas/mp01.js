/* Pílula · Métodos Preditivos · Aula 1 — base real: Inside Airbnb Rio (set/2026); contagens conferidas no script da aula */
{
const{W,H,C,clamp,seg,io,out,lerp,an,rng,gauss,br,com,txt,bloco,mat,rr,ponto,linha,caneta,curva,seta,sub,circ,no,selo,eixos,plano,desliza,fecho}=PIL;
const O=[164,92,51,52,47,33,24,20,17],N=500,TODOS=[12822,7145,4822,3647,2957,2394,2095,1741,1566],NT=39189,DI=[.187];
const BEN=[1,2,3,4,5,6,7,8,9].map(d=>Math.log10(1+1/d)),qui=(o,n)=>o.map((x,i)=>(x-n*BEN[i])**2/(n*BEN[i]));
const P=plano(120,520,1020,1330,.4,9.6,0,.36),bw=74;
const fonte=(g,s,k=1)=>com(g,k,()=>txt(g,s||'500 anúncios sorteados · Inside Airbnb, Rio, set/2026',W/2,1490,{f:28,c:C.cinza,al:'center'}));
const digs=(g,Q=P,al=1)=>com(g,al,()=>{for(let d=1;d<=9;d++)txt(g,String(d),Q.X(d),Q.b+52,{f:42,w:700,al:'center'});linha(g,Q.l,Q.b,Q.r,Q.b,C.ink,4)});
const barra=(g,Q,d,v,c,al=1,w=bw)=>{const y=Q.Y(v);g.globalAlpha=al;g.fillStyle=c;rr(g,Q.X(d)-w/2,y,w,Math.max(0,Q.b-y),[12,12,0,0]);g.fill();g.globalAlpha=1};
/* densidade da qui-quadrado com 8 gl */
const dq=x=>x<=0?0:x**3*Math.exp(-x/2)/96;
PIL.add({id:'mp01',disc:'mp',aula:1,titulo:'Testes de aderência',chamada:'Dá para auditar números pelo primeiro dígito?',capa:18.5,
prep(){const r=rng(9),b=[];O.forEach((n,d)=>{for(let i=0;i<n;i++)b.push({d,i})});for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}const ct=Array(9).fill(0);b.forEach((p,k)=>{p.i=ct[p.d]++;p.x0=80+r()*920;p.h=k/b.length});
  return{b,ct:qui(O,N),x2:qui(O,N).reduce((a,c)=>a+c),x2t:qui(TODOS,NT).reduce((a,c)=>a+c)}},
cenas:[
{tit:'Dá para auditar números pelo primeiro dígito?',extra:.4,
 fala:'Um auditor sorteia 500 anúncios do Airbnb no Rio e anota quantas avaliações cada um tem. De cada número, ele olha só o primeiro dígito: 25 vira 2, 37 vira 3, 52 vira 5. Dá para descobrir alguma coisa assim?',
 voz:'Um auditor sorteia quinhentos anúncios do Airbnb no Rio e anota quantas avaliações cada um tem. De cada número, ele olha só o primeiro dígito: vinte e cinco vira dois, trinta e sete vira três, cinquenta e dois vira cinco. Dá para descobrir alguma coisa assim?',
 draw(g,t,d,S){[['2','5',0],['3','7',1],['5','2',2]].forEach(([a,b,i])=>{const h=1+i*.5,k=out(seg(t,h,h+.7)),y=560+i*290;if(k<=0)return;com(g,k,()=>{const x=90-60*(1-k);g.fillStyle='#fff';g.strokeStyle=C.linha;g.lineWidth=3;rr(g,x,y,900,230,36);g.fill();g.stroke();
   txt(g,'anúncio '+(i+1),x+48,y+72,{f:34,c:C.cinza,w:600});txt(g,'avaliações',x+48,y+180,{f:34,c:C.cinza});
   const m=an(t,d*.52+i*1.1,d*.52+i*1.1+.8),q=seg(t,d*.5+i*1.1,d*.5+i*1.1+.4);txt(g,a,x+330,y+172,{f:170,w:700,fam:'"Inter Tight"',c:q>0?C.teal:C.ink});com(g,1-.75*q,()=>txt(g,b,x+432,y+172,{f:170,w:700,fam:'"Inter Tight"'}));
   seta(g,x+570,y+118,x+700,y+118,{k:m,lw:7});com(g,seg(m,.6,1),()=>{no(g,x+790,y+116,74,a,C.teal,1,{f:80,bg:C.tint})})})})
   ;fonte(g,'Três dos 500 anúncios sorteados · Inside Airbnb, Rio, set/2026',seg(t,3,4))}},
{tit:'Faça a sua aposta',extra:1.6,
 fala:'Antes de ver, aposte: em que porcentagem dos anúncios o primeiro dígito é 1? São nove dígitos possíveis. Muita gente divide por nove e responde 11%.',
 voz:'Antes de ver, aposte: em que porcentagem dos anúncios o primeiro dígito é um? São nove dígitos possíveis. Muita gente divide por nove e responde onze por cento.',
 sua:{dica:'Sua vez: arraste a barra do dígito 1 até a sua aposta',ini:S=>({v:.11}),mover(x,y,u){u.v=clamp(P.iY(y),.02,.36)},fim(u,S){S.palpite=u.v}},
 draw(g,t,d,S){digs(g,P,seg(t,.2,.8));const k=an(t,d*.55,d*.55+1.4);
  for(let e=1;e<=9;e++){const v=S.sua&&e===1?S.u.v:.111*k;if(v>0)barra(g,P,e,v,e===1?C.ocre:C.linha)}
  if(!S.sua){com(g,seg(t,d*.62,d*.7),()=>{linha(g,P.l,P.Y(.111),P.r,P.Y(.111),C.cinza,4,1,[14,12]);txt(g,'11% para cada um?',P.r,P.Y(.111)-28,{f:42,w:700,c:C.cinza,al:'right'})});
   com(g,1-seg(t,d*.5,d*.55),()=>{const p=1+.04*Math.sin(t*4);txt(g,'?',W/2,980,{f:420*p,w:700,fam:'"Inter Tight"',c:C.tint,al:'center'});txt(g,'?',W/2,980,{f:420*p,w:700,fam:'"Inter Tight"',c:'rgba(22,125,127,.25)',al:'center'})})}
  else{const x=P.X(1),y=P.Y(S.u.v),b=Math.sin(S.agora*4)*6;selo(g,br(S.u.v*100,0)+'%',x+56,y-62,{f:72,w:700,c:'#7A5C22',bg:C.otint});g.fillStyle='#fff';g.strokeStyle=C.ocre;g.lineWidth=7;g.beginPath();g.arc(x,y,34,0,7);g.fill();g.stroke();caneta(g,[[x-12,y-6],[x,y-18],[x+12,y-6]],C.ocre,5,1);caneta(g,[[x-12,y+6],[x,y+18],[x+12,y+6]],C.ocre,5,1)}}},
{tit:'O 1 aparece em um terço deles',extra:1.4,
 fala:'Agora os dados. Cada bolinha é um anúncio, caindo na coluna do seu primeiro dígito. O 1 aparece em 164 dos 500: quase 33%. O 9, em apenas 17.',
 voz:'Agora os dados. Cada bolinha é um anúncio, caindo na coluna do seu primeiro dígito. O um aparece em cento e sessenta e quatro dos quinhentos: quase trinta e três por cento. O nove, em apenas dezessete.',
 draw(g,t,d,S){digs(g);const cai=d*.62,cont=Array(9).fill(0),k5=5,ps=17.2;
  S.b.forEach(p=>{const h=.6+p.h*(cai-1.4),k=seg(t,h,h+.8);if(k<=0)return;const X=P.X(p.d+1)+((p.i%k5)-2)*ps*.98,Y=P.b-14-Math.floor(p.i/k5)*ps*1.02,kk=k*k;ponto(g,lerp(p.x0,X,out(k)),lerp(330,Y,kk),7.6,p.d===0?C.teal:C.azul);if(k>=1)cont[p.d]++});
  g.fillStyle=C.bg;g.fillRect(0,300,W,70);
  cont.forEach((c,i)=>{if(c){const y=P.b-20-Math.ceil(c/k5)*ps*1.02;txt(g,String(c),P.X(i+1),y-14,{f:36,w:700,c:i===0?C.teal:C.ink,al:'center'})}});
  if(S.palpite)com(g,seg(t,d*.74,d*.8),()=>{linha(g,P.l,P.Y(S.palpite),P.r,P.Y(S.palpite),C.ocre,5,1,[14,12]);selo(g,'sua aposta: '+br(S.palpite*100,0)+'%',P.r,P.Y(S.palpite)-44,{f:36,w:700,al:'right',bg:C.otint,c:'#7A5C22'})});
  com(g,seg(t,d*.66,d*.72),()=>txt(g,'32,8%',P.X(1)+72,P.b-560,{f:92,w:700,c:C.teal,fam:'"Inter Tight"'}));fonte(g)}},
{tit:'De onde vem?\nA Lei de Benford',extra:1.6,
 fala:'Isso tem nome: Lei de Benford. Pense em algo que cresce sempre no mesmo ritmo, em porcentagem. Para ir de 1 a 2, precisa dobrar. Para ir de 8 a 9, basta crescer 12,5%. Por isso ele passa muito mais tempo começando com 1: 30% do caminho.',
 voz:'Isso tem nome: Lei de Benford. Pense em algo que cresce sempre no mesmo ritmo, em porcentagem. Para ir de um a dois, precisa dobrar. Para ir de oito a nove, basta crescer doze e meio por cento. Por isso ele passa muito mais tempo começando com um: trinta por cento do caminho.',
 draw(g,t,d,S){const x0=90,x1=990,y=640,X=v=>x0+Math.log10(v)*(x1-x0),kv=seg(t,1,d-3),v=Math.pow(10,kv);com(g,seg(t,.3,.9),()=>{linha(g,x0,y,x1,y,C.ink,6);for(let i=1;i<=10;i++){linha(g,X(i),y-22,X(i),y+22,C.ink,4);txt(g,String(i),X(i),y+78,{f:i>7?32:40,w:700,al:'center'})}});
  for(let i=1;i<=9;i++){const a=X(i),b=Math.min(X(i+1),X(v));if(b<=a)break;g.globalAlpha=i===1||i===8?.9:.35;g.fillStyle=i===1?C.teal:i===8?C.ocre:C.azul;g.fillRect(a+2,y-20,b-a-4,40)}g.globalAlpha=1;
  const x=X(v);ponto(g,x,y,26,C.ink);const bx=clamp(x,170,W-170);selo(g,br(v,1),bx,y-94,{f:60,w:700,al:'center',bg:C.ink,c:'#fff'});
  com(g,seg(t,d*.36,d*.42),()=>{seta(g,X(1)+12,y+130,X(2)-12,y+130,{lw:6,b:-.1,k:an(t,d*.36,d*.44)});txt(g,'dobrar: +100%',X(1)+4,y+216,{f:40,w:700,c:C.teal})});
  com(g,seg(t,d*.55,d*.6),()=>{seta(g,X(8),y+130,X(9)+4,y+130,{lw:6,b:-.2,c:C.ocre,k:an(t,d*.55,d*.62)});txt(g,'só +12,5%',X(9)+50,y+216,{f:40,w:700,c:'#7A5C22',al:'right'})});
  /* tempo em cada dígito */
  const Q=plano(120,980,1020,1350,.4,9.6,0,.34);com(g,seg(t,.8,1.4),()=>{digs(g,Q);txt(g,'tempo com cada primeiro dígito',Q.l,Q.t-34,{f:36,w:600})});
  for(let i=1;i<=9;i++){const p=clamp(kv-Math.log10(i),0,BEN[i-1]);if(p>0){barra(g,Q,i,p,i===1?C.teal:i===8?C.ocre:C.azul,i===1||i===8?1:.6);if(p>=BEN[i-1]-1e-6||i===1)txt(g,br(p*100,0)+'%',Q.X(i),Q.Y(p)-16,{f:36,w:700,al:'center'})}}
  com(g,seg(t,d-3,d-2.2),()=>mat(g,'P(*d*) = log_{10}(1 + 1/*d*)',1010,1066,{f:56,al:'right',c:C.teal}))}},
{tit:'O modelo combina com os dados?',extra:1.2,
 fala:'Essa é a pergunta do teste de aderência. Em cada dígito, compare o observado com o esperado. Eleve a diferença ao quadrado e divida pelo esperado. Somando os nove, chegamos ao qui-quadrado: 8,73.',
 voz:'Essa é a pergunta do teste de aderência. Em cada dígito, compare o observado com o esperado. Eleve a diferença ao quadrado e divida pelo esperado. Somando os nove, chegamos ao qui-quadrado: oito vírgula setenta e três.',
 draw(g,t,d,S){const Q=plano(120,470,1020,960,.4,9.6,0,175);digs(g,Q);O.forEach((o,i)=>{barra(g,Q,i+1,o*out(seg(t,.3+i*.06,1+i*.06)),C.azul,.8)});
  const ke=seg(t,1.6,3.2);BEN.forEach((b,i)=>{const k=out(seg(ke,i/11,i/11+.18));if(k>0)linha(g,Q.X(i+1)-46*k,Q.Y(N*b),Q.X(i+1)+46*k,Q.Y(N*b),C.ocre,9)});
  com(g,seg(t,1.4,2),()=>{g.fillStyle=C.azul;rr(g,560,492,34,34,8);g.fill();txt(g,'observado',610,522,{f:38,w:600});linha(g,556,566,598,566,C.ocre,9);txt(g,'esperado (Benford)',610,579,{f:38,w:600,c:'#7A5C22'})});
  const h0=d*.42,dt=(d*.4)/9;com(g,seg(t,h0-1.2,h0-.5),()=>{mat(g,'*χ*^{2} = Σ',118,1158,{f:78});mat(g,'(*O* − *E*)^{2}',548,1126,{f:62,al:'center'});linha(g,430,1146,666,1146,C.ink,4);mat(g,'*E*',548,1208,{f:62,al:'center'})});
  let soma=0,atual=-1;S.ct.forEach((c,i)=>{const k=out(seg(t,h0+i*dt,h0+i*dt+dt*.8));if(k>0){soma+=c*k;atual=i}});
  const esc=880/S.x2;let x=100;S.ct.forEach((c,i)=>{const k=out(seg(t,h0+i*dt,h0+i*dt+dt*.8));if(k<=0)return;const w=c*esc*k;g.fillStyle=i%2?C.teal:'#4FA3A4';g.fillRect(x,1300,Math.max(1,w-3),84);if(w>50)txt(g,String(i+1),x+w/2-1,1356,{f:38,w:700,c:'#fff',al:'center'});x+=w});
  if(atual>=0){txt(g,br(soma),980,1190,{f:110,w:700,fam:'"Inter Tight"',c:C.teal,al:'right'});txt(g,'quanto cada dígito contribui para a soma',100,1434,{f:34,c:C.cinza,w:600});if(t<h0+9*dt){const X=Q.X(atual+1);g.strokeStyle=C.ocre;g.lineWidth=5;rr(g,X-54,Q.Y(Math.max(O[atual],N*BEN[atual]))-22,108,Q.b-Q.Y(Math.max(O[atual],N*BEN[atual]))+94,18);g.stroke()}}}},
{tit:'8,73 é muito ou pouco?',extra:1.4,
 fala:'Se Benford fosse verdade, o acaso produziria valores com esta forma. Só acima de 15,51 seria surpreendente, a 5%. O nosso 8,73 fica bem antes: o p-valor é 0,37. Não rejeitamos Benford. Mas atenção: não rejeitar não é provar.',
 voz:'Se Benford fosse verdade, o acaso produziria valores com esta forma. Só acima de quinze vírgula cinquenta e um seria surpreendente, a cinco por cento. O nosso oito vírgula setenta e três fica bem antes: o p-valor é zero vírgula trinta e sete. Não rejeitamos Benford. Mas atenção: não rejeitar não é provar.',
 draw(g,t,d,S){const Q=plano(90,560,1010,1240,0,24,0,.125),curva2=(a,b,cor,al)=>{g.globalAlpha=al;g.fillStyle=cor;g.beginPath();g.moveTo(Q.X(a),Q.b);for(let x=a;x<=b+.001;x+=.1)g.lineTo(Q.X(x),Q.Y(dq(x)));g.lineTo(Q.X(b),Q.b);g.fill();g.globalAlpha=1};
  const k=an(t,.4,2.6);const kp=an(t,d*.5,d*.6);if(kp>0)curva2(S.x2,lerp(S.x2,24,kp),C.teal,.22);const kc=an(t,d*.26,d*.36);if(kc>0)curva2(15.51,lerp(15.51,24,kc),C.err,.45);
  g.strokeStyle=C.ink;g.lineWidth=7;g.lineJoin='round';g.beginPath();for(let x=0;x<=24*k;x+=.1)g[x?'lineTo':'moveTo'](Q.X(x),Q.Y(dq(x)));g.stroke();linha(g,Q.l,Q.b,Q.r,Q.b,C.ink,4);[0,5,10,15,20].forEach(v=>txt(g,String(v),Q.X(v),Q.b+46,{f:32,c:C.cinza,al:'center'}));mat(g,'*χ*^{2} com 8 graus de liberdade',W/2,Q.b+116,{f:44,al:'center'});
  com(g,kc,()=>{linha(g,Q.X(15.51),Q.b,Q.X(15.51),Q.Y(.062),C.err,6,kc);txt(g,'15,51',Q.X(15.51)+4,Q.Y(.062)-62,{f:52,w:700,c:C.err});txt(g,'limite a 5%',Q.X(15.51)+4,Q.Y(.062)-18,{f:34,w:600,c:C.err})});
  const km=an(t,d*.4,d*.49);if(km>0){const x=lerp(0,S.x2,km);linha(g,Q.X(x),Q.b,Q.X(x),Q.Y(dq(x)),C.teal,8);ponto(g,Q.X(x),Q.Y(dq(x)),20,C.teal);com(g,seg(km,.8,1),()=>txt(g,'8,73',Q.X(S.x2)+30,Q.Y(dq(S.x2))-24,{f:64,w:700,c:C.teal}))}
  com(g,seg(t,d*.56,d*.62),()=>selo(g,'p = 0,37',Q.X(11.2),Q.b-84,{f:48,w:700,al:'center',bg:'#fff',c:C.teal}));
  com(g,seg(t,d*.7,d*.75),()=>selo(g,'Não rejeitar ≠ provar',W/2,1440,{f:52,w:700,al:'center',bg:C.otint,c:'#7A5C22'}))}},
{tit:'Com amostra enorme, quase tudo “rejeita”',extra:2,
 fala:'E com todos os 39.189 anúncios? As barras quase não mudam, mas o qui-quadrado salta para 209, e o teste rejeita. Com tanto anúncio, ele enxerga até desvio minúsculo. Então olhe também o tamanho do desvio, não só o p-valor.',
 voz:'E com todos os trinta e nove mil, cento e oitenta e nove anúncios? As barras quase não mudam, mas o qui-quadrado salta para duzentos e nove, e o teste rejeita. Com tanto anúncio, ele enxerga até desvio minúsculo. Então olhe também o tamanho do desvio, não só o p-valor.',
 sua:{dica:'Sua vez: arraste o tamanho da amostra e veja quando o teste passa a rejeitar',ini:S=>({k:.35}),mover(x,y,u){u.k=clamp((x-160)/760)}},
 draw(g,t,d,S){const Q=plano(120,470,1020,980,.4,9.6,0,.36);digs(g,Q);const m=S.sua?1:an(t,1.4,3.4);TODOS.forEach((o,i)=>barra(g,Q,i+1,lerp(O[i]/N,o/NT,m),C.azul,.8));BEN.forEach((b,i)=>linha(g,Q.X(i+1)-46,Q.Y(b),Q.X(i+1)+46,Q.Y(b),C.ocre,9));
  com(g,1,()=>{g.fillStyle=C.azul;rr(g,560,492,34,34,8);g.fill();txt(g,'observado',610,522,{f:38,w:600});linha(g,556,566,598,566,C.ocre,9);txt(g,'esperado (Benford)',610,579,{f:38,w:600,c:'#7A5C22'})});
  /* mantidas as proporções da base completa, o qui-quadrado cresce com n */
  const kn=S.sua?S.u.k:an(t,d*.3,d*.55),n=Math.round(Math.exp(lerp(Math.log(200),Math.log(NT),kn))),x=S.x2t*n/NT,rej=x>15.51,y0=1240,X=v=>120+Math.log10(1+v)/Math.log10(251)*880;
  txt(g,'n = '+br(n,0),120,1136,{f:62,w:700,fam:'"Inter Tight"'});mat(g,'*χ*^{2} = '+br(x,x<100?1:0),1010,1136,{f:70,al:'right',c:rej?C.err:C.teal});
  g.fillStyle=C.linha;rr(g,120,y0-26,880,52,12);g.fill();g.fillStyle=rej?C.err:C.teal;rr(g,120,y0-26,Math.max(14,X(x)-120),52,12);g.fill();linha(g,X(15.51),y0-48,X(15.51),y0+48,C.ink,6);txt(g,'limite 15,51',X(15.51),y0+92,{f:34,w:600,al:'center'});
  com(g,1,()=>selo(g,rej?'rejeita':'não rejeita',1000,y0+84,{f:42,w:700,al:'right',bg:rej?C.etint:C.tint,c:rej?C.err:C.teal}));
  if(S.sua){desliza(g,160,1440,760,kn,C.ocre)}else com(g,seg(t,d*.74,d*.8),()=>selo(g,'desvio médio: só 0,7 ponto percentual',W/2,1430,{f:42,w:700,al:'center',bg:C.otint,c:'#7A5C22'}));
  txt(g,S.sua?'mesmas proporções da base completa, só o n muda':'barra em escala logarítmica',W/2,S.sua?1514:1506,{f:28,c:C.cinza,al:'center'})}},
{tit:'Benford não vale para tudo',extra:1,
 fala:'E cuidado antes de sair testando. O preço da diária não tem por que seguir Benford: 82% ficam entre 100 e 999 reais, uma faixa só. Aí a diferença não é sinal de fraude: é o modelo errado para aquele dado.',
 voz:'E cuidado antes de sair testando. O preço da diária não tem por que seguir Benford: oitenta e dois por cento ficam entre cem e novecentos e noventa e nove reais, uma faixa só. Aí a diferença não é sinal de fraude: é o modelo errado para aquele dado.',
 draw(g,t,d,S){const x0=100,x1=980,X=v=>x0+(Math.log10(v)-1)/3*(x1-x0),y=820;com(g,seg(t,.3,.9),()=>{linha(g,x0,y,x1,y,C.ink,6);[[10,'R$ 10'],[100,'R$ 100'],[1000,'R$ 1.000'],[10000,'R$ 10.000']].forEach(([v,s],i)=>{linha(g,X(v),y-22,X(v),y+22,C.ink,5);txt(g,s,X(v),y+80,{f:36,w:600,al:i===0?'left':i===3?'right':'center'})})});
  com(g,seg(t,2.4,3.2),()=>{txt(g,'preço da diária',W/2,500,{f:44,w:700,al:'center'});txt(g,'régua em que cada passo multiplica por 10',W/2,1000-52,{f:32,w:500,c:C.cinza,al:'center'})});const k=an(t,d*.34,d*.46);g.globalAlpha=.25;g.fillStyle=C.teal;g.fillRect(X(100),y-290*k,X(1000)-X(100),290*k);g.globalAlpha=1;com(g,k,()=>{txt(g,br(82.3*k,1)+'%',(X(100)+X(1000))/2,y-150,{f:84,w:700,fam:'"Inter Tight"',c:C.teal,al:'center'});txt(g,'das diárias',(X(100)+X(1000))/2,y-90,{f:38,w:600,c:C.teal,al:'center'})});
  const q=an(t,d*.56,d*.68);com(g,seg(t,d*.54,d*.58),()=>{txt(g,'Diárias que começam com 1',100,1050,{f:42,w:700});[['Benford espera',30.1,C.ocre,1130],['nas diárias',18.7,C.azul,1270]].forEach(([s,v,c,yy])=>{txt(g,s,100,yy+10,{f:36,w:600,c:C.cinza});g.fillStyle=c;rr(g,380,yy-34,v*14*q,64,12);g.fill();txt(g,br(v*q,1)+'%',400+v*14*q,yy+16,{f:46,w:700})})});
  com(g,seg(t,d*.8,d*.86),()=>selo(g,'modelo errado, não fraude',W/2,1420,{f:50,w:700,al:'center',bg:C.otint,c:'#7A5C22'}))}},
{tit:'Para levar para a aula',extra:2.2,
 fala:'A ordem é esta: primeiro, o mecanismo que gera o dado. Depois, o teste. Por último, a decisão. Que número do seu trabalho passaria por essa conferência?',
 draw(g,t,d,S){fecho(g,t,d,['O mecanismo: como esse número foi produzido?','O teste: observado e esperado combinam?','A decisão: o desvio é grande o bastante para importar?'],'Que número do seu trabalho passaria por essa conferência?',[2.4,4,5.2])}}
]});
}
