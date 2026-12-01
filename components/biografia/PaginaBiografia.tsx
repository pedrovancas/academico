import { conteudo } from "@/components/home/conteudo";
import { garamond } from "@/lib/fonts";
import Sumario from "./Sumario";
import {
  type Entrada,
  L,
  divulgacao,
  grupos,
  pesquisa,
  podcast,
  producaoTecnica,
  publicacoes,
} from "./conteudo";
import { SECOES } from "./secoes";

type IdSecao = (typeof SECOES)[number][0];

// Papel claro com granulado fino.
const GRAO_CLARO =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";

// Trecho aberto a partir de um link: fundo azulado e contorno.
const trecho = "-mx-4 rounded-2xl px-4 transition-colors duration-500";
const emFoco =
  "data-[foco=true]:bg-[#2447b8]/[0.07] data-[foco=true]:ring-1 data-[foco=true]:ring-[#2447b8]/30";
// A mesma coisa quando o alvo é a seção inteira (biografia).
const emFocoDaSecao =
  "group-data-[foco=true]:bg-[#2447b8]/[0.07] group-data-[foco=true]:ring-1 group-data-[foco=true]:ring-[#2447b8]/30";
const recuo = "scroll-mt-28 lg:scroll-mt-24";
// Coluna dos anos, justa à data mais longa, e o texto no resto da largura.
const grade = "md:grid md:grid-cols-[6.75rem_minmax(0,1fr)] md:gap-4";
// Corpo do texto na serifada da home.
const corpo = `${garamond.className} text-[1.2rem] leading-[1.7]`;
// Datas e linha de situação.
const miudo = `${garamond.className} text-[1.05rem] leading-relaxed text-black/75`;

// Mancha azul difusa. O degradê já é macio e dispensa o filtro de desfoque,
// pesado em elementos deste tamanho.
const AZUL_DIFUSO =
  "radial-gradient(closest-side, rgba(36, 71, 184, 0.72), rgba(36, 71, 184, 0.42) 45%, rgba(36, 71, 184, 0.13) 75%, transparent)";

// Uma posição por mancha: descem pela página, alternando os lados.
const MANCHAS = [
  "-top-[16rem] -right-[20rem] sm:-top-[26rem] sm:-right-[28rem]",
  "top-[17%] -left-[20rem] sm:-left-[34rem]",
  "top-[34%] -right-[20rem] sm:-right-[30rem]",
  "top-[51%] -left-[20rem] sm:-left-[34rem]",
  "top-[68%] -right-[20rem] sm:-right-[30rem]",
  "top-[85%] -left-[20rem] sm:-left-[34rem]",
];

// A camada recorta o que sobra, para as manchas não alongarem a página.
// Em telas menores o texto avança sobre o azul, que por isso fica mais leve.
function Manchas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {MANCHAS.map((posicao, i) => (
        <div
          key={posicao}
          className={`brilho absolute h-[40rem] w-[40rem] rounded-full opacity-70 sm:h-[72rem] sm:w-[72rem] sm:opacity-80 min-[1400px]:opacity-100 ${posicao}`}
          // Cada uma começa num ponto diferente do movimento.
          style={{ background: AZUL_DIFUSO, animationDelay: `${i * -5}s` }}
        />
      ))}
    </div>
  );
}

