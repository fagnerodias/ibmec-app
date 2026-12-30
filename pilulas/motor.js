/* Motor das pílulas: desenha em 1080 × 1920, no app (com interação) e no MP4 (automático).
   Cada pílula: {id, disc, aula, titulo, prep(), cenas:[{tit, fala, voz?, extra?, corte?, cap?, draw(g,t,d,S), sua?}]}
   A duração de cada cena sai do texto da fala; com a voz pronta, sai de pilulas/voz/tempos.js. */
(function(root){
const W=1080,H=1920;
const C={bg:'#FCFCF9',ink:'#263746',teal:'#167D7F',ocre:'#B28D43',cinza:'#7B8490',linha:'#DDE1DE',err:'#B0413A',azul:'#3E5C76',tint:'#E3F0EF',otint:'#F6EEDD',etint:'#F8E9E7'};
const DISC={eco:['Econometria I','#8A5A44'],mu:['Análise Multivariada','#3E5C76'],mp:['Métodos Preditivos','#167D7F']};
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const out=k=>1-Math.pow(1-k,3);
const lerp=(a,b,k)=>a+(b-a)*k;
const an=(t,a,b)=>io(seg(t,a,b));
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gauss(r){let u=0,v=0;while(!u)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
const br=(v,n=2)=>{const s=Math.abs(v).toFixed(n).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+$)/g,'.');return(v<0&&+v.toFixed(n)!==0?'−':'')+s.join(',')};
const TX='Inter,sans-serif',TT='"Inter Tight",Inter,sans-serif',MT='"STIX Two Text",Cambria,Georgia,serif';
const com=(g,a,f)=>{if(a<=0)return;g.save();g.globalAlpha*=clamp(a);f();g.restore()};
function txt(g,s,x,y,o={}){g.font=`${o.it?'italic ':''}${o.w||500} ${o.f||36}px ${o.fam||TX}`;g.fillStyle=o.c||C.ink;g.textAlign=o.al||'left';g.textBaseline='alphabetic';g.fillText(s,x,y)}
function larg(g,s,o={}){g.font=`${o.it?'italic ':''}${o.w||500} ${o.f||36}px ${o.fam||TX}`;return g.measureText(s).width}
function linhas(g,s,mw,o){const p=s.split(' '),L=[];let l='';p.forEach(w=>{const n=l?l+' '+w:w;if(l&&larg(g,n,o)>mw){L.push(l);l=w}else l=n});if(l)L.push(l);return L}
/* quebra equilibrada: evita uma palavra sozinha na última linha */
function equil(g,s,mw,o){let L=linhas(g,s,mw,o);if(L.length<2)return L;let a=mw*.5,b=mw;for(let i=0;i<12;i++){const m=(a+b)/2;linhas(g,s,m,o).length>L.length?a=m:b=m}return linhas(g,s,b,o)}
function bloco(g,s,x,y,mw,o={}){const L=(o.eq?equil:linhas)(g,s,mw,o),lh=o.lh||(o.f||36)*1.32;L.forEach((l,i)=>txt(g,l,x,y+i*lh,o));return L.length*lh}
/* legenda: prefere quebrar depois de pontuação */
function legenda(g,s,mw,o){if(larg(g,s,o)<=mw)return[s];const w=s.split(' ');let m=null,bm=1e9;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),A=larg(g,a,o),B=larg(g,b,o);if(A>mw||B>mw)continue;const v=Math.abs(A-B)-(/[.:?!]$/.test(a)?mw*.45:/,$/.test(a)?mw*.22:0);if(v<bm){bm=v;m=[a,b]}}return m||equil(g,s,mw,o)}
/* matemática: *x* itálico, _{…} subscrito, ^{…} sobrescrito */
function mat(g,s,x,y,o={}){
  const f=o.f||60,tk=[];let i=0,it=false,md=0;
  while(i<s.length){const c=s[i];if(c==='*'){it=!it;i++;continue}
    if((c==='_'||c==='^')&&s[i+1]==='{'){md=c==='_'?1:2;i+=2;continue}if(c==='}'&&md){md=0;i++;continue}
    /* chapéu combinado (β̂): desenhado à mão sobre a última letra */
    if(c==='\u0302'){const v=tk[tk.length-1];if(v.s.length>1){tk.push({s:v.s.slice(-1),it:v.it,md:v.md,ch:1});v.s=v.s.slice(0,-1)}else v.ch=1;i++;continue}
    const u=tk[tk.length-1];if(u&&!u.ch&&u.it===it&&u.md===md)u.s+=c;else tk.push({s:c,it,md});i++}
  const fo=k=>({f:k.md?f*.62:f,it:k.it,w:o.w||500,fam:MT,c:o.c});
  const w=tk.reduce((a,k)=>a+larg(g,k.s,fo(k)),0);let px=o.al==='center'?x-w/2:o.al==='right'?x-w:x;
  if(!o.mede)tk.forEach(k=>{const q=fo(k);txt(g,k.s,px,y+(k.md===1?f*.2:k.md===2?-f*.36:0),q);const l=larg(g,k.s,q);if(k.ch){const cx=px+l*.56,cy=y-f*.8;g.strokeStyle=o.c||C.ink;g.lineWidth=f*.055;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(cx-f*.13,cy);g.lineTo(cx,cy-f*.12);g.lineTo(cx+f*.13,cy);g.stroke()}px+=l});return w}
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function ponto(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function linha(g,x1,y1,x2,y2,c,lw=3,k=1,tr){if(k<=0)return;g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.setLineDash(tr||[]);g.beginPath();g.moveTo(x1,y1);g.lineTo(lerp(x1,x2,k),lerp(y1,y2,k));g.stroke();g.setLineDash([])}
/* traço com jeito de caneta, desenhado até a fração k */
function caneta(g,P,c,lw,k,ponta){if(k<=0)return;const n=P.length,m=Math.max(2,Math.ceil(n*k));g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.lineJoin='round';g.beginPath();P.slice(0,m).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  if(ponta&&k>.12){const a=P[m-1],b=P[Math.max(0,m-7)],t=Math.atan2(a[1]-b[1],a[0]-b[0]),s=lw*5;g.beginPath();g.moveTo(a[0]-s*Math.cos(t-.5),a[1]-s*Math.sin(t-.5));g.lineTo(a[0],a[1]);g.lineTo(a[0]-s*Math.cos(t+.46),a[1]-s*Math.sin(t+.46));g.stroke()}}
function curva(x1,y1,x2,y2,b=0,tr=1.2){const mx=(x1+x2)/2-(y2-y1)*b,my=(y1+y2)/2+(x2-x1)*b,P=[];for(let i=0;i<=40;i++){const u=i/40,v=1-u;P.push([v*v*x1+2*v*u*mx+u*u*x2+Math.sin(i*.33)*tr,v*v*y1+2*v*u*my+u*u*y2+Math.cos(i*.27+.6)*tr])}return P}
const seta=(g,x1,y1,x2,y2,o={})=>caneta(g,curva(x1,y1,x2,y2,o.b||0,o.tr??1.2),o.c||C.teal,o.lw||5,o.k??1,true);
const sub=(g,x,y,w,o={})=>caneta(g,curva(x,y,x+w,y-3,o.b??.012,1.6),o.c||C.ocre,o.lw||6,o.k??1);
function circ(g,x,y,rx,ry,c,lw,k){const P=[];for(let i=0;i<=60;i++){const a=-2.2+i/60*6.7,q=1+.03*Math.sin(a*2);P.push([x+rx*q*Math.cos(a),y+ry*q*Math.sin(a)])}caneta(g,P,c,lw,k)}
/* nó circular de contorno, nome dentro (até 2 linhas) */
function no(g,x,y,r,nome,c,k=1,o={}){if(k<=0)return;com(g,Math.min(1,k*1.6),()=>{const q=r*(.8+.2*out(k));g.fillStyle=o.bg||C.bg;g.strokeStyle=c;g.lineWidth=o.lw||6;if(o.tr)g.setLineDash([14,12]);g.beginPath();g.arc(x,y,q,0,7);g.fill();g.stroke();g.setLineDash([]);
  const L=String(nome).split('\n'),f=o.f||34;L.forEach((l,i)=>txt(g,l,x,y+f*.35+(i-(L.length-1)/2)*f*1.2,{f,w:600,c:o.ct||c,al:'center'}))})}
function selo(g,s,x,y,o={}){const f=o.f||34,p=f*.62,w=larg(g,s,{f,w:o.w||600})+2*p,h=f*1.72,x0=o.al==='center'?x-w/2:o.al==='right'?x-w:x;g.fillStyle=o.bg||C.tint;rr(g,x0,y-h/2,w,h,h/2);g.fill();if(o.bd){g.strokeStyle=o.bd;g.lineWidth=3;g.stroke()}txt(g,s,x0+p,y+f*.35,{f,w:o.w||600,c:o.c||C.teal});return w}
function eixos(g,P,o){const k=o.k??1;com(g,k,()=>{(o.yt||[]).forEach(v=>{const y=P.Y(v);linha(g,P.l,y,P.r,y,C.linha,2);txt(g,o.yf?o.yf(v):String(v),P.l-16,y+10,{f:28,c:C.cinza,al:'right'})});
  (o.xt||[]).forEach(v=>txt(g,o.xf?o.xf(v):String(v),P.X(v),P.b+42,{f:28,c:C.cinza,al:'center'}));
  if(o.xl)txt(g,o.xl,(P.l+P.r)/2,P.b+92,{f:32,w:600,al:'center'});if(o.yl)txt(g,o.yl,P.l-(o.yx??70),P.t-34,{f:32,w:600})});
  linha(g,P.l,P.b,P.r,P.b,C.ink,4,k)}
function plano(l,t,r,b,x0,x1,y0,y1){return{l,t,r,b,X:v=>l+(v-x0)/(x1-x0)*(r-l),Y:v=>b-(v-y0)/(y1-y0)*(b-t),iX:p=>x0+(p-l)/(r-l)*(x1-x0),iY:p=>y0+(b-p)/(b-t)*(y1-y0)}}
/* controle deslizante desenhado no quadro (só no app) */
function desliza(g,x,y,w,k,c=C.ocre){g.fillStyle=C.linha;rr(g,x,y-7,w,14,7);g.fill();g.fillStyle=c;rr(g,x,y-7,w*k,14,7);g.fill();g.fillStyle='#fff';g.strokeStyle=c;g.lineWidth=8;g.beginPath();g.arc(x+w*k,y,34,0,7);g.fill();g.stroke()}

/* ── linha do tempo ── */
const palavras=s=>s.trim().split(/\s+/).length;
/* Com a voz pronta (pilulas/voz/tempos.js), a cena dura o que a fala dura e a legenda entra na hora em que a frase é dita.
   Os desenhos foram compostos no tempo do texto (_d0, _l0); _tw converte o tempo da voz para o tempo do desenho. */
function prepara(p){if(p._ok)return p;p.S=p.prep?p.prep():{};const vz=(PIL.vozes||{})[p.id];let t=0,t0=0;
  p.T=p.cenas.map((c,i)=>{const d0=Math.max(c.min||0,palavras(c.voz||c.fala)/2.45+.9+(c.extra||0)),d=vz?vz.durs[i]:d0,r={i:t,d,i0:t0};c._d0=d0;t+=d;t0+=d0;return r});p.dur=t;if(vz)p.audio=(PIL.vozBase||'pilulas/voz/')+p.id+'.mp3';
  p.cenas.forEach((c,i)=>{const fr=[];
    /* frase longa: divide perto do meio, de preferência depois de vírgula; ponto de milhar não encerra frase */
    const corta=f=>{if(f.length<=64){fr.push(f);return}const w=f.split(' ');let m=1,bm=1e9;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' ').length,r=f.length-a-1,v=Math.abs(a-r)-(/,$/.test(w[i-1])?16:0)+(/^(de|do|da|dos|das|o|a|os|as|e|em|no|na|um|uma|que|com|para|por|ao|à|se|não|só|mais|muito)$/i.test(w[i-1])?14:0);if(v<bm){bm=v;m=i}}corta(w.slice(0,m).join(' '));corta(w.slice(m).join(' '))};
    c.fala.replace(/([.!?:;])\s+/g,'$1\n').split('\n').forEach(corta);
    const J=[];fr.forEach(f=>{const u=J[J.length-1];if(u&&/[.!?:]$/.test(u)&&/[.!?:]$/.test(f)&&(u+' '+f).length<=64)J[J.length-1]=u+' '+f;else J.push(f)});
    const tot=J.reduce((a,f)=>a+f.length+8,0),util=c._d0-.7-(c.extra||0);let a=.15;c._leg=J.map(f=>{const d=util*(f.length+8)/tot,r=[a,a+d,f];a+=d;return r});const fim0=a;c._leg[c._leg.length-1][1]=c._d0;c._tw=t=>t;c._wt=t=>t;
    if(vz){const L0=c._leg.map(q=>q[0]),L=vz.legs[i],d=p.T[i].d,X=[0],Y=[0],mais=(x,y)=>{if(x>X[X.length-1]+.05&&y>Y[Y.length-1]+.05){X.push(x);Y.push(y)}};
      L.forEach((x,j)=>j&&mais(x,L0[j]));mais(Math.min(vz.fim[i],d-.45),Math.min(fim0,c._d0-.45));mais(d-.4,c._d0-.4);X.push(d);Y.push(c._d0);
      const interp=(A,B)=>t=>{let k=1;while(k<A.length-1&&t>A[k])k++;return B[k-1]+(B[k]-B[k-1])*clamp((t-A[k-1])/(A[k]-A[k-1]))};c._tw=interp(X,Y);c._wt=interp(Y,X);
      c._leg=c._leg.map((q,j)=>[L[j],j+1<L.length?L[j+1]:d,q[2]])}});
  if(p.capa!=null){let k=p.T.length-1;while(k>0&&p.capa<p.T[k].i0)k--;p.capaT=p.T[k].i+p.cenas[k]._wt(Math.min(p.capa-p.T[k].i0,p.cenas[k]._d0-.3))}
  p._ok=true;return p}
