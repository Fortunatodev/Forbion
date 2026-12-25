import Link from "next/link";

export const metadata = { title: "Página não encontrada | Forbion", robots: { index: false } };

// Endereço que não existe: diz isso em português e devolve a pessoa para a home ou para os planos.
export default function NaoEncontrada() {
    return (
        <main className="min-h-dvh flex flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="text-sm font-semibold tracking-widest uppercase text-muted-foreground">Erro 404</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-heading">Esta página não existe.</h1>
            <p className="max-w-md text-muted-foreground">O endereço pode ter mudado ou sido digitado errado.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/" className="rounded-full bg-primary px-6 py-3 font-semibold text-white">Ir para o início</Link>
                <Link href="/#planos" className="rounded-full border border-border px-6 py-3 font-semibold">Ver os planos</Link>
            </div>
        </main>
    );
}
