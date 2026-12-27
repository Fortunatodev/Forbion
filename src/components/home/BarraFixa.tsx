import { TEXTO } from "@/constants/texto";
import { BotaoAssinar } from "./BotaoAssinar";
import BarraLiga from "./BarraLiga";

const T = TEXTO.barraFixa;

/**
 * Barra fixa de compra, só no celular (ADR-008: até 72 px, sem bolha de WhatsApp).
 * Aparece depois que o topo sai da tela e some onde já há botão de assinar (planos, fecho) e no rodapé.
 * Sem JavaScript ela não aparece: os botões da página bastam. Quem liga é o BarraLiga.
 */
export default function BarraFixa() {
    return (
        <>
            <div className="m-barra" data-barra inert>
                <p>{T.preco}</p>
                <BotaoAssinar rotulo={T.botao.rotulo} destino={T.botao.destino} compacto />
            </div>
            <BarraLiga />
        </>
    );
}