function cenaEm(p,T){let i=p.T.length-1;while(i>0&&T<p.T[i].i)i--;return i}
let CAPI=null;
/* ── pele: veste o quadro com as cores e as letras do modelo do app, sem mexer nos roteiros ──
   f: cor das formas · t: cor dos textos (branco sobre forma colorida, por exemplo) · letras com a escala de cada uma */
const PAPEL={bg:['fcfcf9'],carta:['fff','ffffff'],ink:['263746'],teal:['167d7f'],ocre:['b28d43'],ocret:['7a5c22'],cinza:['7b8490'],linha:['dde1de','e4e6e2','e1e5e3','dde1e3','d8dcde','d5d9dc'],claro:['eef0ee','f1f2f0','e9ecea','e6ebf0'],medio:['b9c0c5'],err:['b0413a'],errc:['e98b82','e3bdb9'],etint:['f8e9e7','f0d9d6'],azul:['3e5c76'],azulc:['7d95a8'],tint:['e3f0ef'],tealc:['a3cbcc','9cc7c7','8fc7c6'],tealm:['4fa3a4'],otint:['f6eedd'],marrom:['8a5a44'],roxo:['6d4bb8']};
const PELES={
 capa:{f:{bg:'#FFC800',carta:'#FFFFFF',ink:'#0D0D0D',teal:'#D92B13',ocre:'#0A3FB5',ocret:'#0A3FB5',cinza:'#5E4B00',linha:'#D8A800',claro:'#FFE27A',medio:'#A88400',err:'#D92B13',errc:'#F08A78',etint:'#FFDCD5',azul:'#0D0D0D',azulc:'#7D6A1E',tint:'#FFE98F',tealc:'#F3A08F',tealm:'#E45F49',otint:'#DCE6FF',marrom:'#0D0D0D',roxo:'#6D2BB8'},t:{teal:'#C4210B',cinza:'#4D3D00',tealc:'#9CC7C7'},tit:['"Archivo Estreita"',1.22,900],tx:['Archivo',1]},
 caderno:{f:{bg:'#FAD0B8',carta:'#FFF1E8',ink:'#1B1310',teal:'#8E1230',ocre:'#0F5499',ocret:'#0F5499',cinza:'#6A4A3D',linha:'#DDAE95',claro:'#F6BFA2',medio:'#B78A74',err:'#C2261B',errc:'#E58A7E',etint:'#F9D9CF',azul:'#35602F',azulc:'#7F9C79',tint:'#F6BFA2',tealc:'#C98A9A',tealm:'#A9475F',otint:'#D9E4F0',marrom:'#1B1310',roxo:'#5B3A8E'},t:{tealc:'#9CC7C7'},tit:['"Frank Ruhl Libre"',1.08,900],tx:['"Libre Franklin"',.98]},
 video:{f:{bg:'#0D3B2E',carta:'#15503F',ink:'#FFFFFF',teal:'#FF6B4A',ocre:'#F6E27A',ocret:'#F6E27A',cinza:'#A9C2B7',linha:'#2B5E4E',claro:'#1B4C3D',medio:'#5E8778',err:'#FF8C78',errc:'#C46A5C',etint:'#4A2C27',azul:'#8FD3F0',azulc:'#5E9DB5',tint:'#17513F',tealc:'#C9614A',tealm:'#E5745A',otint:'#3D4A24',marrom:'#F6E27A',roxo:'#C9A9FF'},t:{carta:'#0B2A21',teal:'#FF8266',tealc:'#9CC7C7'},tit:['"Mona Larga"',.86,800],tx:['"Mona Sans"',.98]},
 lousa:{f:{bg:'#1F4C40',carta:'#2A5C4E',ink:'#F3F0E4',teal:'#A9DCF5',ocre:'#FFE27D',ocret:'#FFE27D',cinza:'#BFD3C8',linha:'#3E6C5E',claro:'#2A5C4E',medio:'#7FA396',err:'#FFABBB',errc:'#C98592',etint:'#4F4A4A',azul:'#C9B8FF',azulc:'#9B8FCB',tint:'#28594B',tealc:'#7FB0C4',tealm:'#8CC6DE',otint:'#4A5D3F',marrom:'#FFABBB',roxo:'#C9B8FF'},t:{carta:'#1F4C40',tealc:'#9CC7C7'},tit:['"Shantell Sans"',.94,700],tx:['"Shantell Sans"',.91]},
 grade:{f:{bg:'#FFFFFF',carta:'#FFFFFF',ink:'#0A0A0A',teal:'#E3150B',ocre:'#8A8A8A',ocret:'#0A0A0A',cinza:'#616161',linha:'#D9D9D9',claro:'#F0F0F0',medio:'#B5B5B5',err:'#E3150B',errc:'#F0908A',etint:'#FDE7E5',azul:'#0A0A0A',azulc:'#C4C4C4',tint:'#F3F3F3',tealc:'#F0A09B',tealm:'#EA5A52',otint:'#EDEDED',marrom:'#0A0A0A',roxo:'#616161'},t:{teal:'#D4120A',ocre:'#616161',tealc:'#9CC7C7'},tit:['"Host Grotesk"',1.05,800],tx:['"Host Grotesk"',1.03]}
};
let PELE=null,corM={},letM={};
const hexa=v=>{v=v.slice(1).toLowerCase();return v.length===3?v.replace(/./g,'$&$&'):v};
const papelDe={};for(const k in PAPEL)PAPEL[k].forEach(h=>papelDe[hexa('#'+h)]=k);
function cor(v,tx){
  if(!PELE||typeof v!=='string')return v;const c=(tx?'t':'f')+v;if(corM[c])return corM[c];let o=v,m;
  const acha=h=>{const p=papelDe[h];return p?(tx&&PELE.t[p])||PELE.f[p]:null};
  if(v[0]==='#'&&(v.length===4||v.length===7))o=acha(hexa(v))||v;
  else if(m=v.match(/^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/)){const h=[1,2,3].map(i=>(+m[i]).toString(16).padStart(2,'0')).join(''),a=acha(h);if(a){const x=hexa(a);o=`rgba(${parseInt(x.slice(0,2),16)},${parseInt(x.slice(2,4),16)},${parseInt(x.slice(4),16)},${m[4]??1})`}}
  return corM[c]=o}
