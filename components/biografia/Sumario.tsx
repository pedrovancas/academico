"use client";

import { garamond } from "@/lib/fonts";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SECOES } from "./secoes";

const foco =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-current";

// Barra fixa no topo: volta ao início e índice das seções. Também destaca o
// trecho apontado pelo endereço (ex.: /biografia#gema).
export default function Sumario() {
  const [atual, setAtual] = useState<string>(SECOES[0][0]);
  const lista = useRef<HTMLUListElement>(null);

  // Destaque do trecho aberto. O :target do CSS não basta, porque a navegação
  // interna do Next não o atualiza.
  useEffect(() => {
    const destacar = () => {
      for (const el of Array.from(document.querySelectorAll("[data-foco]"))) {
        el.removeAttribute("data-foco");
      }
      const id = decodeURIComponent(window.location.hash.slice(1));
      document.getElementById(id)?.setAttribute("data-foco", "true");
    };
    destacar();
    window.addEventListener("hashchange", destacar);
    return () => window.removeEventListener("hashchange", destacar);
  }, []);

  // Marca no índice a seção que está sendo lida.
  useEffect(() => {
    const medir = () => {
      const fim =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let lida: string = SECOES[0][0];
      for (const [id] of SECOES) {
        const topo = document.getElementById(id)?.getBoundingClientRect().top;
        if (topo !== undefined && topo <= window.innerHeight * 0.3) lida = id;
      }
      setAtual(fim ? SECOES[SECOES.length - 1][0] : lida);
    };
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir);
    return () => {
      window.removeEventListener("scroll", medir);
      window.removeEventListener("resize", medir);
    };
  }, []);

  // Em telas estreitas, mantém o item atual à vista.
  useEffect(() => {
    const barra = lista.current;
    const item = barra?.querySelector<HTMLElement>(`a[href="#${atual}"]`);
    if (barra && item && barra.scrollWidth > barra.clientWidth) {
      barra.scrollTo({ left: item.offsetLeft - 24, behavior: "smooth" });
    }
  }, [atual]);

  return (
    <header
      className={`${garamond.className} sticky top-0 z-20 border-b border-black/10 bg-[#f7f7f5]/85 backdrop-blur-md`}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col px-6 sm:px-10 lg:flex-row lg:items-center lg:gap-8">
        <Link
          href="/"
          className={`${foco} w-max pt-4 text-lg font-medium underline-offset-4 hover:underline lg:py-5`}
        >
          <span aria-hidden="true">← </span>Início
        </Link>
        <nav aria-label="Sumário" className="min-w-0 flex-1">
          <ul
            ref={lista}
            className="relative flex gap-6 overflow-x-auto py-3 [scrollbar-width:none] lg:justify-end [&::-webkit-scrollbar]:hidden"
          >
            {SECOES.map(([id, rotulo]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={atual === id ? "location" : undefined}
                  className={`${foco} block whitespace-nowrap border-b border-transparent py-1 text-[1.05rem] text-black/60 transition-colors hover:text-black aria-[current]:border-black aria-[current]:text-black`}
                >
                  {rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
