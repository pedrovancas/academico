// Todos os textos e links da home. Para ajustar a página, edite só este arquivo.

export type Idioma = "pt" | "en";

type Item = {
  rotulo: string;
  href: string;
  detalhe?: string;
  lang?: string;
};

export const contato = {
  email: "pedro.cas@usp.br",
  // Nome como deve aparecer em referências.
  citacao: "CASTRO, Pedro Vinícius de",
  perfis: [
    { rotulo: "Lattes", href: "https://lattes.cnpq.br/1970471858793746" },
    { rotulo: "ORCID", href: "https://orcid.org/0009-0000-4556-3753" },
    {
      rotulo: "Academia.edu",
      href: "https://usp-br1.academia.edu/PedroCastro",
    },
  ],
};

export const conteudo: Record<
  Idioma,
  {
    apresentacao: string;
    universidade: Item;
    museu: Item;
    local: string;
    comoCitar: string;
    colunas: {
      titulo: string;
      // Fica guardada aqui, sem aparecer. Apague a linha para trazê-la de volta.
      oculta?: boolean;
      // Fica na parte azul, ao lado da apresentação. As demais vão para o creme.
      destaque?: boolean;
      // Textos longos: ocupa o espaço que sobra, com letra maior.
      larga?: boolean;
      grupos: { subtitulo?: string; itens: Item[] }[];
    }[];
    legenda: string;
    descricaoImagem: string;
  }