function letra(v){
  if(!PELE)return v;if(letM[v])return letM[v];const m=String(v).match(/^(italic )?(\d+) ([\d.]+)px (.+)$/);if(!m)return v;
  const f=m[4],k=/Inter Tight/.test(f)?PELE.tit:/^"?Inter/.test(f)?PELE.tx:null;
  return letM[v]=k?`${m[1]||''}${k[2]&&+m[2]>=700?k[2]:m[2]} ${(+m[3]*k[1]).toFixed(2)}px ${k[0]},"Grego",Inter,sans-serif`:v}
function veste(g){
  if(g._veste)return g;g._veste=true;const pr=Object.getPrototypeOf(g),d=n=>Object.getOwnPropertyDescriptor(pr,n),F=d('fillStyle'),K=d('strokeStyle'),T=d('font');if(!F||!K||!T)return g;let cru='#000';
  Object.defineProperty(g,'fillStyle',{configurable:true,get(){return F.get.call(g)},set(v){cru=v;F.set.call(g,cor(v))}});
  Object.defineProperty(g,'strokeStyle',{configurable:true,get(){return K.get.call(g)},set(v){K.set.call(g,cor(v))}});
  Object.defineProperty(g,'font',{configurable:true,get(){return T.get.call(g)},set(v){T.set.call(g,letra(v))}});
  g.fillText=(s,x,y,w)=>{const a=F.get.call(g);F.set.call(g,cor(cru,1));w==null?pr.fillText.call(g,s,x,y):pr.fillText.call(g,s,x,y,w);F.set.call(g,a)};
  return g}

