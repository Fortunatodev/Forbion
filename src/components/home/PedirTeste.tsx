"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { API_FORBION } from "@/constants/api";
import { TEXTO } from "@/constants/texto";

const T = TEXTO.secoes.planos.teste;
const ROTA = `${API_FORBION}/api/public/pedido-de-teste`;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Pedido de teste: nome da estética e e-mail vão para a fila de interessados do painel. Não libera acesso; quem libera
 * é a Forbion, e aí o convite chega por e-mail. «Recebido» só aparece depois de a API confirmar que gravou.
 */
export function PedirTeste() {
    const [estetica, setEstetica] = useState("");
    const [email, setEmail] = useState("");
    const [erros, setErros] = useState<{ estetica?: string; email?: string; envio?: string }>({});
    const [passo, setPasso] = useState<"escrevendo" | "enviando" | "recebido">("escrevendo");
    const [pronto, setPronto] = useState(false);
    const campoEstetica = useRef<HTMLInputElement>(null);
    const campoEmail = useRef<HTMLInputElement>(null);
    const isca = useRef<HTMLInputElement>(null);
    const recebido = useRef<HTMLDivElement>(null);
    const emCurso = useRef(false); // dois toques no mesmo instante: o estado do React ainda não mudou no segundo

    useEffect(() => setPronto(true), []);
    useEffect(() => { if (passo === "recebido") recebido.current?.focus(); }, [passo]);

    async function envia(ev: FormEvent) {
        ev.preventDefault();
        if (emCurso.current) return;
        const nome = estetica.trim();
        const endereco = email.trim();
        const novos = {
            ...(nome ? {} : { estetica: T.erro_estetica }),
            ...(EMAIL.test(endereco) ? {} : { email: T.erro_email }),
        };
        setErros(novos);
        if (novos.estetica) return campoEstetica.current?.focus();
        if (novos.email) return campoEmail.current?.focus();

        emCurso.current = true;
        setPasso("enviando");
        try {
            const r = await fetch(ROTA, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ estetica: nome, email: endereco, site: isca.current?.value ?? "" }),
                signal: AbortSignal.timeout(15_000),
            });
            if (r.ok) return setPasso("recebido");
            setErros(r.status === 429 ? { envio: T.erro_limite } : r.status === 400 ? { email: T.erro_email } : { envio: T.erro_envio });
        } catch {
            setErros({ envio: T.erro_envio });
        } finally {
            emCurso.current = false;
        }
        setPasso("escrevendo");
    }

    if (passo === "recebido") {
        const [antes, depois] = T.ok_texto.split("{email}");
        return (
            <div className="m-teste-recebido" role="status" tabIndex={-1} ref={recebido}>
                <span className="m-teste-ok" aria-hidden="true"><CheckIcon size={22} strokeWidth={2.8} /></span>
                <p><strong>{T.ok_titulo}</strong> {antes}<b>{email.trim()}</b>{depois}</p>
            </div>
        );
    }

    return (
        <form className="m-teste-form" action={ROTA} method="post" onSubmit={envia} noValidate data-pronto={pronto ? "1" : undefined}>
            <p className="m-campo">
                <label htmlFor="teste-estetica">{T.campo_estetica}</label>
                <input id="teste-estetica" name="estetica" ref={campoEstetica} value={estetica} onChange={(e) => setEstetica(e.target.value)}
                    maxLength={80} autoComplete="organization" placeholder={T.exemplo_estetica} required
                    aria-invalid={erros.estetica ? true : undefined} aria-describedby={erros.estetica ? "teste-estetica-erro" : undefined} />
                {erros.estetica ? <span id="teste-estetica-erro" className="m-campo-erro">{erros.estetica}</span> : null}
            </p>
            <p className="m-campo">
                <label htmlFor="teste-email">{T.campo_email}</label>
                <input id="teste-email" name="email" type="email" inputMode="email" ref={campoEmail} value={email} onChange={(e) => setEmail(e.target.value)}
                    maxLength={254} autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder={T.exemplo_email} required
                    aria-invalid={erros.email ? true : undefined} aria-describedby={erros.email ? "teste-email-erro" : undefined} />
                {erros.email ? <span id="teste-email-erro" className="m-campo-erro">{erros.email}</span> : null}
            </p>
            <p className="m-isca" aria-hidden="true"><input name="site" ref={isca} tabIndex={-1} autoComplete="off" /></p>
            <button type="submit" className="m-assinar m-assinar-quieto" disabled={passo === "enviando"}>
                <span>{passo === "enviando" ? T.enviando : T.enviar}</span>
                <span className="m-seta" aria-hidden="true"><ArrowRightIcon size={20} strokeWidth={2.4} /></span>
            </button>
            {erros.envio ? <p className="m-campo-erro" role="alert">{erros.envio}</p> : null}
            <p className="m-nota">{T.privacidade} <Link href="/privacy">Privacidade</Link></p>
        </form>
    );
}