> = {
  pt: {
    apresentacao:
      "Historiador com interesse em cultura material e modernidade, sobretudo no eixo Europa–Brasil–Japão. É graduado pela Universidade de São Paulo, instituição onde desenvolve seu mestrado a partir de um acervo do Museu do Ipiranga. Atualmente, pesquisa a cultura material do espaço doméstico de imigrantes japoneses em São Paulo. Em paralelo, investiga a modernidade japonesa e seus efeitos na cultura pop nipônico-global, com especial atenção à cultura material, ao gênero e ao orientalismo.",
    universidade: {
      rotulo: "Universidade de São Paulo",
      href: "https://fflch.usp.br/",
    },
    museu: {
      rotulo: "Museu do Ipiranga (USP)",
      href: "https://museudoipiranga.org.br/",
    },
    local: "São Paulo, Brasil",
    comoCitar: "Como citar",
    colunas: [
      {
        titulo: "Trabalhos selecionados",
        destaque: true,
        larga: true,
        grupos: [
          {
            itens: [
              {
                rotulo:
                  "“A vontade de resistir está em suas mãos”: neomedievalismo japonês, agência material e capitalismo tardio em Final Fantasy Tactics",
                detalhe: "Artigo · Neomedieval · no prelo",
                href: "/biografia#trabalho-final-fantasy-tactics",
              },
              {
                rotulo:
                  "O mangá que virou espelho: como Vinland Saga ressignifica a Idade Média europeia para refletir sobre o Japão",
                detalhe:
                  "Capítulo de livro · Medievalismos em imagens e outras mídias · no prelo",
                href: "/biografia#trabalho-vinland-saga",
              },
            ],
          },
        ],
      },
      {
        titulo: "Pesquisa",
        destaque: true,
        grupos: [
          {
            itens: [
              { rotulo: "Biografia", href: "/biografia#biografia" },
              { rotulo: "Matriz Meiji", href: "/biografia#matriz-meiji" },
              { rotulo: "Coleção Kojima", href: "/biografia#colecao-kojima" },
              {
                rotulo: "Orientalismo no Oriente",
                href: "/biografia#orientalismo",
              },
            ],
          },
        ],
      },
      {
        titulo: "Produção",
        oculta: true,
        grupos: [
          {
            itens: [
              { rotulo: "Publicações", href: "/biografia#publicacoes" },
              {
                rotulo: "Produção técnica",
                href: "/biografia#producao-tecnica",
              },
            ],
          },
        ],
      },
      {
        titulo: "Produção técnico-científica",
        oculta: true,
        grupos: [
          {
            itens: [
              {
                rotulo: "Being Egyptian",
                href: "https://www.ees.ac.uk/resource/being-egyptian.html",
              },
              { rotulo: "Podcast Historiae", href: "/biografia#historiae" },
              {
                rotulo: "Revista África (editoração)",
                href: "https://revistas.usp.br/africa/pt_BR/issue/view/13308",
              },
            ],
          },
        ],
      },
      {
        titulo: "Redes",
        oculta: true,
        grupos: [
          {
            subtitulo: "Atuais",
            itens: [
              { rotulo: "GEMA", href: "https://sites.usp.br/gema/" },
              { rotulo: "NEJAP", href: "https://nejap.paginas.ufsc.br" },
            ],
          },
          {
            subtitulo: "Anteriores",
            itens: [{ rotulo: "LAOP", href: "https://laop.fflch.usp.br" }],
          },
        ],
      },
    ],
    legenda:
      "Imagem: gravura de um livro de geografia de 1871. Ampliada digitalmente nas laterais e recolorida.",
    descricaoImagem:
      "Gravura de uma mulher que escreve ao lado de um globo, entre pirâmides, camelos no deserto e uma baía com barcos e montanhas",
  },
  en: {
    apresentacao:
      "Historian interested in material culture and modernity, particularly along the Europe–Brazil–Japan axis. He holds an undergraduate degree from the University of São Paulo, where he is pursuing his master's degree working from a collection of the Ipiranga Museum. He currently researches the material culture of the domestic space of Japanese immigrants in São Paulo. In parallel, he investigates Japanese modernity and its effects on global Japanese pop culture, with particular attention to material culture, gender and Orientalism.",
    universidade: {
      rotulo: "University of São Paulo",
      href: "https://fflch.usp.br/",
    },
    museu: {
      rotulo: "Ipiranga Museum (USP)",
      href: "https://museudoipiranga.org.br/",
    },
    local: "São Paulo, Brazil",
    comoCitar: "Cite as",
    colunas: [
      {
        titulo: "Selected work",
        destaque: true,
        larga: true,
        grupos: [
          {
            itens: [
              {
                rotulo:
                  "“A vontade de resistir está em suas mãos”: neomedievalismo japonês, agência material e capitalismo tardio em Final Fantasy Tactics",
                lang: "pt-BR",
                detalhe: "Article · Neomedieval · forthcoming",
                href: "/biografia#trabalho-final-fantasy-tactics",
              },
              {
                rotulo:
                  "O mangá que virou espelho: como Vinland Saga ressignifica a Idade Média europeia para refletir sobre o Japão",
                lang: "pt-BR",
                detalhe:
                  "Book chapter · Medievalismos em imagens e outras mídias · forthcoming",
                href: "/biografia#trabalho-vinland-saga",
              },
            ],
          },
        ],
      },
      {
        titulo: "Research",
        destaque: true,
        grupos: [
          {
            itens: [
              { rotulo: "Biography", href: "/biografia#biografia" },
              { rotulo: "Meiji Matrix", href: "/biografia#matriz-meiji" },
              {
                rotulo: "Kojima Collection",
                href: "/biografia#colecao-kojima",
              },
              {
                rotulo: "Orientalism in the East",
                href: "/biografia#orientalismo",
              },
            ],
          },
        ],
      },
      {
        titulo: "Output",
        oculta: true,
        grupos: [
          {
            itens: [
              { rotulo: "Publications", href: "/biografia#publicacoes" },
              {
                rotulo: "Technical work",
                href: "/biografia#producao-tecnica",
              },
            ],
          },
        ],
      },
      {
        titulo: "Technical & scientific work",
        oculta: true,
        grupos: [
          {
            itens: [
              {
                rotulo: "Being Egyptian",
                href: "https://www.ees.ac.uk/resource/being-egyptian.html",
              },
              { rotulo: "Historiae podcast", href: "/biografia#historiae" },
              {
                rotulo: "Revista África (editorial work)",
                href: "https://revistas.usp.br/africa/pt_BR/issue/view/13308",
              },
            ],
          },
        ],
      },
      {
        titulo: "Networks",
        oculta: true,
        grupos: [
          {
            subtitulo: "Current",
            itens: [
              { rotulo: "GEMA", href: "https://sites.usp.br/gema/" },
              { rotulo: "NEJAP", href: "https://nejap.paginas.ufsc.br" },
            ],
          },
          {
            subtitulo: "Past",
            itens: [{ rotulo: "LAOP", href: "https://laop.fflch.usp.br" }],
          },
        ],
      },
    ],
    legenda:
      "Image: engraving from an 1871 geography book. Digitally extended at the sides and recolored.",
    descricaoImagem:
      "Engraving of a woman writing beside a globe, among pyramids, camels in the desert and a bay with boats and mountains",
  },
};