function quadro(g,p,T,o={}){
  veste(g);prepara(p);T=clamp(T,0,p.dur-.0001);const i=cenaEm(p,T),c=p.cenas[i],tm=p.T[i],t=T-tm.i,S=p.S;
  S.sua=!!o.sua;S.u=o.u||{};S.agora=o.agora||0;
  g.fillStyle=C.bg;g.fillRect(0,0,W,H);
  g.save();c.draw(g,c._tw(t),c._d0,S);g.restore();
  /* entrada e saída da cena */
  const e=i===0||c.liga?1:seg(t,0,.35),prox=p.cenas[i+1],s=!prox||prox.liga?1:1-seg(t,tm.d-.28,tm.d);
  const v=1-Math.min(e,s);if(v>0){g.globalAlpha=v;g.fillStyle=C.bg;g.fillRect(0,0,W,H);g.globalAlpha=1}
  /* cabeçalho */
  const mr=o.app?200:60,n=p.cenas.length,gap=8,wb=(W-60-mr-gap*(n-1))/n;
  p.T.forEach((q,j)=>{g.fillStyle=C.linha;rr(g,60+j*(wb+gap),44,wb,8,4);g.fill();const k=clamp((T-q.i)/q.d);if(k>0){g.fillStyle=C.teal;rr(g,60+j*(wb+gap),44,Math.max(8,wb*k),8,4);g.fill()}});
  const D=p.cab||DISC[p.disc];ponto(g,72,104,11,D[1]);txt(g,D[0],98,116,{f:33,w:700,fam:TT});txt(g,p.dir||'Aula '+p.aula,W-mr,116,{f:33,w:600,c:C.cinza,al:'right'});
  /* título da cena */
  if(c.tit){const al=i===0||c.mesmo?1:out(seg(t,.1,.6)),L=c.tit.split('\n').flatMap(x=>equil(g,x,W-120,{f:70,w:700,fam:TT}));com(g,al,()=>{L.forEach((l,j)=>txt(g,l,60,226+j*80,{f:70,w:700,fam:TT}))});
    caneta(g,curva(62,250+L.length*80-46,214,246+L.length*80-46,.03,1.4),C.teal,6,c.mesmo?1:seg(t,.35,.9))}
  /* legenda */
  if(o.sua){const L=legenda(g,c.sua.dica,W-130,{f:46,w:700});L.forEach((l,j)=>txt(g,l,W/2,1622+j*62-(L.length-2)*20,{f:46,w:700,c:C.teal,al:'center'}))}
  else if(!o.semleg){const q=c._leg.find(q=>t>=q[0]&&t<q[1]);if(q){const al=Math.min(seg(t,q[0],q[0]+.18),1),L=legenda(g,q[2],W-130,{f:46,w:600});com(g,al,()=>L.forEach((l,j)=>txt(g,l,W/2,1622+j*62-(L.length-2)*20,{f:46,w:600,al:'center'})))}}
  linha(g,60,1540,W-60,1540,C.linha,2);
  txt(g,'@prof.fagnerdias',60,1868,{f:30,w:500,c:C.cinza});txt(g,'Prof. Dr. Fagner Dias',W-60,1868,{f:30,w:600,c:C.ink,al:'right'});
}
/* cena final comum: três pontos + pergunta do Prof. Fagner */
function fecho(g,t,d,itens,perg,h=[1,3,5.2]){let y=470;itens.forEach((s,i)=>{const k=out(seg(t,h[i],h[i]+.6));if(k>0){com(g,k,()=>{txt(g,String(i+1),60,y+14,{f:84,w:700,fam:TT,c:C.teal});bloco(g,s,142,y-12,W-210,{f:46,w:600,lh:60})})}y+=190});
  const b=out(seg(t,h[2]+2,h[2]+2.8));if(b>0)com(g,b,()=>{const nl=linhas(g,perg,W-480,{f:44,w:600}).length,hb=Math.max(250,128+nl*58),y0=1080+30*(1-b)+(330-hb)/2;g.fillStyle=C.tint;rr(g,330,y0,W-390,hb,40);g.fill();g.beginPath();g.moveTo(336,y0+hb*.5);g.lineTo(290,y0+hb*.5+40);g.lineTo(336,y0+hb*.5+56);g.fill();
    txt(g,'Prof. Fagner pergunta',376,y0+66,{f:32,w:700,c:C.teal});bloco(g,perg,376,y0+126,W-480,{f:44,w:600,lh:58});if(CAPI){const r=Math.min(290/CAPI.width,330/CAPI.height),w=CAPI.width*r,h=CAPI.height*r;g.drawImage(CAPI,38+(290-w)/2,1096+30*(1-b)+330-h,w,h)}})}
root.PIL={veste,corDe:cor,pele(m){PELE=PELES[m]||null;corM={};letM={};return PELE},W,H,C,clamp,seg,io,out,lerp,an,rng,gauss,br,com,txt,larg,bloco,mat,rr,ponto,linha,caneta,curva,seta,sub,circ,no,selo,eixos,plano,desliza,fecho,prepara,cenaEm,quadro,lista:{},add(p){this.lista[p.id]=p},setCapi(i){CAPI=i},
  fontes(){return Promise.all([...(PELE?[`${PELE.tit[2]||700} 60px ${PELE.tit[0]}`,`500 40px ${PELE.tx[0]}`,`700 40px ${PELE.tx[0]}`,'500 40px "Grego"']:[]),'500 40px Inter','600 40px Inter','700 40px Inter','700 60px "Inter Tight"','500 60px "STIX Two Text"','italic 500 60px "STIX Two Text"','500 30px "IBM Plex Mono"'].map(f=>document.fonts.load(f,'aβŷΣχ').catch(()=>{})))}};
})(window);