function Secao({
  id,
  children,
}: {
  id: IdSecao;
  children: React.ReactNode;
}) {
  const posicao = SECOES.findIndex(([secao]) => secao === id);
  // A primeira seção abre a página: leva o h1 e dispensa o respiro maior.
  const Cabeca = posicao === 0 ? "h1" : "h2";

  return (
    <section
      id={id}
      className={`group relative ${posicao === 0 ? "pt-14 sm:pt-20" : "pt-24"} ${recuo}`}
    >
      <div className="mb-8 border-b border-[#1f1f1f]">
        <Cabeca className="pb-4 text-[3rem] !font-medium leading-none !tracking-normal sm:text-[3.5rem]">
          {SECOES[posicao][1]}
        </Cabeca>
      </div>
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
      className={`${trecho} ${emFoco} ${recuo} py-2 text-[2.15rem] !font-medium leading-tight !tracking-normal`}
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
      className={`${trecho} ${emFoco} ${recuo} ${grade} ${compacto ? "py-5" : "py-10"}`}
    >
      <div className={`${miudo} mb-3 md:mb-0 md:pt-1`}>
        {entrada.periodo}
        {entrada.logo && (
          // Logos pequenos e estáticos: não precisam do otimizador de imagens.
          <img
            src={entrada.logo}
            alt=""
            className="mt-4 hidden h-10 w-auto mix-blend-multiply grayscale md:block"
          />
        )}
      </div>
      <div>
        {entrada.titulo && (
          <Cabeca
            className={`leading-snug !font-medium !tracking-normal ${emSubsecao ? "text-[1.5rem] sm:text-[1.65rem]" : "text-[1.7rem] sm:text-[1.95rem]"}`}
          >
            {entrada.titulo}
          </Cabeca>
        )}
        {entrada.etiquetas && entrada.etiquetas.length > 0 && (
          <p className={`${miudo} ${entrada.titulo ? "mt-3" : "mb-2"}`}>
            {entrada.etiquetas.join(" · ")}
          </p>
        )}
        {entrada.campos && (
          <dl
            className={`${garamond.className} mt-4 space-y-1 border-l border-black/20 pl-4 text-[1.1rem] leading-relaxed`}
          >
            {entrada.campos.map((campo) => (
              <div key={campo.rotulo}>
                <dt className="inline font-semibold">{campo.rotulo}: </dt>
                <dd className="inline">{campo.valor}</dd>
              </div>
            ))}
          </dl>
        )}
        <div
          className={`${corpo} [&_strong]:font-semibold ${entrada.titulo ? "mt-4" : ""}`}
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
      className={`${garamond.className} relative min-h-[100svh] overflow-x-clip text-[#1f1f1f]`}
      style={{ backgroundColor: "#f7f7f5", backgroundImage: GRAO_CLARO }}
    >
      <Manchas />
      <Sumario />

      <div className="relative mx-auto w-full max-w-5xl px-6 pb-24 sm:px-10">
        <Secao id="biografia">
          {/* Mesma grade das demais seções, sem coluna de data. */}
          <div className={`${trecho} ${emFocoDaSecao} ${grade} py-6`}>
            <p className={`${corpo} md:col-start-2`}>
              {conteudo.pt.apresentacao}
            </p>
          </div>
        </Secao>

        <Secao id="pesquisa">
          <div className="divide-y divide-black/15">
            {pesquisa.map((entrada) => (
              <Trecho key={entrada.id} entrada={entrada} />
            ))}
          </div>
        </Secao>

        <Secao id="producao">
          <div className="space-y-16">
            <div>
              <Subsecao id="publicacoes">Publicações</Subsecao>
              {publicacoes.map((grupo) => (
                <div key={grupo.subtitulo} className="mt-6">
                  <h4
                    className={`${garamond.className} border-b border-black/15 pb-2 text-base uppercase !font-medium !tracking-[0.12em]`}
                  >
                    {grupo.subtitulo}
                  </h4>
                  <div className="divide-y divide-black/10">
                    {grupo.itens.map((entrada) => (
                      <Trecho key={entrada.id} entrada={entrada} compacto />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <Subsecao id="divulgacao">
                Divulgação científica &amp; História Pública
              </Subsecao>
              <div className="mt-4 divide-y divide-black/10 border-t border-black/15">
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
                        <p className="text-[1.05rem]">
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
              </div>
            </div>
            <div>
              <Subsecao id="producao-tecnica">Produção técnica</Subsecao>
              <div className="mt-4 divide-y divide-black/10 border-t border-black/15">
                {producaoTecnica.map((entrada, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: ordem estável
                  <Trecho key={i} entrada={entrada} compacto />
                ))}
              </div>
            </div>
          </div>
        </Secao>

        <Secao id="grupos">
          <div className="divide-y divide-black/15">
            {grupos.map((entrada) => (
              <Trecho key={entrada.id} entrada={entrada} />
            ))}
          </div>
        </Secao>
      </div>
    </div>
  );
}
