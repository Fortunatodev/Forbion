import { TEXTO } from "@/constants/texto";
import { BotaoAssinar } from "./BotaoAssinar";

const T = TEXTO.barraFixa;

/**
 * Barra fixa de compra, só no celular (ADR-008: até 72 px, sem bolha de WhatsApp).
 * Aparece depois que o topo sai da tela e some onde já há botão de assinar (planos, fecho) e no rodapé.
 * Sem JavaScript ela não aparece: os botões da página bastam.
 */
const SCRIPT = `(function(){try{
if(!('IntersectionObserver' in window))return;
var b=document.querySelector('[data-barra]');if(!b)return;
var z=[].slice.call(document.querySelectorAll('#topo,.m-planos-grade,#fecho,footer')),n=new Set();
var io=new IntersectionObserver(function(x){x.forEach(function(i){i.isIntersecting?n.add(i.target):n.delete(i.target)});
var on=n.size===0;b.classList.toggle('m-barra-on',on);b.toggleAttribute('inert',!on)});
z.forEach(function(e){io.observe(e)});
}catch(e){}})();`;

export default function BarraFixa() {
    return (
        <>
            <div className="m-barra" data-barra inert>
                <p>{T.preco}</p>
                <BotaoAssinar rotulo={T.botao.rotulo} destino={T.botao.destino} compacto />
            </div>
            <script id="barra-fixa" dangerouslySetInnerHTML={{ __html: SCRIPT }} />
        </>
    );
}
