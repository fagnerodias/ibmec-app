/* Peças comuns às pílulas do bloco 3 em diante */
(function(P){
const{W,C,com,txt,larg,rr,linha,caneta,curva,clamp,lerp}=P;
P.mono='"IBM Plex Mono",ui-monospace,Menlo,monospace';P.oc='#7A5C22';P.tt='"Inter Tight"';
P.nota=(g,s,k=1)=>com(g,k,()=>{const l=larg(g,s,{f:28,w:500});txt(g,s,W/2,1490,{f:l>970?Math.max(23,28*970/l):28,c:C.cinza,al:'center'})});
P.cartao=(g,x,y,w,h,s,o={})=>{g.fillStyle=o.bg||'#fff';g.strokeStyle=o.bd||C.linha;g.lineWidth=o.lw||4;rr(g,x,y,w,h,o.r??26);g.fill();if(o.bd!=='nada')g.stroke();const L=String(s).split('\n'),f=o.f||42;L.forEach((l,i)=>txt(g,l,o.al==='left'?x+34:x+w/2,y+h/2+f*.35+(i-(L.length-1)/2)*f*1.26,{f,w:o.w||600,c:o.c||C.ink,al:o.al||'center'}))};
P.barra=(g,x,y,w,h,c,r=14)=>{g.fillStyle=c;rr(g,x,y,Math.max(w,1),h,Math.min(r,Math.abs(w)/2,h/2));g.fill()};
P.coluna=(g,x,y0,w,h,c,r=18)=>{if(h<=0)return;g.fillStyle=c;const q=Math.min(r,h);rr(g,x,y0-h,w,h,[q,q,0,0]);g.fill()};
/* curva em sino: X leva valor a pixel */
P.sino=(g,X,m,s,y0,alt,c,o={})=>{const a=o.a??m-3.6*s,b=o.b??m+3.6*s,n=90;g.beginPath();for(let i=0;i<=n;i++){const v=a+(b-a)*i/n;g[i?'lineTo':'moveTo'](X(v),y0-alt*Math.exp(-.5*((v-m)/s)**2))}g.strokeStyle=c;g.lineWidth=o.lw||6;g.lineJoin='round';g.setLineDash(o.tr||[]);g.stroke();g.setLineDash([]);if(o.fill!==0){g.lineTo(X(b),y0);g.lineTo(X(a),y0);const q=g.globalAlpha;g.globalAlpha=q*(o.fill??.14);g.fillStyle=c;g.fill();g.globalAlpha=q}};
/* saída do R: linhas digitadas até a fração k; marcas {l:linha, a, b:colunas, c:cor, k, circ} */
P.saida=(g,x,y,w,L,o={})=>{const f=o.f||27,lh=o.lh||f*1.62,h=L.length*lh+56,cw=larg(g,'0',{f,w:500,fam:P.mono});g.fillStyle='#1E1E1E';rr(g,x,y,w,h,20);g.fill();const tot=L.reduce((a,l)=>a+l.length+4,0);let r=(o.k??1)*tot;
  L.forEach((l,i)=>{const n=clamp(r,0,l.length);r-=l.length+4;if(n>0)txt(g,l.slice(0,Math.ceil(n)),x+28,y+28+f+i*lh,{f,w:500,fam:P.mono,c:l[0]==='>'?'#8FC7C6':'#D4D4D4'})});
  (o.m||[]).forEach(m=>{if((m.k??1)<=0)return;const X0=x+28+m.a*cw,X1=x+28+m.b*cw,Y=y+28+f+m.l*lh;if(m.circ)P.circ(g,(X0+X1)/2,Y-f*.35,(X1-X0)/2+16,f*.86,m.c||'#E0B65C',4,m.k??1);else caneta(g,curva(X0,Y+10,X1,Y+8,.01),m.c||'#E0B65C',4.5,m.k??1)});
  return{h,p:(l,c)=>[x+28+c*cw,y+28+f+l*lh]}};
})(PIL);
