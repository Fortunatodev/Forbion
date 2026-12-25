import { TEXTO } from "@/constants/texto";
import { DemoVideo } from "./DemoVideo";
import { PlacaMercosul } from "./PlacaMercosul";
import { Realce, Titulo } from "./Titulo";

const T = TEXTO.secoes.placa;
const I = TEXTO.interface;

/**
 * Da placa ao pátio. O vídeo é a gravação real; os quatro passos acendem no tempo dele (`data-passo`, posto pelo
 * DemoVideo) e a placa se digita no passo 2. Sem JavaScript, sem vídeo tocando ou com «reduzir movimento»,
 * os quatro passos ficam acesos e a placa aparece inteira.
 */
export default function Placa() {
    return (
        <section id="placa" className="m-secao m-placa-secao" data-demo>
            <div className="m-placa-texto">
                <p className="m-rotulo rv">{T.sobretitulo}</p>
                <div className="m-placa-cena rv" style={{ ["--d" as string]: 60 }}>
                    <PlacaMercosul placa={T.placa_exemplo} />
                </div>
                <Titulo className="rv" atraso={120} texto={T.titulo} destaque={T.titulo_destaque} />
                <p className="m-apoio rv" style={{ ["--d" as string]: 180 }}><Realce texto={T.apoio} trechos={T.apoio_destaque} /></p>
            </div>
            <div className="m-placa-palco rv" style={{ ["--d" as string]: 120 }}>
                <DemoVideo src="/m/placa-v1.mp4" poster="/m/placa-v1.webp" alt={T.alt}
                    rotuloTocar={I.tocar} rotuloPausar={I.pausar} marcos={T.marcos_s} tamanhos="(max-width: 1023px) 62vw, 300px" />
            </div>
            <ol className="m-passos rv" style={{ ["--d" as string]: 200 }}>
                {T.itens.map((passo) => <li key={passo}><span>{passo}</span></li>)}
            </ol>
            <p className="m-nota m-placa-nota rv">{T.nota}</p>
        </section>
    );
}
