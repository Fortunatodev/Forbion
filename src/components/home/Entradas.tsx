/**
 * Entradas ao rolar (ADR-011): todo bloco com `.rv` sobe e aparece quando chega na tela.
 * O HTML do servidor nunca esconde nada. O CSS só esconde o que ainda não entrou quando `html.js-ok` existe,
 * e este script só põe a classe se houver IntersectionObserver e o aparelho não pedir «reduzir movimento».
 * Só mexe em classes, nunca na árvore: a hidratação do React não se incomoda.
 * Padrão trazido de lp-arrasta-vsl/src/components/Entradas.tsx.
 */
const SCRIPT = `(function(){try{
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var d=document.documentElement,els=[].slice.call(document.querySelectorAll('.rv')),H=innerHeight;
els.forEach(function(e){if(e.getBoundingClientRect().top<H*.92)e.classList.add('visto')});
d.classList.add('js-ok');
var io=new IntersectionObserver(function(x){x.forEach(function(i){if(i.isIntersecting){i.target.classList.add('visto');io.unobserve(i.target)}})},{rootMargin:'0px 0px -10% 0px'});
els.forEach(function(e){if(!e.classList.contains('visto'))io.observe(e)});
addEventListener('beforeprint',function(){els.forEach(function(e){e.classList.add('visto')})});
}catch(e){document.documentElement.classList.remove('js-ok')}})();`;

export default function Entradas() {
    return <script id="entradas" dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
