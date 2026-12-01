"use client";

import { garamond } from "@/lib/fonts";
import gravura from "@/public/images/home-gravura.webp";
import { Landmark, Mail, MapPin, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { type Idioma, contato, conteudo } from "./conteudo";
import { AZUL, CREME, GRAO } from "./cores";

// O contorno de foco usa a cor do texto, e serve no azul e no creme.
const foco =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";
const link = `${foco} underline-offset-4 decoration-1 hover:underline`;

function Ligacao({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const externo = href.startsWith("http");

  return (
    <Link
      href={href}
      className={className ?? link}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </Link>
  );
}

function Titulo({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="relative pb-3 text-sm uppercase tracking-[0.12em] after:absolute after:bottom-0 after:left-0 after:h-px after:w-8 after:bg-current">
      {children}
    </h2>
  );
}

// Uma camada por idioma, sobrepostas na mesma célula do grid: os dois textos
// ficam no HTML (bom para buscadores) e a troca não desloca a página.
function propsCamada(idioma: Idioma, ativa: boolean) {
  return {
    lang: idioma === "pt" ? "pt-BR" : "en",
    "aria-hidden": !ativa,
    inert: !ativa,
  };
}

const fade = (ativa: boolean) =>
  `col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ${
    ativa ? "visible opacity-100" : "invisible opacity-0"
  }`;

// Parte de cima, sobre o azul: apresentação e colunas marcadas como "destaque".
function Cabecalho({ idioma, ativa }: { idioma: Idioma; ativa: boolean }) {
  const texto = conteudo[idioma];
  const icone = "mt-1 h-4 w-4 shrink-0";
  const colunas = texto.colunas.filter((c) => !c.oculta && c.destaque);

  return (
    <div
      {...propsCamada(idioma, ativa)}
      className={`${fade(ativa)} grid content-start gap-y-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-x-14 xl:gap-x-24`}
    >
      <div className="max-w-2xl lg:max-w-none">
        <h1 className="text-[2rem] font-medium leading-[1.1] sm:whitespace-nowrap sm:text-5xl lg:text-[2.25rem] xl:text-[2.75rem]">
          Pedro Vinícius de Castro
        </h1>
        <p
          lang="ja"
          className="mt-2 text-xs tracking-wide opacity-80 sm:text-sm"
        >
          ペドロ・ヴィニシウス・デ・カストロ
        </p>
        <p className="mt-4 text-[1.05rem] leading-relaxed sm:text-[1.2rem] lg:text-[1.1rem] xl:text-[1.2rem]">
          {texto.apresentacao}
        </p>
        <ul className="mt-5 space-y-2">
          <li className="flex gap-3">
            <Mail aria-hidden="true" className={icone} />
            <a className={link} href={`mailto:${contato.email}`}>
              {contato.email}
            </a>
          </li>
          <li className="flex gap-3">
            <Landmark aria-hidden="true" className={icone} />
            <span>
              <Ligacao href={texto.universidade.href}>
                {texto.universidade.rotulo}
              </Ligacao>
              <br />
              <Ligacao href={texto.museu.href}>{texto.museu.rotulo}</Ligacao>
            </span>
          </li>
          <li className="flex gap-3">
            <MapPin aria-hidden="true" className={icone} />
            {texto.local}
          </li>
          <li className="flex gap-3">
            <Quote aria-hidden="true" className={icone} />
            <span>
              {texto.comoCitar}: <span lang="pt-BR">{contato.citacao}</span>
            </span>
          </li>
        </ul>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {contato.perfis.map((perfil) => (
            <li key={perfil.href}>
              <Ligacao
                href={perfil.href}
                className={`${foco} underline decoration-[#f3e9d0]/40 underline-offset-4 hover:decoration-[#f3e9d0]`}
              >
                {perfil.rotulo}
              </Ligacao>
            </li>
          ))}
        </ul>
      </div>

      {/* Segunda coluna: os blocos empilhados, na ordem de conteudo.ts. */}
      <div className="flex max-w-2xl flex-col gap-y-10 lg:pt-2">
        {colunas.map((coluna) => (
          <nav key={coluna.titulo} aria-label={coluna.titulo}>
            <Titulo>{coluna.titulo}</Titulo>
            {/* Listas curtas se dividem em duas, para poupar altura. */}
            <ul
              className={`mt-4 ${coluna.larga ? "space-y-7" : "grid gap-x-8 gap-y-2.5 sm:grid-cols-2"}`}
            >
              {coluna.grupos
                .flatMap((grupo) => grupo.itens)
                .map((item) => (
                  <li key={item.rotulo} className="leading-snug">
                    <span
                      lang={item.lang}
                      className={coluna.larga ? "text-xl leading-snug" : ""}
                    >
                      <Ligacao href={item.href}>{item.rotulo}</Ligacao>
                    </span>
                    {item.detalhe && (
                      <span className="mt-2 block italic opacity-80">
                        {item.detalhe}
                      </span>
                    )}
                  </li>
                ))}
            </ul>
          </nav>
        ))}
      </div>
    </div>
  );
}

// Parte de baixo, sobre o creme da gravura: as demais colunas.
function Complemento({ idioma, ativa }: { idioma: Idioma; ativa: boolean }) {
  const texto = conteudo[idioma];
  const colunas = texto.colunas.filter((c) => !c.oculta && !c.destaque);

  // subgrid: título e lista são linhas compartilhadas entre colunas vizinhas,
  // e os filetes ficam alinhados mesmo com títulos longos.
  const bloco = "row-span-2 grid grid-rows-subgrid gap-y-0";

  return (
    <div
      {...propsCamada(idioma, ativa)}
      className={`${fade(ativa)} grid content-start gap-x-12 gap-y-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.7fr)_minmax(0,1.6fr)]`}
    >
      {colunas.map((coluna) => (
        <nav key={coluna.titulo} aria-label={coluna.titulo} className={bloco}>
          <Titulo>{coluna.titulo}</Titulo>
          <div className="mt-4 space-y-4">
            {coluna.grupos.map((grupo) => (
              <div key={grupo.subtitulo ?? coluna.titulo}>
                {grupo.subtitulo && (
                  <h3 className="mb-2 text-sm italic opacity-75 !tracking-normal">
                    {grupo.subtitulo}
                  </h3>
                )}
                <ul className="space-y-2.5">
                  {grupo.itens.map((item) => (
                    <li key={item.rotulo} className="leading-snug">
                      <Ligacao href={item.href}>{item.rotulo}</Ligacao>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      ))}
    </div>
  );
}

export default function HomePaisagem() {
  const [idioma, setIdioma] = useState<Idioma>("pt");
  const texto = conteudo[idioma];
  // A parte creme abaixo da gravura só existe se houver algo para mostrar nela.
  const temComplemento = texto.colunas.some((c) => !c.oculta && !c.destaque);

  return (
    <div
      className={`${garamond.className} text-base`}
      style={{ backgroundColor: CREME, color: AZUL }}
    >
      {/* Primeira tela: o texto sobre o azul e a gravura logo abaixo. */}
      <div
        className="flex min-h-[100svh] flex-col"
        style={{ backgroundColor: AZUL, backgroundImage: GRAO, color: CREME }}
      >
        {/* Todo o texto fica sobre o azul liso, sem cruzar o desenho. */}
        <div className="mx-auto w-full max-w-7xl flex-1 px-6 pb-6 pt-5 sm:px-10 lg:pb-0 lg:pt-4">
          <fieldset className="flex justify-end gap-4 text-sm italic">
            <legend className="sr-only">Idioma / Language</legend>
            {(["pt", "en"] as const).map((opcao) => (
              <button
                key={opcao}
                type="button"
                lang={opcao === "pt" ? "pt-BR" : "en"}
                aria-pressed={idioma === opcao}
                onClick={() => setIdioma(opcao)}
                className={`${foco} underline-offset-4 ${
                  idioma === opcao
                    ? "underline"
                    : "opacity-75 hover:opacity-100"
                }`}
              >
                {opcao === "pt" ? "Português" : "English"}
              </button>
            ))}
          </fieldset>

          <div className="mt-6 grid lg:mt-3 xl:mt-10">
            <Cabecalho idioma="pt" ativa={idioma === "pt"} />
            <Cabecalho idioma="en" ativa={idioma === "en"} />
          </div>
        </div>

        {/* No celular, o recorte da gravura mostra o centro. */}
        <figure className="relative shrink-0">
          <Image
            src={gravura}
            alt={texto.descricaoImagem}
            priority
            sizes="(max-width: 767px) 260vw, 100vw"
            className="h-60 w-full object-cover object-bottom md:h-auto"
          />
          <figcaption
            className="relative -mt-px px-3 pb-1.5 text-right text-xs italic"
            style={{ backgroundColor: CREME, color: AZUL }}
          >
            {texto.legenda}
          </figcaption>
        </figure>
      </div>

      {/* Sobe 2px para cobrir o fio azul que sobra sob a gravura em algumas
          escalas de tela. */}
      {temComplemento && (
        <div className="relative -mt-0.5" style={{ backgroundColor: CREME }}>
          <div className="mx-auto grid w-full max-w-7xl px-6 pb-20 pt-12 sm:px-10">
            <Complemento idioma="pt" ativa={idioma === "pt"} />
            <Complemento idioma="en" ativa={idioma === "en"} />
          </div>
        </div>
      )}
    </div>
  );
}
