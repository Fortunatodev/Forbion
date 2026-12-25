import "@/styles/marca.css";
import { archivo, archivoTitulo } from "@/constants/fonts";
import Entradas from "@/components/home/Entradas";
import Felpudo from "@/components/home/Felpudo";
import Numeros from "@/components/home/Numeros";
import Placa from "@/components/home/Placa";
import Topo from "@/components/home/Topo";

// PILOTO (fase 5): só os três primeiros blocos da home nova, na ordem do ADR-008. As outras seis seções entram na fase 6.
const HomePage = () => {
    return (
        <div className={`m ${archivo.variable} ${archivoTitulo.variable}`}>
            <Topo />
            <Placa />
            <Numeros />
            <Felpudo />
            <Entradas />
        </div>
    );
};

export default HomePage;
