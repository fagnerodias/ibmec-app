/* Pílula · Como usar o app: telas do próprio app (dados de exemplo), na ordem em que o aluno usa */
{
const{W,H,C,clamp,seg,io,out,lerp,an,com,txt,bloco,larg,rr,ponto,linha,caneta,curva,seta,circ,selo,fecho}=PIL;
/* caixas em pontos da tela do celular (390 de largura); geradas por fotos.py */
const CX={"nav":{"h":58,"cx":{"inicio":[0,0,78,58],"aulas":[78,0,78,58],"estudar":[156,0,78,58],"msg":[234,0,78,58],"cal":[312,0,78,58]}},"login":{"h":640,"cx":{"google":[25,370,340,47],"uso":[25,505,340,97]}},"entrada":{"h":850,"cx":{"disc":[18,460,354,68],"nome":[18,641,354,46],"mat":[18,724,354,46],"pedir":[18,782,354,47]}},"espera":{"h":700,"cx":{"verif":[18,431,354,47]}},"quadro":{"h":1000,"cx":{"sino":[338,1,44,44],"perg":[18,414,354,33],"lista":[18,456,354,220],"cont":[192,698,186,128]}},"alertas":{"h":700,"cx":{"ligar":[34,265,148,47],"aj":[317,56,55,44]}},"ajustes":{"h":1000,"cx":{"quer":[34,320,160,21]}},"aulas":{"h":900,"cx":{"a2":[18,278,354,94]}},"aula2":{"h":800,"cx":{"pil":[18,541,243,52],"ouvir":[270,541,102,52]}},"aula1":{"h":1100,"cx":{"quiz":[18,72,133,26],"mat":[18,466,167,26]}},"estudar":{"h":1100,"cx":{"rev":[34,395,296,21],"sim":[34,663,160,47],"come":[34,832,101,47],"mapa":[34,278,141,47]}},"mural":{"h":700,"cx":{"tar":[109,141,92,42],"duv":[207,141,75,42],"prof":[286,141,86,42]}},"mural-tarefas":{"h":700,"cx":{}},"mural-duvidas":{"h":700,"cx":{}},"mural-prof":{"h":700,"cx":{}},"agenda":{"h":850,"cx":{"baixar":[34,632,203,47]}},"chamada":{"h":1000,"cx":{"cod":[34,493,229,51],"card":[18,404,354,156]}}};
const IM={},img=n=>{if(IM[n])return IM[n];const i=IM[n]=new Image();i.decoding='async';i.onload=()=>{i.ok=1;document.querySelectorAll('canvas[data-capa="uso"]').length&&PIL.capas&&PIL.capas(document)};i.src=(PIL.usoBase||'')+(/\//.test(n)||/png$/.test(n)?n:'pilulas/uso/'+n+'.webp');return i};
PIL.usoCarrega=()=>Promise.all([...Object.keys(CX).filter(k=>k!=='nav'),'nav-inicio','nav-aulas','nav-estudar','nav-msg','nav-cal','icone-512.png','img/fagner-acenando.webp'].map(n=>{const i=img(n);return i.ok?0:i.decode().then(()=>i.ok=1).catch(()=>{})}));
/* moldura do celular */
const F={x:100,y:352,w:880,h:1150},E=F.w/390,NV=58*E,VIS=(F.h)/E;
const pinta=(g,n,sy,dx,nav)=>{const i=img(n);g.fillStyle=/login|entrada|espera/.test(n)?'#1F4C40':C.bg;g.fillRect(F.x+dx,F.y,F.w,F.h);if(i.ok)g.drawImage(i,F.x+dx,F.y-sy*E,F.w,F.w*i.height/i.width);
  if(nav){const v=img('nav-'+nav);g.fillStyle=C.bg;g.fillRect(F.x+dx,F.y+F.h-NV,F.w,NV);if(v.ok)g.drawImage(v,F.x+dx,F.y+F.h-NV,F.w,NV)}};
const moldura=(g,f)=>{g.save();rr(g,F.x,F.y,F.w,F.h,46);g.clip();f();g.restore();g.strokeStyle=C.ink;g.lineWidth=9;rr(g,F.x,F.y,F.w,F.h,46);g.stroke()};
const lim=(n,y,nav)=>{const h=(CX[n]||{h:700}).h,v=VIS-(nav?58:0);return clamp(y,0,Math.max(0,h-v))};
const cent=(n,c,nav)=>{const b=CX[n]&&CX[n].cx[c];return b?lim(n,b[1]+b[3]/2-(VIS-(nav?58:0))*.46,nav):0};
/* toque: anel que fecha no ponto */
const toque=(g,x,y,k)=>{if(k<=0||k>=1)return;const q=k<.45?k/.45:1,r=lerp(120,40,out(q));g.save();g.globalAlpha=k<.45?.35+.5*q:1-seg(k,.6,1);g.fillStyle='rgba(178,141,67,.35)';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=C.ocre;g.lineWidth=8;g.stroke();g.restore()};
/* momento em que a frase começa, pela posição no texto */
const quando=(c,d,s)=>{const i=c.fala.indexOf(s);if(i<0)throw Error('uso: '+s);return .15+(d-.7-(c.extra||0))*i/c.fala.length};
/* P: [frase, tela, {nav, alvo, y, toca, marca}] */
const passos=P=>function(g,t,d,S){const c=this;const T=c._q||(c._q=P.map(p=>p[0]?quando(c,d,p[0]):0));let i=T.length-1;while(i>0&&t<T[i])i--;
  const est=j=>{const[,n,o={}]=P[j];return{n,nav:o.nav,y:o.y!=null?lim(n,o.y,o.nav):o.alvo?cent(n,o.alvo,o.nav):0,o}};
  const b=est(i),a=i?est(i-1):b,u=t-T[i],k=io(seg(u,0,.7));
  moldura(g,()=>{if(a.n===b.n)pinta(g,b.n,lerp(a.y,b.y,k),0,b.nav);else{const q=io(seg(u,0,.5));if(q<1)pinta(g,a.n,a.y,-F.w*.28*q,a.nav);if(q>0)pinta(g,b.n,b.y,F.w*(1-q),b.nav)}
    const m=b.o.nm?(CX.nav.cx[b.o.nm]):b.o.alvo&&CX[b.n]&&CX[b.n].cx[b.o.alvo];
    if(m&&!b.o.seco){const na=b.o.nm,x=F.x+(m[0]+m[2]/2)*E,y=na?F.y+F.h-NV/2:F.y+(m[1]+m[3]/2-lerp(a.n===b.n?a.y:b.y,b.y,k))*E;circ(g,x,y,Math.min(m[2]*E/2+(na?-6:20),F.w/2-12),m[3]*E/2+(na?-14:16),/login|entrada|espera/.test(b.n)?'#EBC873':C.ocre,8,seg(u,.6,1.3));if(b.o.toca)toque(g,x,y,seg(u,1.1,2))}});
};
const cel=(g,x,y,w,h,k,f)=>com(g,k,()=>{g.fillStyle='#fff';g.strokeStyle=C.linha;g.lineWidth=4;rr(g,x,y,w,h,34);g.fill();g.stroke();f&&f()});
const passo3=(g,x,y,n,s,k,des)=>com(g,k,()=>{ponto(g,x,y,30,C.teal);txt(g,String(n),x,y+13,{f:36,w:700,c:'#fff',al:'center'});bloco(g,s,x+54,y+13,des?500:760,{f:38,w:600,lh:48});des&&des(x+640,y)});
const compart=(g,x,y,c=C.teal)=>{g.strokeStyle=c;g.lineWidth=6;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x-14,y-8);g.lineTo(x-28,y-8);g.lineTo(x-28,y+36);g.lineTo(x+28,y+36);g.lineTo(x+28,y-8);g.lineTo(x+14,y-8);g.moveTo(x,y+12);g.lineTo(x,y-38);g.moveTo(x-15,y-24);g.lineTo(x,y-39);g.lineTo(x+15,y-24);g.stroke()};
const icone=(g,x,y,s,k=1)=>{const i=img('icone-512.png');g.save();rr(g,x-s/2*k,y-s/2*k,s*k,s*k,s*.23*k);g.clip();if(i.ok)g.drawImage(i,x-s/2*k,y-s/2*k,s*k,s*k);else{g.fillStyle='#1F4C40';g.fill()}g.restore()};
const BT=['inicio','aulas','estudar','msg','cal'],TE={inicio:'quadro',aulas:'aulas',estudar:'estudar',msg:'mural',cal:'agenda'};
PIL.add({id:'uso',disc:'eco',aula:0,cab:['Prof. Fagner Dias','#B28D43'],dir:'Como usar o app',titulo:'Como usar o app',chamada:'Como usar o app das aulas',capa:5,
cenas:[
{tit:'O app das nossas aulas',extra:.6,
 fala:'Este é o aplicativo das nossas aulas. Ele avisa o que vem pela frente, guarda o material e ajuda você a estudar um pouco por dia. Em menos de 3 minutos, você sai daqui sabendo usar.',
 voz:'Este é o aplicativo das nossas aulas. Ele avisa o que vem pela frente, guarda o material e ajuda você a estudar um pouco por dia. Em menos de três minutos, você sai daqui sabendo usar.',
 draw(g,t,d){const i=img('img/fagner-acenando.webp');const k=1;if(i.ok){const w=640,h=w*i.height/i.width;g.drawImage(i,W/2-w/2-150,1510-h,w,h)}
  icone(g,820,560,230,.85+.15*out(seg(t,.2,.8)));txt(g,'Prof. Fagner',820,730,{f:38,w:600,al:'center'});
  [['avisa',.24],['guarda',.42],['ajuda',.56]].forEach(([s,h],j)=>com(g,out(seg(t,d*h,d*h+.6)),()=>selo(g,s,1010,900+j*130,{f:46,w:700,al:'right',bg:C.tint})))}},
{tit:'1. Ponha o app no celular',extra:.6,
 fala:'Primeiro, ponha o app na tela inicial. No Android, abra o link no Chrome, toque nos três pontos e em Instalar. No iPhone, abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início. Depois, entre sempre pelo ícone com a minha figura.',
 draw(g,t,d){const q=s=>quando(this,d,s),a=q('No Android'),b=q('No iPhone'),z=q('Depois');
  const A=(y,nm,k,L,h0)=>cel(g,70,y,940,400,k,()=>{txt(g,nm,112,y+76,{f:50,w:700,fam:'"Inter Tight"',c:C.teal});L.forEach((l,j)=>passo3(g,150,y+146+j*92,j+1,l[0],out(seg(t,l[1],l[1]+.5)),l[2]))});
  A(400,'Android',seg(t,a-.3,a+.2),[['Abra o link no Chrome',q('abra o link')],['Toque nos três pontos',q('toque nos três'),(x,y)=>[-20,0,20].forEach(v=>ponto(g,x+130,y+v,7,C.teal))],['Escolha “Instalar app”',q('em Instalar')]]);
  A(840,'iPhone',seg(t,b-.3,b+.2),[['Abra o link no Safari',q('abra no Safari')],['Toque em Compartilhar',q('toque em Compartilhar'),(x,y)=>compart(g,x+130,y)],['“Adicionar à Tela de Início”',q('em Adicionar')]]);
  const k=out(seg(t,z,z+.7));com(g,k,()=>{icone(g,W/2-130,1390,170,.8+.2*k);txt(g,'Prof. Fagner',W/2-10,1384,{f:50,w:700,fam:'"Inter Tight"'});txt(g,'entre sempre por aqui',W/2-10,1436,{f:36,w:500,c:C.cinza})})}},
{tit:'2. Peça o acesso',extra:.8,
 fala:'Agora entre com a sua conta Google, a que você vai usar o semestre todo. Escolha a disciplina, escreva nome e matrícula e toque em Pedir acesso. Eu recebo o pedido e autorizo. Aí aparecem as aulas da sua disciplina.',
 draw:passos([['','login',{y:0}],['conta Google','login',{alvo:'google',toca:1}],['Escolha a disciplina','entrada',{alvo:'disc'}],['escreva nome','entrada',{alvo:'nome'}],['matrícula','entrada',{alvo:'mat'}],['Pedir acesso','entrada',{alvo:'pedir',toca:1}],['Eu recebo','espera',{y:60}],['Aí aparecem','quadro',{nav:'inicio',y:0}]])},
{tit:'3. Ligue os alertas',extra:.8,
 fala:'Este passo faz diferença: ligue os alertas. Toque no sino, depois em Ligar os alertas, e permita. O app lembra a véspera da aula, a prova, o prazo e avisa quando eu respondo. Lembrete automático é no máximo um por dia, nunca de madrugada. Em Ajustes, você escolhe o que quer receber.',
 draw:passos([['','quadro',{nav:'inicio',y:0}],['Toque no sino','quadro',{nav:'inicio',alvo:'sino',toca:1}],['Ligar os alertas, e','alertas',{nav:'inicio',alvo:'ligar',toca:1}],['O app lembra','alertas',{nav:'inicio',y:190}],['Em Ajustes','ajustes',{nav:'inicio',y:250}]])},
{tit:'O Quadro diz o que fazer',extra:3,
 fala:'Embaixo, são cinco botões. O primeiro é o Quadro: ele mostra a próxima aula e uma lista curta do que fazer até lá. O que você faz, o app marca. Aqui também está a contagem para a prova.',
 sua:{dica:'Sua vez: toque nos cinco botões do app',ini:()=>({b:'inicio'}),mover(x,y,u,S,f){if(f==='ini'&&y>F.y+F.h-NV-30&&y<F.y+F.h+30)u.b=BT[clamp(Math.floor((x-F.x)/(F.w/5)),0,4)]}},
 draw(g,t,d,S){if(S.sua){const b=S.u.b||'inicio';moldura(g,()=>{pinta(g,TE[b],0,0,b)});return}
  (this._d||(this._d=passos([['','quadro',{nav:'inicio',y:0}],['O primeiro','quadro',{nav:'inicio',y:0,nm:'inicio'}],['ele mostra a próxima','quadro',{nav:'inicio',y:0}],['uma lista curta','quadro',{nav:'inicio',alvo:'lista',seco:1}],['contagem para','quadro',{nav:'inicio',alvo:'cont',seco:1}]]))).call(this,g,t,d,S)}},
{tit:'Em Aulas, veja a pílula antes',extra:.8,
 fala:'Em Aulas está o semestre inteiro. Toque em uma aula e veja a pílula antes de vir: são 2 ou 3 minutos, com a minha voz. Depois do encontro, ficam ali os materiais e o quiz de saída, que conta para a nota.',
 voz:'Em Aulas está o semestre inteiro. Toque em uma aula e veja a pílula antes de vir: são dois ou três minutos, com a minha voz. Depois do encontro, ficam ali os materiais e o quiz de saída, que conta para a nota.',
 draw:passos([['','aulas',{nav:'aulas',y:0,nm:'aulas'}],['Toque em uma aula','aulas',{nav:'aulas',alvo:'a2',toca:1}],['veja a pílula','aula2',{nav:'aulas',alvo:'pil',toca:1}],['os materiais','aula1',{nav:'aulas',y:440}],['o quiz de saída','aula1',{nav:'aulas',alvo:'quiz',y:20}]])},
{tit:'Em Estudar, um pouco por dia',extra:.8,
 fala:'Em Estudar, a revisão do dia traz três perguntas das aulas anteriores e leva uns 2 minutos. Tem também simulado, cartões de memória e as listas. Perto da prova, toque em Ver o que falta: o app mostra por qual aula começar.',
 voz:'Em Estudar, a revisão do dia traz três perguntas das aulas anteriores e leva uns dois minutos. Tem também simulado, cartões de memória e as listas. Perto da prova, toque em Ver o que falta: o app mostra por qual aula começar.',
 draw:passos([['','estudar',{nav:'estudar',y:0,nm:'estudar'}],['a revisão do dia','estudar',{nav:'estudar',alvo:'rev'}],['simulado','estudar',{nav:'estudar',alvo:'sim'}],['cartões','estudar',{nav:'estudar',alvo:'come'}],['as listas','estudar',{nav:'estudar',y:700}],['Perto da prova','estudar',{nav:'estudar',alvo:'mapa',toca:1}]])},
{tit:'No Mural, fale comigo',extra:.8,
 fala:'No Mural ficam os avisos, as tarefas para entregar e as dúvidas, que a turma vê sem o seu nome. Assunto particular vai na aba Professor. E a Agenda leva aulas, provas e prazos para o calendário do celular.',
 draw:passos([['','mural',{nav:'msg',y:0,nm:'msg'}],['as tarefas','mural-tarefas',{nav:'msg',y:0}],['as dúvidas','mural-duvidas',{nav:'msg',y:0}],['Assunto particular','mural-prof',{nav:'msg',y:0}],['E a Agenda','agenda',{nav:'cal',y:0,nm:'cal'}],['para o calendário','agenda',{nav:'cal',alvo:'baixar',toca:1}]])},
{tit:'Na sala, use o app também',extra:.6,
 fala:'Na sala, quando eu abrir a chamada, digite o código do projetor. A pergunta ao vivo e o quiz de saída chegam do mesmo jeito.',
 draw:passos([['','chamada',{nav:'aulas',y:0}],['digite o código','chamada',{nav:'aulas',alvo:'cod'}],['o quiz de saída','aula1',{nav:'aulas',alvo:'quiz',y:20}]])},
{tit:'Três coisas para hoje',extra:2.4,
 fala:'Então, hoje: instale o app, peça o acesso e ligue os alertas. Se algo não abrir, vá em Ajustes e toque em Relatar um problema. A gente se vê na aula!',
 draw(g,t,d,S){fecho(g,t,d,['Instale o app na tela inicial do celular.','Entre com o Google e peça o acesso.','Toque no sino e ligue os alertas.'],'Já ligou os alertas? A gente se vê na aula!',[.6,1.6,2.6])}}
]});
}
