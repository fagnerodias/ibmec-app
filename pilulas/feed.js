/* Tocador das pílulas em formato de reels: tela cheia, desliza para a próxima, para na “sua vez” */
(function(){
const CSS=`
.reels{position:fixed;inset:var(--tb,0px) 0 0;z-index:50;background:var(--p-fora,#1b2832);color:var(--p-ink,#263746)}
.reels .fila{height:100%;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior:contain;scrollbar-width:none}
.reels .fila::-webkit-scrollbar{display:none}
.reel{height:100%;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
.reel .quadro{position:relative;background:var(--p-bg,#FCFCF9);display:flex;flex-direction:column;overflow:hidden}
.reel canvas{display:block;width:100%;touch-action:pan-y;cursor:pointer}
.reel.sua canvas{touch-action:none;cursor:grab}
.reel .pe{height:60px;display:flex;align-items:center;gap:12px;padding:0 14px;background:var(--p-bg,#FCFCF9)}
.reel .pe button{height:46px;min-width:46px;border:0;border-radius:var(--p-rb,23px);background:var(--p-ink,#263746);color:var(--p-bg,#fff);display:flex;align-items:center;justify-content:center;font:600 16px var(--fu,Inter,sans-serif);padding:0;flex:none;cursor:pointer}
.reel .pe .som{background:none;color:var(--p-ink,#263746)}.reel .pe .som.mudo{color:#B23A34}
.reel .pe .vel{background:none;color:var(--p-ink,#263746);border:1.5px solid var(--p-linha,#C9CFCB);padding:0 9px;font-size:14px;min-width:52px}
.reel.sua .pe .vel{display:none}
.reel .pe .seg{display:none;background:var(--p-ac,#167D7F);color:var(--p-sobre,#fff);padding:0 22px;flex:1}
.reel.sua .pe .seg{display:flex}.reel.sua .pe .trilho,.reel.sua .pe .tp,.reel.sua .pe .tocar,.reel.sua .pe .som{display:none}
.reel .trilho{flex:1;height:44px;display:flex;align-items:center;cursor:pointer}.reel .trilho i{display:block;height:6px;border-radius:3px;width:100%;background:linear-gradient(var(--p-ac,#167D7F) 0 0) 0/var(--p,0%) 100% no-repeat var(--p-linha,#DDE1DE)}
.reel .tp{font:500 13px var(--fu,Inter,sans-serif);color:var(--p-mute,#5d6771);font-variant-numeric:tabular-nums;white-space:nowrap}
.reel .meio{position:absolute;left:50%;top:44%;width:96px;height:96px;margin:-48px;border-radius:var(--p-rm,50%);background:var(--p-meio,rgb(38 55 70/.86));color:var(--p-meiot,#fff);display:none;align-items:center;justify-content:center;pointer-events:none}
.reel.parado .meio{display:flex}.reel.sua .meio{display:none}
.reels .x{position:absolute;right:max(10px,calc(50% - 50vw + 10px));top:calc(env(safe-area-inset-top) + 10px);width:46px;height:46px;border-radius:50%;border:0;background:var(--p-meio,rgb(38 55 70/.9));color:var(--p-meiot,#fff);font:500 24px/1 var(--fu,Inter);z-index:2;cursor:pointer}
@media (min-width:700px){.reels .x{right:18px}}
.pgrade{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.pcapa{position:relative;padding:0;border:var(--p-borda,1px solid var(--line));border-radius:calc(var(--rk,1)*16px);overflow:hidden;background:var(--p-bg,#FCFCF9);display:block;width:100%;text-align:left;aspect-ratio:9/16}
.pcapa canvas{width:100%;height:100%;display:block}
.pcapa span{position:absolute;left:8px;bottom:8px;background:var(--p-meio,rgb(38 55 70/.9));color:var(--p-meiot,#fff);border-radius:calc(var(--rk,1)*16px);padding:5px 11px 5px 8px;font:600 13px var(--fu,Inter);display:flex;align-items:center;gap:4px}
.pcard{display:grid;grid-template-columns:112px 1fr;gap:14px;align-items:center}
.pcard .pcapa span{display:none}`;
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
const PLAY='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',PAUSA='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
const ALTO='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.200 4.200 0 0 1 0 6M18 6.5a7.800 7.800 0 0 1 0 11"/></svg>',MUDO='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="m16 9.5 5 5m0-5-5 5"/></svg>';
/* um único elemento de áudio para todas as pílulas: liberado no primeiro toque, continua liberado ao deslizar */
const AU=new Audio();AU.preload='auto';let dono=null;const BL={},bolha=s=>BL[s]||(BL[s]=fetch(s).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)));
/* velocidade da voz: a mesma dos Ajustes do app */
const VS=[1,1.25,1.5,1.75,.75],vtx=()=>String(PIL.vel||1).replace('.',',')+'×';PIL.vel=PIL.vel||1;
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
let base=null;
/* fontes e mascote carregam uma vez só */
PIL.pronto=()=>base||(base=Promise.all([PIL.fontes(),(async()=>{const i=new Image();i.src=PIL.capiSrc||'img/fagner-apresentando.webp';await i.decode();PIL.setCapi(i)})().catch(()=>{})]));
PIL.tempo=id=>{const s=Math.round(PIL.prepara(PIL.lista[id]).dur);return Math.floor(s/60)+' min '+String(s%60).padStart(2,'0')+' s'};
PIL.capas=raiz=>{const d=()=>raiz.querySelectorAll('canvas[data-capa]').forEach(c=>{c.width=360;c.height=640;const g=c.getContext('2d');g.scale(1/3,1/3);PIL.quadro(g,PIL.lista[c.dataset.capa],PIL.prepara(PIL.lista[c.dataset.capa]).capaT,{semleg:true})});d();PIL.pronto().then(d)};
PIL.redesenha=()=>{base=null;PIL.pronto().then(()=>vivos.forEach(f=>f()));vivos.forEach(f=>f())};let vivos=[];
PIL.abrir=(ids,ini)=>{
  const foco=document.activeElement,rz=document.createElement('div');rz.className='reels';rz.setAttribute('role','dialog');rz.setAttribute('aria-label','Pílulas das aulas');
  rz.innerHTML=`<div class="fila">${ids.map(id=>`<section class="reel parado" data-p="${id}"><div class="quadro"><canvas role="img"></canvas><div class="meio">${PLAY}</div><div class="pe"><button class="tocar" aria-label="Tocar">${PLAY}</button><div class="trilho"><i></i></div><span class="tp"></span><button class="vel" aria-label="Velocidade da voz">${vtx()}</button>${PIL.prepara(PIL.lista[id]).audio?`<button class="som" aria-label="Desligar o som">${ALTO}</button>`:""}<button class="seg">Continuar</button></div></div></section>`).join('')}</div><button class="x" aria-label="Fechar">×</button>`;
  document.body.appendChild(rz);const ov=document.body.style.overflow;document.body.style.overflow='hidden';
  const fila=rz.querySelector('.fila'),R=[...rz.querySelectorAll('.reel')].map(monta);let atual=null;vivos=R.map(r=>()=>r.des());
  function monta(el){
    const p=PIL.prepara(PIL.lista[el.dataset.p]),cv=el.querySelector('canvas'),g=cv.getContext('2d'),qd=el.querySelector('.quadro'),bt=el.querySelector('.tocar'),tp=el.querySelector('.tp'),tr=el.querySelector('.trilho i');
    cv.setAttribute('aria-label',p.titulo+'. '+p.cenas.map(c=>c.fala).join(' '));
    let T=0,rod=false,ult=0,raf=0,sua=-1,u=null,feitas=new Set(),esc=1,semAu=!p.audio;const bs=el.querySelector('.som');
    const meu=()=>dono===o&&!semAu,somEst=()=>{if(!bs)return;bs.innerHTML=AU.muted||semAu?MUDO:ALTO;bs.classList.toggle('mudo',AU.muted||semAu);bs.setAttribute('aria-label',AU.muted||semAu?'Ligar o som':'Desligar o som')};
    /* se o servidor não aceita saltos no arquivo, troca pela cópia baixada, que aceita */
    let troca=false;const vai=()=>{if(troca)return;const S=AU.seekable,t=T;if(S.length&&S.end(S.length-1)>=Math.min(t,p.dur-.3)&&S.end(S.length-1)>1){AU.currentTime=t;return}
      troca=true;bolha(p.audio).then(u=>{if(dono!==o){troca=false;return}AU.addEventListener('loadedmetadata',()=>{troca=false;if(dono===o){AU.currentTime=T;if(rod)AU.play().catch(()=>{})}},{once:true});AU.src=u;AU.load()}).catch(()=>{troca=false;semAu=true;somEst()})};
    const soa=()=>{if(semAu)return;if(dono!==o){dono=o;AU.pause();AU.src=p.audio;AU.load();if(T>.3)AU.addEventListener('loadedmetadata',()=>{if(dono===o&&!troca)vai()},{once:true})}else if(Math.abs(AU.currentTime-T)>.3)vai();
      AU.defaultPlaybackRate=AU.playbackRate=PIL.vel;
      AU.play().catch(e=>{if(dono!==o||!rod||e.name==='AbortError')return;if(e.name==='NotAllowedError'&&!AU.muted){AU.muted=true;somEst();AU.play().catch(()=>{semAu=true;somEst()})}else{semAu=true;somEst()}})};
    const cala=()=>{if(dono===o)AU.pause()};
    const tam=()=>{const h=el.clientHeight-60,w=Math.min(el.clientWidth,h*9/16);if(w<=0)return;qd.style.width=w+'px';cv.style.height=w*16/9+'px';const d=Math.min(1080,Math.round(w*Math.min(2.5,devicePixelRatio||1)));if(cv.width!==d){cv.width=d;cv.height=Math.round(d*16/9)}esc=cv.width/1080;des()};
    const des=()=>{g.setTransform(esc,0,0,esc,0,0);PIL.quadro(g,p,T,sua>=0?{app:1,sua:1,u,agora:performance.now()/1000}:{app:1});tr.style.setProperty('--p',100*T/p.dur+'%');tp.textContent=fmt(T)+' / '+fmt(p.dur)};
    const est=()=>{el.classList.toggle('parado',!rod&&sua<0);el.classList.toggle('sua',sua>=0);bt.innerHTML=rod?PAUSA:PLAY;bt.setAttribute('aria-label',rod?'Pausar':'Tocar')};
    const passo=ts=>{raf=0;if(sua>=0){des();raf=requestAnimationFrame(passo);return}if(!rod)return;
      const ant=T,dt=Math.min(.1,(ts-ult)/1000)*(semAu||meu()?PIL.vel:1);ult=ts;
      /* a voz manda no relógio; se ela ainda está carregando, a cena espera */
      if(meu()&&!AU.ended){if(!AU.paused&&!troca&&AU.readyState>2&&!AU.seeking){const df=AU.currentTime-(T+dt);if(df<-1)vai();else T=Math.max(ant,Math.abs(df)>.25?AU.currentTime:T+dt+df*.12)}}else T+=dt;
      for(let i=0;i<p.cenas.length;i++){const c=p.cenas[i],m=p.T[i].i+p.T[i].d-.4;if(c.sua&&!feitas.has(i)&&ant<=m&&T>=m){T=m;sua=i;u=c.sua.ini(p.S);rod=false;cala();est();des();raf=requestAnimationFrame(passo);return}}
      if(T>=p.dur){T=p.dur;rod=false;cala();est();des();return}des();raf=requestAnimationFrame(passo)};
    const o={el,tocar(){if(rod||sua>=0)return;if(T>=p.dur-.01){T=0;feitas.clear();delete p.S.palpite}rod=true;ult=performance.now();PIL.aoTocar&&PIL.aoTocar(el.dataset.p);soa();est();somEst();raf||(raf=requestAnimationFrame(passo))},
      pausar(){rod=false;cala();cancelAnimationFrame(raf);raf=0;est();if(sua>=0&&o.vis)raf=requestAnimationFrame(passo)},
      seguir(){if(sua<0)return;const c=p.cenas[sua];c.sua.fim&&c.sua.fim(u,p.S);feitas.add(sua);sua=-1;cancelAnimationFrame(raf);raf=0;T+=.001;est();o.tocar()},
      alterna(){sua>=0?0:rod?o.pausar():o.tocar()},ir(k){if(sua>=0){feitas.add(sua);sua=-1}T=PIL.clamp(k)*p.dur;if(meu()&&AU.readyState>0)vai();ult=performance.now();est();des()},fim(){o.pausar();cancelAnimationFrame(raf);ro.disconnect()},des,som:somEst,vis:false};
    const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*1080,(e.clientY-r.top)/r.height*1920]};
    let arr=false;cv.addEventListener('pointerdown',e=>{if(sua<0)return;arr=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}p.cenas[sua].sua.mover(...xy(e),u,p.S,'ini')});
    cv.addEventListener('pointermove',e=>{if(sua>=0&&arr)p.cenas[sua].sua.mover(...xy(e),u,p.S,'move')});['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{setTimeout(()=>arr=false,0)}));
    cv.addEventListener('click',()=>{if(sua<0)o.alterna()});bt.onclick=()=>o.alterna();el.querySelector('.seg').onclick=()=>o.seguir();somEst();if(bs)bs.onclick=()=>{if(semAu){semAu=!p.audio;AU.muted=false;dono=null;if(rod)soa()}else AU.muted=!AU.muted;R.forEach(r=>r.som())};
    const tl=el.querySelector('.trilho');tl.onclick=e=>{const r=tl.getBoundingClientRect();o.ir((e.clientX-r.left)/r.width)};
    const ro=new ResizeObserver(tam);ro.observe(el);tam();est();const vb=el.querySelector('.vel');vb.onclick=()=>{PIL.vel=VS[(VS.indexOf(PIL.vel)+1)%VS.length];AU.defaultPlaybackRate=AU.playbackRate=PIL.vel;rz.querySelectorAll('.vel').forEach(b=>b.textContent=vtx());PIL.aoMudarVel&&PIL.aoMudarVel(PIL.vel)};PIL.pronto().then(des);return o}
  const calma=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io=new IntersectionObserver(es=>es.forEach(e=>{const o=R.find(r=>r.el===e.target);if(e.intersectionRatio>.7){if(atual===o)return;atual=o;o.vis=true;R.forEach(r=>{if(r!==o){r.vis=false;r.pausar()}});if(!calma)PIL.pronto().then(()=>atual===o&&o.tocar())}}),{root:fila,threshold:[.71]});R.forEach(r=>io.observe(r.el));
  const i0=Math.max(0,ids.indexOf(ini));fila.scrollTop=R[i0].el.offsetTop;
  const fecha=()=>{io.disconnect();R.forEach(r=>r.fim());AU.pause();dono=null;vivos=[];document.removeEventListener('keydown',tec);document.body.style.overflow=ov;rz.remove();foco&&foco.isConnected&&foco.focus({preventScroll:true})};
  const tec=e=>{if(e.key==='Escape')fecha();else if((e.key===' '||e.key==='k')&&e.target.tagName!=='BUTTON'){e.preventDefault();atual&&atual.alterna()}else if(e.key==='ArrowRight')atual&&atual.seguir();else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const j=R.indexOf(atual)+(e.key==='ArrowDown'?1:-1);R[j]&&R[j].el.scrollIntoView({behavior:'smooth'})}};
  document.addEventListener('keydown',tec);const x=rz.querySelector('.x');x.onclick=fecha;x.focus({preventScroll:true});return{fecha,R}};
})();
