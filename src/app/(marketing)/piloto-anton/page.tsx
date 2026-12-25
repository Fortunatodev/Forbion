import type { Metadata } from "next";
import "@/styles/marca.css";
import { archivo, archivoTitulo } from "@/constants/fonts";
import Entradas from "@/components/home/Entradas";
import Felpudo from "@/components/home/Felpudo";
import Topo from "@/components/home/Topo";

// SÓ PARA O PILOTO (ADR-006): o mesmo topo com o título em Anton, para o dono comparar. Sai na fase 6.
export const metadata: Metadata = { title: "Piloto · título em Anton", robots: { index: false, follow: false } };

export default function PilotoAnton() {
    return (
        <div className={`m ${archivo.variable} ${archivoTitulo.variable}`}>
            <Topo titulo="anton" />
            <Felpudo />
            <Entradas />
        </div>
    );
}
