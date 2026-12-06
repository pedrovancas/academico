import { AZUL, CREME } from "@/components/home/cores";
import { garamond } from "@/lib/fonts";
import gravura from "@/public/images/biografia-gravura.webp";
import Image from "next/image";
import Link from "next/link";
import Destaque from "./Destaque";
import {
  type Entrada,
  L,
  biografia,
  divulgacao,
  grupos,
  pesquisa,
  podcast,
  producaoTecnica,
  publicacoes,
} from "./conteudo";
import { SECOES } from "./secoes";

type IdSecao = (typeof SECOES)[number][0];

// Grade de quatro colunas, como na home: o texto ocupa a metade direita.
const grade = "lg:grid lg:grid-cols-4 lg:gap-x-8";
const container = "mx-auto w-full max-w-[78rem] px-6 sm:px-10";

// Rótulos em versalete, mais claros que o texto.
const rotulo =
  "text-[0.78rem] uppercase !tracking-[0.14em] text-[#0d3886]/75 !font-normal";
const corpo = "text-[1.1rem] leading-[1.65]";
const foco =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";
const link = `${foco} underline-offset-4 decoration-1 hover:underline`;

// Trecho aberto a partir de um link da home: fundo azulado e contorno.
const trecho = "-mx-4 rounded-xl px-4 transition-colors duration-500";
const emFoco =
  "data-[foco=true]:bg-[#0d3886]/[0.06] data-[foco=true]:ring-1 data-[foco=true]:ring-[#0d3886]/25";
const recuo = "scroll-mt-8";

