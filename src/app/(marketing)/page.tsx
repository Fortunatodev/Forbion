import { anton, archivo, archivoTitulo } from "@/constants/fonts";
import { TEXTO } from "@/constants/texto";
import { generateMetadata } from "@/utils";
import BarraFixa from "@/components/home/BarraFixa";
import Depois from "@/components/home/Depois";
import Dia from "@/components/home/Dia";
import Entradas from "@/components/home/Entradas";
import Fecho from "@/components/home/Fecho";
import Felpudo from "@/components/home/Felpudo";
import { TRATAMENTO } from "@/components/home/tratamento";
import Numeros from "@/components/home/Numeros";
import Perguntas from "@/components/home/Perguntas";
import Placa from "@/components/home/Placa";
import Planos from "@/components/home/Planos";
import Quem from "@/components/home/Quem";
import Topo from "@/components/home/Topo";

export const metadata = generateMetadata({
    title: TEXTO.metadados.title,
    description: TEXTO.metadados.description,
    image: "/og-home-v1.png",
    path: "/",
});

// Home nova. A ordem das nove seções é a do ADR-008 e o teste tests/estrutura.spec.ts a confere contra texto.ts.
const HomePage = () => {
    return (
        <div className={`m m-home ${archivo.variable} ${archivoTitulo.variable} ${anton.variable}`}>
            <div className="m-ceu" aria-hidden="true"><i /><i /></div>
            <Topo />
            <Placa />
            <Numeros />
            <Dia />
            <Planos />
            <Depois />
            <Quem />
            <Perguntas />
            <Fecho />
            <BarraFixa />
            {/* o desenho dos fios só é baixado quando o tratamento pede */}
            {TRATAMENTO === "pelo" && <Felpudo />}
            <Entradas />
        </div>
    );
};

export default HomePage;
