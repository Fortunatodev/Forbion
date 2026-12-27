/* Pelo dos títulos («felpudo»): desenha fios em canvas por cima do texto real.
   O núcleo (paletas o, funções r i s n l c) e a leitura de linhas (lerLinhas) vêm prontos de outra página da Forbion
   e não devem ser editados à mão; a ligação no fim (montar) é o que este site escreve.
   Uso: <div data-felpudo-monta="h1|400 56px Anton|perto"> … <h1 data-felpudo="gelo">…</h1> … </div>
   (o pai precisa de position:relative; a paleta vem do data-felpudo mais próximo de cada texto). */
(() => {
"use strict";
/* ---- NÚCLEO verbatim ---- */
let o={gelo:{miolo:["#ffffff","#e8efff","#b9cff8"],halo:"#2a6bff",brilho:"#cfe0ff",fios:["#ffffff","#b4ceff"]},azul:{miolo:["#a9cbff","#4a93ff","#1a6dff"],halo:"#0066ff",brilho:"#4a93ff",fios:["#dbe9ff","#4a93ff"]},pro:{miolo:["#ffffff","#cfe0ff","#5c9bff"],halo:"#0066ff",brilho:"#8fb9ff",fios:["#ffffff","#9fc4ff"]}};function r(e,a){return{...e,texto:e.texto.replace(/\s+$/,""),w:a-e.x}}function i(e){let a=parseInt(e.slice(1),16);return[a>>16&255,a>>8&255,255&a]}function s(e,a,t,o){let r=Math.max(1,Math.round(o)),i=new Float32Array(e.length),s=(e,o,i)=>{let s=i?a:t,n=i?t:a,l=i?1:a,c=i?a:1,d=2*r+1;for(let a=0;a<n;a++){let t=a*c,i=0;for(let a=-r;a<=r;a++)i+=a<0||a>=s?0:e[t+a*l];for(let a=0;a<s;a++){o[t+a*l]=i/d;let n=a-r,c=a+r+1;n>=0&&(i-=e[t+n*l]),c<s&&(i+=e[t+c*l])}}};for(let a=0;a<3;a++)s(e,i,!0),s(i,e,!1)}function n(e,a,t,o){let r=Math.ceil(a/o),i=Math.ceil(t/o),s=new Float32Array(r*i);for(let i=0;i<t;i++){let t=(i/o|0)*r;for(let r=0;r<a;r++){let n=e[(i*a+r)*4+3];n&&(s[t+(r/o|0)]+=n)}}let n=255*o*o;for(let e=0;e<s.length;e++)s[e]/=n;return{m:s,sw:r,sh:i}}function l(e,a,t,o,r,s,n,l,c){let d=document.createElement("canvas");d.width=t,d.height=o;let u=d.getContext("2d"),h=u.createImageData(t,o),[m,f,p]=i(n);for(let e=0;e<a.length;e++){let t=Math.min(1,a[e]*l);if(!(t=t<=.025?0:(t-.025)/.975))continue;let o=4*e;h.data[o]=m,h.data[o+1]=f,h.data[o+2]=p,h.data[o+3]=Math.round(t*t*(3-2*t)*255*c)}u.putImageData(h,0,0),e.save(),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(d,0,0,r,s),e.restore()}async function c(e,a,t,o,r="tudo"){let d,u=Math.max(1,Math.round(t.w*o)),h=Math.max(1,Math.round(t.h*o));if(!a.length)return;let m=document.createElement("canvas");m.width=u,m.height=h;let f=m.getContext("2d"),p=()=>new Promise(e=>setTimeout(e,0)),x=Math.max(...a.map(e=>e.tam)),g=document.createElement("canvas");g.width=u,g.height=h;let v=g.getContext("2d",{willReadFrequently:!0}),b=new Map;a.forEach(e=>b.set(e.paleta,[...b.get(e.paleta)??[],e]));let w=[];b.forEach((e,a)=>{let r=[];for(let a of(v.clearRect(0,0,u,h),v.fillStyle="#fff",e)){v.font=a.fonte;let e=v.measureText(a.texto),i=e.fontBoundingBoxAscent||.9*a.tam,s=e.width>0&&a.w>0?a.w/e.width:1;v.save(),v.scale(o,o),v.translate(a.x-t.x,a.topo-t.y+i),v.scale(s,1),v.fillText(a.texto,0,0),v.restore();let n=e.actualBoundingBoxAscent||.72*a.tam,l=(a.topo-t.y+i)*o;r.push({y0:l-n*o,y1:l+(e.actualBoundingBoxDescent||0)*o})}let i=.15*x*o,s=Math.max(0,Math.floor(Math.min(...r.map(e=>e.y0))-i)),n=Math.min(h,Math.ceil(Math.max(...r.map(e=>e.y1))+i));w.push({paleta:a,trechos:e,A:v.getImageData(0,0,u,h).data,faixas:r,ya:s,yb:n})});let j=(d=("tudo"===r?11:977)%0x7fffffff||1,()=>(d=16807*d%0x7fffffff)/0x7fffffff),y=(e,a,t)=>a<0||t<0||a>=u||t>=h?0:e[(t*u+a)*4+3];if("tudo"===r)for(let e of w){let a=Math.max(1,Math.round(2*o)),t=n(e.A,u,h,a);s(t.m,t.sw,t.sh,.3*x/2/1.7),l(f,t.m,t.sw,t.sh,u,h,e.paleta.halo,1.9,.62);let r=Math.max(1,Math.round(o)),i=n(e.A,u,h,r);s(i.m,i.sw,i.sh,.07*x/1.7),l(f,i.m,i.sw,i.sh,u,h,e.paleta.brilho,1.5,.55),await p()}let M=new Map,q=(e,a,t,o,r,i,s)=>{let n=`${e}|${a}|${t}`,l=M.get(n);l||M.set(n,l=new Path2D),l.moveTo(o,r),l.lineTo(i,s)},T=Math.max(1,Math.round(o)),N=("tudo"===r?1.6:.5)/o;for(let e of w){let a=e.A;for(let t=Math.max(T,e.ya);t<Math.min(h-T,e.yb);t++)for(let r=T;r<u-T;r++){if(a[(t*u+r)*4+3]<110)continue;let i=y(a,r+T,t)-y(a,r-T,t),s=y(a,r,t+T)-y(a,r,t-T);if(70>Math.hypot(i,s)||j()>N)continue;let n=Math.atan2(-s,-i)+(j()-.5)*1.6,l=(.02*x+j()*j()*x*.06)*o,c=.62>j()?e.paleta.fios[0]:e.paleta.fios[1],d=.3>j()?.75:.6>j()?.45:.25,h=(.55>j()?.4:.7)*o,m=.35*l;q(c,d,h,r-Math.cos(n)*m,t-Math.sin(n)*m,r+Math.cos(n)*l,t+Math.sin(n)*l)}await p()}let E=()=>{f.save(),f.lineCap="round",M.forEach((e,a)=>{let[t,o,r]=a.split("|");f.strokeStyle=t,f.globalAlpha=Number(o),f.lineWidth=Number(r),f.stroke(e)}),f.restore(),M.clear()};if(E(),"tudo"===r){let e=f.createImageData(u,h),a=e.data;for(let e of w){let t=Math.max(1,Math.round(o)),r=n(e.A,u,h,t);s(r.m,r.sw,r.sh,Math.max(1,.045*x/1.7));let[l,c,d]=e.paleta.miolo.map(i),m=e.A;for(let o=e.ya;o<e.yb;o++){let i=e.faixas[0];for(let a of e.faixas)Math.abs(o-(a.y0+a.y1)/2)<Math.abs(o-(i.y0+i.y1)/2)&&(i=a);let s=Math.min(1,Math.max(0,(o-i.y0)/Math.max(1,i.y1-i.y0))),[n,h,f]=s<.5?[l,c,s/.5]:[c,d,(s-.5)/.5],p=n[0]+(h[0]-n[0])*f,x=n[1]+(h[1]-n[1])*f,g=n[2]+(h[2]-n[2])*f,v=(o/t|0)*r.sw;for(let e=0;e<u;e++){let i=(o*u+e)*4,s=m[i+3];if(!s)continue;let n=Math.min(1,1.25*r.m[v+(e/t|0)]),l=.93+.22*(1-n*n),c=(j()-.5)*26;a[i]=p*l+c,a[i+1]=x*l+c,a[i+2]=g*l+c,a[i+3]=s}}await p()}let t=document.createElement("canvas");t.width=u,t.height=h,t.getContext("2d").putImageData(e,0,0),f.drawImage(t,0,0)}let A=u*h/(o*o)*("tudo"===r?.035:.014);for(let e of w){let a=e.A,t=e.yb-e.ya;for(let r=0;r<A*t/h;r++){let r=j()*u|0,i=e.ya+j()*t|0;if(a[(i*u+r)*4+3]<200)continue;let s=j()*Math.PI*2,n=(.02*x+j()*x*.04)*o;q(.5>j()?e.paleta.fios[0]:e.paleta.fios[1],.5>j()?.22:.12,(.5>j()?.35:.6)*o,r,i,r+Math.cos(s)*n,i+Math.sin(s)*n)}}if(E(),"cintila"===r){for(let e of(f.save(),f.fillStyle="#ffffff",w)){let a=e.A,t=e.yb-e.ya;for(let r=0;r<.5*A*t/h;r++){let r=j()*u|0,i=e.ya+j()*t|0,s=y(a,r,i);s<40||s>230||(f.globalAlpha=.5+.5*j(),f.beginPath(),f.arc(r,i,(.5+.7*j())*o,0,2*Math.PI),f.fill())}}f.restore()}e.width=u,e.height=h,e.getContext("2d").drawImage(m,0,0)}
/* ---- fim do núcleo ---- */
const lerLinhas = function(e){let a=[],t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),i=document.createRange();for(let e=t.nextNode();e;e=t.nextNode()){let t=e.parentElement;if(!t||!e.data.trim())continue;let s=getComputedStyle(t),n=parseFloat(s.fontSize),l=`${s.fontStyle} ${s.fontWeight} ${n}px ${s.fontFamily}`,c=o[t.closest("[data-felpudo]")?.dataset.felpudo??""]??o.gelo,d=null,u=0;for(let t=0;t<e.data.length;t++){i.setStart(e,t),i.setEnd(e,t+1);let o=i.getBoundingClientRect();if(!o.width&&!o.height)continue;let s=!e.data[t].trim();if(!d||Math.abs(o.top-d.topo)>.4*n){if(s)continue;d&&a.push(r(d,u)),d={texto:"",x:o.left,topo:o.top,w:0,fonte:l,tam:n,paleta:c}}d.texto+=e.data[t],s||(u=o.right)}d&&a.push(r(d,u))}return a.filter(e=>e.texto.trim())};

function montar(t, alvo, fonte, perto) {
  const n = t.querySelector(alvo);
  if (!n) return;
  const vivoOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const a = document.createElement("canvas"); a.className = "felpudo"; a.setAttribute("aria-hidden", "true");
  let m = null;
  if (vivoOk) { m = document.createElement("canvas"); m.className = "felpudo felpudo-vivo"; m.setAttribute("aria-hidden", "true"); }
  n.after(a); if (m) a.after(m);
  let vivo = true, d = "", u = 0;
  // O desenho depende da largura do pai E do tamanho da letra: no computador a coluna fica travada e a letra
  // acompanha a janela, então olhar só a largura deixava o pelo velho por cima do texto ao dar zoom.
  const chave = () => t.clientWidth + "|" + getComputedStyle(n).fontSize;
  const f = async () => {
    if (!vivo) return;
    const e = chave();
    if (e === d) return;
    try {
      const i = lerLinhas(n);
      if (!i.length) return;
      // título em caixa alta pelo CSS: o desenho usa as mesmas letras que a tela mostra
      if (getComputedStyle(n).textTransform === "uppercase") i.forEach((l) => { l.texto = l.texto.toUpperCase(); });
      const s = Math.max(...i.map((e) => e.tam)), uu = .5 * s, h = t.getBoundingClientRect(), fw = document.documentElement.clientWidth;
      let p = Math.min(...i.map((e) => e.x)) - uu, x = Math.max(...i.map((e) => e.x + e.w)) + uu;
      const g = Math.min(...i.map((e) => e.topo)) - uu, v = Math.max(...i.map((e) => e.topo + 1.2 * e.tam)) + uu;
      p = Math.max(p, 0, "visible" === getComputedStyle(t).overflow ? -1 / 0 : h.left);
      x = Math.min(x, fw, "visible" === getComputedStyle(t).overflow ? 1 / 0 : h.right);
      const b = { x: p, y: g, w: x - p, h: v - g }, w = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
      for (const el of [a, m]) if (el) { el.style.left = `${b.x - h.left}px`; el.style.top = `${b.y - h.top}px`; el.style.width = `${b.w}px`; el.style.height = `${b.h}px`; }
      d = e;
      await c(a, i, b, w, "tudo");
      if (!vivo) return;
      n.classList.add("felpudo-ligado"); a.classList.add("aceso");
      if (m) setTimeout(() => { vivo && c(m, i, b, w, "cintila").then(() => m.classList.add("aceso")); }, 120);
    } catch (err) {
      console.warn("[felpudo]", err); d = ""; n.classList.remove("felpudo-ligado"); a.classList.remove("aceso");
    }
  };
  const pp = () => {
    let chegou = false, esperou = false;
    const carga = document.fonts?.load ? document.fonts.load(fonte).catch(() => []) : Promise.resolve([]);
    // fonte que chega depois da espera: redesenha uma vez com a letra certa
    carga.then(() => { chegou = true; if (esperou && vivo) { d = ""; requestAnimationFrame(() => void f()); } });
    Promise.race([carga, new Promise((r) => setTimeout(r, 2500))])
      .then(() => { esperou = !chegou; requestAnimationFrame(() => void f()); });
  };
  if (perto && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); pp(); } }, { rootMargin: "150% 0px 150% 0px" });
    io.observe(n);
  } else pp();
  addEventListener("resize", () => { clearTimeout(u); u = window.setTimeout(() => { d !== "" && chave() !== d && f(); }, 150); });
}

const iniciar = () => document.querySelectorAll("[data-felpudo-monta]").forEach((t) => {
  const [alvo, fonte, perto] = t.dataset.felpudoMonta.split("|");
  montar(t, alvo, fonte, perto === "perto");
});
document.readyState === "loading" ? addEventListener("DOMContentLoaded", iniciar) : iniciar();
})();