function Navegacao({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Seções" className={className}>
      <ul
        className={`${rotulo} flex flex-wrap gap-x-5 gap-y-1 !text-[#0d3886] lg:block lg:space-y-1`}
      >
        {SECOES.map(([id, nome]) => (
          <li key={id}>
            <a href={`#${id}`} className={link}>
              {nome}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Secao({
  id,
  children,
}: {
  id: IdSecao;
  children: React.ReactNode;
}) {
  const nome = SECOES.find(([secao]) => secao === id)?.[1];

  return (
    <section id={id} className={`${grade} ${recuo} mt-28`}>
      <h2
        className={`${rotulo} relative pb-3 !text-[#0d3886] after:absolute after:bottom-0 after:left-0 after:h-px after:w-8 after:bg-current lg:col-span-3 lg:col-start-2`}
      >
        {nome}
      </h2>
      {children}
    </section>
  );
}

function Subsecao({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h3
      id={id}
      className={`${trecho} ${emFoco} ${recuo} mt-14 py-1 text-[1.6rem] !font-normal leading-tight !tracking-normal lg:col-span-2 lg:col-start-3`}
    >
      {children}
    </h3>
  );
}

function Trecho({
  entrada,
  compacto = false,
  emSubsecao = false,
  children,
}: {
  entrada: Entrada;
  compacto?: boolean;
  // Dentro de uma subseção, o título do trecho desce um nível.
  emSubsecao?: boolean;
  children?: React.ReactNode;
}) {
  const Cabeca = emSubsecao ? "h4" : "h3";

  return (
    <article
      id={entrada.id}
      className={`${trecho} ${emFoco} ${recuo} lg:col-span-3 lg:col-start-2 lg:grid lg:grid-cols-3 lg:gap-x-8 ${compacto ? "py-5" : "py-9"}`}
    >
      <div className={`${rotulo} mb-2 lg:mb-0 lg:pt-1.5`}>
        {entrada.periodo}
        {entrada.logo && (
          // Logos pequenos e estáticos: não precisam do otimizador de imagens.
          <img
            src={entrada.logo}
            alt=""
            className="mt-4 hidden h-10 w-auto opacity-80 mix-blend-multiply grayscale lg:block"
          />
        )}
      </div>
      <div className="lg:col-span-2">
        {entrada.titulo && (
          <Cabeca className="text-[1.35rem] !font-medium leading-snug !tracking-normal">
            {entrada.titulo}
          </Cabeca>
        )}
        {entrada.etiquetas && entrada.etiquetas.length > 0 && (
          <p
            className={`italic text-[#0d3886]/80 ${entrada.titulo ? "mt-1.5" : "mb-1.5"}`}
          >
            {entrada.etiquetas.join(" · ")}
          </p>
        )}
        {entrada.campos && (
          <dl className="mt-4 space-y-1 border-l border-[#0d3886]/25 pl-4 leading-relaxed">
            {entrada.campos.map((campo) => (
              <div key={campo.rotulo}>
                <dt className="inline font-semibold">{campo.rotulo}: </dt>
                <dd className="inline">{campo.valor}</dd>
              </div>
            ))}
          </dl>
        )}
        <div
          className={`${corpo} [&_strong]:font-semibold ${entrada.titulo || entrada.campos ? "mt-4" : ""}`}
        >
          {entrada.texto}
        </div>
        {children}
      </div>
    </article>
  );
}

export default function PaginaBiografia() {
  return (
    <div
      id="topo"
      className={`${garamond.className} min-h-[100svh] overflow-x-clip text-base`}
      style={{ backgroundColor: CREME, color: AZUL }}
    >
      <Destaque />

      <header className={`${container} ${grade} pt-8`}>
        <Link href="/" className={`${link} text-[1.15rem] italic`}>
          <span aria-hidden="true">← </span>Início
        </Link>
        <Navegacao className="mt-4 lg:col-start-3 lg:mt-0" />
      </header>

      <div className={`${container} pb-8`}>
        {/* Abertura: a gravura à esquerda e, sobre a parte direita dela, uma
            folha translúcida com o texto. A folha desfoca o que passa por
            baixo e fica levemente inclinada; o texto, não. */}
        <section
          id="biografia"
          className={`${recuo} group mt-10 lg:mt-12 lg:grid lg:items-center`}
        >
          <figure className="relative -mx-6 sm:-mx-10 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:-ml-8 lg:w-[72%]">
            <Image
              src={gravura}
              alt="Detalhe de uma gravura de 1871: mulher que lê sentada ao lado de um globo, com uma pirâmide ao fundo"
              priority
              sizes="(max-width: 1023px) 100vw, 52rem"
              className="w-full"
            />
          </figure>
          <div className="relative z-10 -mt-24 sm:-mt-40 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:w-[51%] lg:justify-self-end">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-sm bg-[#e9dfc6]/55 shadow-[0_1px_30px_rgba(13,56,134,0.08)] ring-1 ring-[#0d3886]/10 backdrop-blur-[7px] transition-colors duration-500 group-data-[foco=true]:bg-[#e9e4d8]/70 group-data-[foco=true]:ring-[#0d3886]/30 lg:-rotate-[1.6deg]"
            />
            <div className="relative px-6 py-8 sm:px-9 sm:py-10">
              <h1 className="text-[2.6rem] !font-normal leading-none !tracking-normal sm:text-[3rem]">
                Biografia
              </h1>
              <p className={`${corpo} mt-7`}>{biografia}</p>
            </div>
          </div>
        </section>

        <Secao id="pesquisa">
          {pesquisa.map((entrada) => (
            <Trecho key={entrada.id} entrada={entrada} />
          ))}
        </Secao>

        <Secao id="producao">
          <Subsecao id="publicacoes">Publicações</Subsecao>
          {publicacoes.map((grupo) => (
            <div key={grupo.subtitulo} className="contents">
              <h4
                className={`${rotulo} mt-6 border-b border-[#0d3886]/20 pb-2 lg:col-span-2 lg:col-start-3`}
              >
                {grupo.subtitulo}
              </h4>
              {grupo.itens.map((entrada) => (
                <Trecho key={entrada.id} entrada={entrada} compacto />
              ))}
            </div>
          ))}

          <Subsecao id="divulgacao">
            Divulgação científica &amp; História Pública
          </Subsecao>
          {divulgacao.map((entrada) => (
            <Trecho key={entrada.id} entrada={entrada} emSubsecao>
              {entrada.id === "historiae" && (
                <div className="mt-6 space-y-3">
                  {podcast.episodios.map((src, i) => (
                    <iframe
                      key={src}
                      src={src}
                      title={`Historiae no Spotify, episódio ${i + 1}`}
                      width="100%"
                      height="152"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="rounded-xl"
                    />
                  ))}
                  <p>
                    <a
                      href={podcast.programa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={L}
                    >
                      Ver todos no Spotify
                    </a>
                  </p>
                </div>
              )}
            </Trecho>
          ))}

          <Subsecao id="producao-tecnica">Produção técnica</Subsecao>
          {producaoTecnica.map((entrada, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: ordem estável
            <Trecho key={i} entrada={entrada} compacto />
          ))}
        </Secao>

        <Secao id="grupos">
          {grupos.map((entrada) => (
            <Trecho key={entrada.id} entrada={entrada} />
          ))}
        </Secao>
      </div>

      {/* Rodapé como o da referência: volta ao topo e repete o índice. */}
      <footer className={`${container} ${grade} mt-24 pb-14 pt-10`}>
        <a
          href="#topo"
          aria-label="Voltar ao topo"
          className={`${link} text-lg`}
        >
          ↑
        </a>
        <Navegacao className="mt-6 lg:col-start-3 lg:mt-0" />
        <ul className={`${rotulo} mt-4 space-y-1 !text-[#0d3886] lg:mt-0`}>
          <li>
            <Link href="/" className={link}>
              Página inicial
            </Link>
          </li>
        </ul>
      </footer>
    </div>
  );
}
