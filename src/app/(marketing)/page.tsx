import "@/styles/marca.css";
import { archivo, archivoTitulo } from "@/constants/fonts";
import BarraFixa from "@/components/home/BarraFixa";
import Depois from "@/components/home/Depois";
import Dia from "@/components/home/Dia";
import Entradas from "@/components/home/Entradas";
import Fecho from "@/components/home/Fecho";
import Felpudo from "@/components/home/Felpudo";
import Numeros from "@/components/home/Numeros";
import Perguntas from "@/components/home/Perguntas";
import Placa from "@/components/home/Placa";
import Planos from "@/components/home/Planos";
import Quem from "@/components/home/Quem";
import Topo from "@/components/home/Topo";

// Home nova. A ordem das nove seções é a do ADR-008 e o teste tests/estrutura.spec.ts a confere contra texto.ts.
const HomePage = () => {
    return (
        <div className={`m ${archivo.variable} ${archivoTitulo.variable}`}>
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
            <Felpudo />
            <Entradas />
        </div>
    );
};

export default HomePage;
