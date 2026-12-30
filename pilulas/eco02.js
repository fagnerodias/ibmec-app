/* Pílula · Econometria I · Aula 2 — base real wage1: log(salário) em anos de estudo, β̂₁ = 0,0827 (ep 0,0076), t = 10,94 */
{
const{W,H,C,clamp,seg,io,out,lerp,an,rng,gauss,br,com,txt,bloco,mat,rr,ponto,linha,caneta,curva,seta,sub,circ,no,selo,eixos,plano,desliza,fecho}=PIL;
const P=plano(150,500,1020,960,-.6,18.6,-1,3.5),PG=plano(150,520,1020,1330,-.6,18.6,-1,3.5),SEM=13,EP=.00757,B=.0827,TC=1.9645;
const phi=z=>{const t=1/(1+.2316419*Math.abs(z)),p=.3989422804*Math.exp(-z*z/2)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>0?1-p:p};
const dn=x=>.39894*Math.exp(-x*x/2);
const fonte=(g,s,k=1)=>com(g,k,()=>txt(g,s||'Base wage1 (Wooldridge): 526 trabalhadores, EUA, 1976',W/2,1490,{f:28,c:C.cinza,al:'center'}));
const ics=(S,sem)=>{const r=rng(sem),L=[];for(let k=0;k<100;k++){let a=0,c=0;const Q=[];for(let i=0;i<100;i++){const j=Math.floor(r()*S.n);Q.push(j);a+=S.x[j];c+=S.l[j]}a/=100;c/=100;let q=0,z=0,y=0;Q.forEach(j=>{q+=(S.x[j]-a)**2;z+=(S.x[j]-a)*(S.l[j]-c);y+=(S.l[j]-c)**2});const b=z/q,e=Math.sqrt((y-b*z)/98/q);L.push([b-1.9845*e,b+1.9845*e,b])}return L};
PIL.add({id:'eco02',disc:'eco',aula:2,titulo:'Inferência na regressão simples',chamada:'8,3% por ano de estudo: sinal ou sorte?',capa:13,
prep(){const D=PIL.wage1,n=D.length,x=D.map(p=>p[0]),l=D.map(p=>Math.log(p[1])),mx=x.reduce((a,b)=>a+b)/n,my=l.reduce((a,b)=>a+b)/n,r=rng(12);let q=0,z=0;x.forEach((v,i)=>{q+=(v-mx)**2;z+=(v-mx)*l[i]});
  const jx=x.map(()=>(r()-.5)*.44),S={n,x,l,mx,my,b:z/q,jx,pm:[],bs:[]};
  for(let k=0;k<700;k++){const y=l.slice();for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[y[i],y[j]]=[y[j],y[i]]}let s=0;x.forEach((v,i)=>s+=(v-mx)*y[i]);S.bs.push(s/q);if(k<12)S.pm.push(y)}
  S.ic=ics(S,SEM);return S},
cenas:[
{tit:'8,3% por ano de estudo: sinal ou sorte?',extra:.8,
 fala:'Usando o logaritmo do salário, cada ano a mais de estudo vem com cerca de 8,3% a mais de salário. Mas esse número saiu de uma amostra só. E se for sorte?',
 voz:'Usando o logaritmo do salário, cada ano a mais de estudo vem com cerca de oito vírgula três por cento a mais de salário. Mas esse número saiu de uma amostra só. E se for sorte?',
 draw(g,t,d,S){eixos(g,PG,{xt:[0,4,8,12,16],yt:[0,1,2,3],xl:'Anos de estudo',yl:'Logaritmo do salário por hora',yx:90});S.x.forEach((v,i)=>{const h=.2+((i*37)%100)/60,k=out(seg(t,h,h+.7));g.globalAlpha=.3*k;ponto(g,PG.X(v+S.jx[i]),PG.Y(S.l[i])-40*(1-k),9,C.ink)});g.globalAlpha=1;
  const k=an(t,2.6,4),L=v=>S.my+S.b*(v-S.mx);linha(g,PG.X(0),PG.Y(L(0)),PG.X(18),PG.Y(L(18)),C.teal,9,k);com(g,seg(t,4.2,5),()=>selo(g,'+8,3% por ano',PG.X(4.2),PG.Y(2.75),{f:64,w:700,al:'center'}));
  com(g,seg(t,d*.72,d*.78),()=>{const p=1+.05*Math.sin(t*5);txt(g,'?',PG.X(16.4),PG.Y(-.55),{f:210*p,w:700,fam:'"Inter Tight"',c:C.ocre,al:'center'})});fonte(g)}},
{tit:'E se o estudo não valesse nada?',extra:3,
 fala:'Imagine um mundo em que o estudo não vale nada. É a hipótese nula: beta 1 igual a zero. Para enxergar esse mundo, embaralhe os salários entre as pessoas. A reta deita. Repito centenas de vezes: as inclinações ficam perto de zero. A nossa está lá longe.',
 voz:'Imagine um mundo em que o estudo não vale nada. É a hipótese nula: beta um igual a zero. Para enxergar esse mundo, embaralhe os salários entre as pessoas. A reta deita. Repito centenas de vezes: as inclinações ficam perto de zero. A nossa está lá longe.',
 draw(g,t,d,S){const G=plano(150,1080,1020,1370,-.032,.1,0,150);eixos(g,P,{xt:[0,4,8,12,16],yt:[0,1,2,3]});const h0=d*.36,h1=d*.62;let de=S.l,pa=S.l,k=0,m=0;
  if(t>h0){const c=t<h1?(h1-h0)/3:.45,u=t<h1?(t-h0)/c:3+(t-h1)/c,i=Math.floor(u);k=io(clamp((u-i)*(t<h1?1.5:1.25)));de=i?S.pm[(i-1)%12]:S.l;pa=S.pm[i%12];m=t<h1?Math.min(3,Math.floor(u+.4)):Math.min(700,3+Math.floor(Math.pow(seg(t,h1,d-3.4),1.7)*697))}
  S.x.forEach((v,i)=>{g.globalAlpha=.26;ponto(g,P.X(v+S.jx[i]),P.Y(lerp(de[i],pa[i],k)),8,C.ink)});g.globalAlpha=1;
  let b0=0,b1=0;S.x.forEach((v,i)=>{b0+=(v-S.mx)*de[i];b1+=(v-S.mx)*pa[i]});const q=S.x.reduce((a,v)=>a+(v-S.mx)**2,0),b=lerp(b0,b1,k)/q;linha(g,P.X(0),P.Y(S.my-b*S.mx),P.X(18),P.Y(S.my+b*(18-S.mx)),t>h0?C.ocre:C.teal,8);
  com(g,seg(t,3.2,4)*(1-seg(t,h0+.2,h0+.6)),()=>{g.fillStyle=C.bg;rr(g,190,520,400,110,20);g.fill();mat(g,'H_{0}: *β*_{1} = 0',214,596,{f:72,c:C.ocre})});
  com(g,seg(t,h0,h0+.6),()=>{txt(g,m<=3?'embaralhando os salários…':m+' embaralhadas',P.l+24,P.t+36,{f:38,w:700,c:'#7A5C22'});linha(g,G.l,G.b,G.r,G.b,C.ink,4);[0,.02,.04,.06,.08].forEach(v=>txt(g,br(v),G.X(v),G.b+42,{f:28,c:C.cinza,al:'center'}));txt(g,'inclinação da reta',W/2+45,G.b+92,{f:32,w:600,al:'center'})});
  const nb=44,H2=Array(nb).fill(0);for(let i=0;i<m;i++){const j=Math.floor((S.bs[i]+.032)/.003);if(j>=0&&j<nb)H2[j]++}H2.forEach((c,j)=>{if(c){const x=G.X(-.032+j*.003),y=G.Y(c);g.fillStyle=C.ocre;g.globalAlpha=.8;rr(g,x+1,y,G.X(.003)-G.X(0)-2,G.b-y,[5,5,0,0]);g.fill();g.globalAlpha=1}});
  const f=an(t,d-3.2,d-2);if(f>0){linha(g,G.X(S.b),G.b,G.X(S.b),G.t+40,C.teal,8,f);com(g,f,()=>txt(g,'a nossa: 0,083',G.r,G.t+12,{f:44,w:700,c:C.teal,al:'right'}))}}},
{tit:'t: a distância em erros-padrão',extra:2,
 fala:'Quão longe? Use a régua certa: o erro-padrão, que mede quanto a estimativa costuma balançar de amostra para amostra. Divida 0,0827 por 0,0076. Dá quase 11. A nossa estimativa está a 11 erros-padrão do zero.',
 voz:'Quão longe? Use a régua certa: o erro-padrão, que mede quanto a estimativa costuma balançar de amostra para amostra. Divida zero vírgula zero oito dois sete por zero vírgula zero zero sete seis. Dá quase onze. A nossa estimativa está a onze erros-padrão do zero.',
 draw(g,t,d,S){const k=seg(t,.4,1);com(g,k,()=>{mat(g,'*t* =',130,640,{f:110});mat(g,'*β̂*_{1} − 0',560,590,{f:80,al:'center',c:C.teal});linha(g,370,626,750,626,C.ink,5);mat(g,'ep(*β̂*_{1})',560,722,{f:80,al:'center',c:C.ocre})});
  com(g,seg(t,d*.5,d*.55),()=>{mat(g,'0,0827',W/2-60,900,{f:76,al:'right',c:C.teal});mat(g,'÷',W/2,900,{f:76,al:'center'});mat(g,'0,0076',W/2+60,900,{f:76,c:C.ocre})});
  const x0=110,un=80,y=1230,u=seg(t,d*.6,d*.84)*10.94;com(g,seg(t,d*.55,d*.6),()=>{linha(g,x0,y,x0+un*11,y,C.ink,6);for(let i=0;i<=11;i++){linha(g,x0+i*un,y-16,x0+i*un,y+16,C.ink,4);txt(g,String(i),x0+i*un,y+66,{f:34,w:600,c:C.cinza,al:'center'})}txt(g,'erros-padrão a partir do zero',W/2,y+126,{f:34,w:600,al:'center'})});
  for(let i=0;i<11;i++){const q=clamp(u-i,0,i===10?.94:1);if(q>0){const a=x0+i*un;g.strokeStyle=C.ocre;g.lineWidth=6;g.lineCap='round';g.beginPath();for(let s=0;s<=q+.001;s+=.05){const X=a+s*un,Y=y-20-Math.sin(s*Math.PI)*50;g[s?'lineTo':'moveTo'](X,Y)}g.stroke()}}
  if(u>0){ponto(g,x0+u*un,y-(u<10.9?20+Math.abs(Math.sin(u*Math.PI))*50:0),20,C.teal);txt(g,'t = '+br(u,1),clamp(x0+u*un,230,880),y-120,{f:72,w:700,fam:'"Inter Tight"',c:C.teal,al:'center'})}}},
{tit:'O p-valor é a área que sobra',extra:2.6,
 fala:'Se a hipótese nula fosse verdade, os valores de t cairiam quase sempre perto de zero. Só 5% das amostras passariam de 1,96 para um lado ou para o outro. O p-valor é a área que sobra nas pontas: quanto menor, mais estranho seria ver o que vimos.',
 voz:'Se a hipótese nula fosse verdade, os valores de t cairiam quase sempre perto de zero. Só cinco por cento das amostras passariam de um vírgula noventa e seis para um lado ou para o outro. O p-valor é a área que sobra nas pontas: quanto menor, mais estranho seria ver o que vimos.',
 sua:{dica:'Sua vez: arraste o t e veja o p-valor mudar',ini:S=>({v:1.2}),mover(x,y,u){u.v=clamp((x-160)/760)*4}},
 draw(g,t,d,S){const Q=plano(90,560,990,1090,-4.2,4.2,0,.43),v=S.sua?S.u.v:t<d*.58?1.9645:lerp(1.9645,3.2,an(t,d*.62,d*.74))-1.9*an(t,d*.76,d*.86)+1.1*an(t,d*.88,d*.96);
  const area=(a,b,c,al)=>{if(b<=a)return;g.globalAlpha=al;g.fillStyle=c;g.beginPath();g.moveTo(Q.X(a),Q.b);for(let x=a;x<b;x+=.05)g.lineTo(Q.X(x),Q.Y(dn(x)));g.lineTo(Q.X(b),Q.Y(dn(b)));g.lineTo(Q.X(b),Q.b);g.fill();g.globalAlpha=1};
  const ka=S.sua?1:seg(t,d*.34,d*.42);area(v,4.2,C.ocre,.75*ka);area(-4.2,-v,C.ocre,.75*ka);
  const k=S.sua?1:an(t,.4,2.4);g.strokeStyle=C.ink;g.lineWidth=7;g.lineJoin='round';g.beginPath();for(let x=-4.2;x<=lerp(-4.2,4.2,k)+.001;x+=.05)g[x===-4.2?'moveTo':'lineTo'](Q.X(x),Q.Y(dn(x)));g.stroke();linha(g,Q.l,Q.b,Q.r,Q.b,C.ink,4);
  [-4,-2,0,2,4].forEach(x=>txt(g,String(x).replace('-','−'),Q.X(x),Q.b+46,{f:32,c:C.cinza,al:'center'}));txt(g,'valores de t se H₀ fosse verdade',W/2,Q.b+100,{f:34,w:600,al:'center'});
  com(g,ka,()=>{linha(g,Q.X(v),Q.b,Q.X(v),Q.Y(dn(v))-60,C.ocre,6);linha(g,Q.X(-v),Q.b,Q.X(-v),Q.Y(dn(v))-60,C.ocre,6);const p=2*(1-phi(v)),fi=v===1.9645;txt(g,'t = '+br(v),110,1330,{f:72,w:700,fam:'"Inter Tight"'});txt(g,p<.001?'p < 0,001':'p = '+br(p,p<.01?3:2),110,1420,{f:72,w:700,fam:'"Inter Tight"',c:'#7A5C22'});selo(g,p<=.0501?'surpreendente a 5%':'nada de estranho',980,1360,{f:42,w:700,al:'right',bg:p<=.0501?C.otint:'#EEF0EE',c:p<=.0501?'#7A5C22':C.cinza})});
  if(S.sua)desliza(g,160,1490,760,v/4)}},
{tit:'O que o p-valor não é',extra:1,
 fala:'Duas leituras erradas aparecem em toda prova. O p-valor não é a chance de a hipótese nula ser verdadeira. E não diz se o efeito é grande: diz só o quanto os dados destoam do zero.',
 draw(g,t,d,S){[['“Há 3% de chance de H₀ ser verdadeira”','O p-valor já parte de H₀ verdadeira.',.3],['“O p é pequeno, então o efeito é grande”','Tamanho se lê no coeficiente, com a unidade.',.56]].forEach(([a,b,h],i)=>{const y=500+i*460,k=out(seg(t,d*h-1.2,d*h-.5));com(g,k,()=>{g.fillStyle='#fff';g.strokeStyle=C.linha;g.lineWidth=4;rr(g,70,y,940,190,36);g.fill();g.stroke();bloco(g,a,115,y+82,850,{f:50,w:600,lh:66,c:C.ink})});
   caneta(g,curva(100,y+168,980,y+26,.01),C.err,9,an(t,d*h+.9,d*h+1.7));const q=out(seg(t,d*h+1.9,d*h+2.6));com(g,q,()=>{seta(g,130,y+212,170,y+282,{c:C.teal,b:-.2,k:q});bloco(g,b,196,y+296,800,{f:46,w:600,lh:58,c:C.teal})})})}},
{tit:'O intervalo mostra os valores plausíveis',extra:1.4,
 fala:'Mais útil que um sim ou não é o intervalo de confiança. Da estimativa, ande cerca de 2 erros-padrão para cada lado: o retorno fica entre 6,8% e 9,8%. O zero está fora. E 10% também.',
 voz:'Mais útil que um sim ou não é o intervalo de confiança. Da estimativa, ande cerca de dois erros-padrão para cada lado: o retorno fica entre seis vírgula oito e nove vírgula oito por cento. O zero está fora. E dez por cento também.',
 draw(g,t,d,S){const x0=100,x1=980,X=v=>x0+v/.12*(x1-x0),y=900;com(g,seg(t,.3,.9),()=>{linha(g,x0,y,x1,y,C.ink,6);for(let i=0;i<=12;i+=2){linha(g,X(i/100),y-16,X(i/100),y+16,C.ink,4);txt(g,i+'%',X(i/100),y+72,{f:36,w:600,c:C.cinza,al:'center'})}txt(g,'retorno por ano de estudo',W/2,y+136,{f:36,w:600,al:'center'})});
  const k=an(t,d*.42,d*.58),m=TC*EP*k;g.globalAlpha=.25;g.fillStyle=C.teal;g.fillRect(X(B-m),y-70,X(B+m)-X(B-m),140);g.globalAlpha=1;if(k>0)[-1,1].forEach(s=>{linha(g,X(B+s*m),y-80,X(B+s*m),y+80*.9,C.teal,8)});
  com(g,seg(t,.8,1.4),()=>{ponto(g,X(B),y,22,C.teal);txt(g,'8,3%',X(B),y-110,{f:64,w:700,fam:'"Inter Tight"',c:C.teal,al:'center'})});
  com(g,seg(k,.9,1),()=>{txt(g,'6,8%',X(B-m)-8,y-210,{f:56,w:700,al:'right'});txt(g,'9,8%',X(B+m)+8,y-210,{f:56,w:700});seta(g,X(B-m)-50,y-190,X(B-m)-4,y-92,{lw:4,b:.15});seta(g,X(B+m)+50,y-190,X(B+m)+6,y-92,{lw:4,b:-.15})});
  com(g,seg(t,d*.38,d*.44),()=>mat(g,'0,0827 ± 1,96 × 0,0076',W/2,580,{f:72,al:'center'}));
  circ(g,X(0)+2,y+58,52,40,C.ocre,6,an(t,d*.72,d*.8));circ(g,X(.10),y+58,58,42,C.ocre,6,an(t,d*.86,d*.94));com(g,seg(t,d*.74,d*.8),()=>selo(g,'0% e 10% ficam de fora',W/2,1230,{f:46,w:700,al:'center',bg:C.otint,c:'#7A5C22'}));fonte(g)}},
{tit:'95% é da regra, não deste intervalo',extra:2.6,
 fala:'E o que são os 95%? Sorteie 100 amostras e monte 100 intervalos. A regra acerta em cerca de 95 deles. Os vermelhos erraram, e ninguém avisa qual é qual. O seu intervalo é um desses.',
 voz:'E o que são os noventa e cinco por cento? Sorteie cem amostras e monte cem intervalos. A regra acerta em cerca de noventa e cinco deles. Os vermelhos erraram, e ninguém avisa qual é qual. O seu intervalo é um desses.',
 sua:{dica:'Sua vez: toque no gráfico para sortear outras 100 amostras',ini:S=>({s:SEM,t0:-9}),mover(x,y,u,S,f){if(f==='ini'){u.s++;u.t0=S.agora;S.ic2=ics(S,u.s)}}},
 draw(g,t,d,S){const X=v=>90+(v+.01)/.19*900,L=S.sua&&S.ic2?S.ic2:S.ic,n=S.sua?Math.floor(seg(S.agora-S.u.t0,0,1.6)*100):Math.floor(seg(t,2.6,d*.62)*100);let e=0;for(let i=0;i<n;i++){const[a,b,c]=L[i],ok=a<=S.b&&b>=S.b,y=478+i*8.4;if(!ok)e++;linha(g,X(a),y,X(b),y,ok?C.teal:C.err,ok?3.4:6);if(!ok)ponto(g,X(c),y,6,C.err)}
  linha(g,X(S.b),450,X(S.b),1330,C.ink,5);txt(g,'8,3%',X(S.b),434,{f:36,w:700,al:'center'});
  txt(g,n+' intervalos',90,1418,{f:44,w:700,fam:'"Inter Tight"'});selo(g,n?`${n-e} acertaram · ${e} ${e===1?'errou':'erraram'}`:'sorteando…',990,1404,{f:42,w:700,al:'right',bg:e?C.etint:C.tint,c:e?C.err:C.teal});fonte(g,'amostras de 100 pessoas sorteadas da base, tratada como população')}},
{tit:'Nenhum dos dois corrige viés',extra:1.2,
 fala:'Por fim, a armadilha. Se a habilidade ficou escondida em u, a estimativa está deslocada, e o intervalo fica estreito em torno do número errado. Mais precisão não é mais verdade. Isso é assunto da próxima aula.',
 draw(g,t,d,S){const y=860,k=an(t,d*.32,d*.46),n=an(t,d*.5,d*.66),c=lerp(330,760,k),s=lerp(170,46,n);com(g,seg(t,.4,1),()=>{linha(g,100,y,980,y,C.ink,6);linha(g,330,y-230,330,y+40,C.ink,6,1,[16,12]);txt(g,'efeito verdadeiro',330,y+92,{f:38,w:700,al:'center'})});
  g.strokeStyle=C.err;g.fillStyle=C.err;g.beginPath();for(let x=c-3.4*s;x<=c+3.4*s;x+=4){const Y=y-Math.min(300,15500/s)*Math.exp(-.5*((x-c)/s)**2);g[x===c-3.4*s?'moveTo':'lineTo'](x,Y)}g.lineWidth=7;com(g,seg(t,1,1.8),()=>{g.stroke();g.globalAlpha*=.14;g.fill()});
  com(g,seg(t,d*.4,d*.48),()=>{seta(g,340,y-320,c-10,y-320,{c:C.err,lw:6,b:-.04,k});txt(g,'viés',(330+c)/2,y-350,{f:46,w:700,c:C.err,al:'center'})});com(g,k,()=>txt(g,'a nossa estimativa',c,y+92,{f:38,w:700,c:C.err,al:'center'}));
  com(g,seg(t,d*.7,d*.76),()=>selo(g,'preciso, em torno do número errado',W/2,1160,{f:46,w:700,al:'center',bg:C.etint,c:C.err}));txt(g,'Ilustração',W/2,1490,{f:28,c:C.cinza,al:'center'})}},
{tit:'Para levar para a aula',extra:2.8,
 fala:'Guarde: o p-valor mede a surpresa, o intervalo mostra o que é plausível, e nenhum dos dois conserta um viés. E se a amostra tivesse 100 mil pessoas, tudo ficaria significativo?',
 voz:'Guarde: o p-valor mede a surpresa, o intervalo mostra o que é plausível, e nenhum dos dois conserta um viés. E se a amostra tivesse cem mil pessoas, tudo ficaria significativo?',
 draw(g,t,d,S){fecho(g,t,d,['p-valor: quão estranho seria o dado se H₀ fosse verdade.','Intervalo: os valores plausíveis para o efeito, com unidade.','Significativo não quer dizer grande nem livre de viés.'],'Com 100 mil pessoas na amostra, tudo ficaria significativo?',[.5,2,3.6])}}
]});
}
