// Textos da página Biografia. Para atualizar a página, edite este arquivo.

// Estilo dos links dentro do texto.
export const L =
  "underline decoration-[#0d3886]/35 underline-offset-4 transition-colors hover:decoration-[#0d3886]";

export type Entrada = {
  id?: string;
  periodo: string;
  etiquetas?: string[];
  logo?: string;
  titulo?: React.ReactNode;
  campos?: { rotulo: string; valor: React.ReactNode }[];
  texto: React.ReactNode;
};

// Texto de abertura. É próprio desta página: o da home fica em
// components/home/conteudo.ts.
export const biografia =
  "Mestrando em História Social pela Universidade de São Paulo (PPGHS-FFLCH/USP), vinculado ao Museu Paulista e ao Grupo de Pesquisa Espaço Doméstico, Corpo e Materialidades (GEMA/FAU-USP e MP-USP), sob orientação da Profa. Dra. Vânia Carneiro de Carvalho e coorientação do Prof. Dr. Richard Gonçalves André Shimada. Pesquisa a história do Japão moderno pela cultura material, com atenção à circulação de pessoas, objetos e repertórios entre o Japão e outras regiões. Sua dissertação estuda o complexo doméstico-industrial da família Kojima, ceramistas imigrantes japoneses estabelecidos em Mauá (SP), e investiga as relações entre espaço doméstico, produção cerâmica e enraizamento da comunidade nikkei no estado de São Paulo, com base na análise da cultura material e na história oral. Graduado em História pela mesma universidade, realizou Iniciação Científica sobre a recepção do Egito antigo na cultura visual japonesa contemporânea (orient. Profa. Dra. Thaís Rocha da Silva), com apresentações em eventos nacionais e internacionais, tema a que dá continuidade em artigos sobre a mediação da egiptologia europeia nas imagens japonesas do Egito. Tem experiência em trabalho de acervo e catalogação de coleções museológicas no Museu Paulista da USP (coleções Kojima e Zappi) e atuou como assistente editorial da Revista África (CEA-USP). Em divulgação científica, atuou na edição audiovisual do projeto internacional Being Egyptian (Egypt Exploration Society), dedicado ao espaço doméstico no Egito antigo, experiência que, somada à formação junto a uma especialista em casas egípcias, o aproximou dos estudos do espaço doméstico, eixo de sua pesquisa atual. Atuou também na produção do podcast Historiae.";

export const pesquisa: Entrada[] = [
  {
    id: "matriz-meiji",
    periodo: "2026 – Atual",
    etiquetas: [
      "Situação: Em andamento",
      "Mestrado stricto sensu em História Social",
    ],
    titulo: (
      <>
        Matriz Meiji: o complexo doméstico-industrial da família Kojima e a
        produção cerâmica nikkei em São Paulo
      </>
    ),
    campos: [
      {
        rotulo: "Instituição",
        valor: (
          <>
            Programa de História Social da Faculdade de Filosofia, Letras e
            Ciências Humanas da Universidade de São Paulo (FFLCH/USP)
          </>
        ),
      },
      {
        rotulo: "Orientação",
        valor: <>Profa. Dra. Vânia Carneiro de Carvalho</>,
      },
      {
        rotulo: "Coorientação",
        valor: <>Prof. Dr. Richard Gonçalves André Shimada</>,
      },
      {
        rotulo: "Vínculo",
        valor: (
          <>
            <a
              href="https://museudoipiranga.org.br/"
              target="_blank"
              rel="noopener noreferrer"
              className={L}
            >
              Museu Paulista (Museu do Ipiranga) da Universidade de São Paulo
            </a>{" "}
            /{" "}
            <a
              href="https://sites.usp.br/gema/"
              target="_blank"
              rel="noopener noreferrer"
              className={L}
            >
              GEMA
            </a>
          </>
        ),
      },
    ],
    texto: (
      <>
        A investigação toma como objeto o complexo doméstico-industrial da
        família Kojima, ceramistas imigrantes japoneses estabelecidos em Mauá,
        SP, para analisar as interseções entre espaço doméstico, produção
        cerâmica e processos de enraizamento da comunidade nikkei no estado de
        São Paulo. O conceito operatório central, &ldquo;Matriz Meiji&rdquo;,
        designa o repertório de saberes técnicos, disposições corporais e
        arranjos espaciais transmitidos no interior do núcleo familiar e
        mobilizados na organização da olaria. A pesquisa articula metodologias
        de análise de cultura material, história oral e estudo do espaço
        doméstico, tendo como fontes a coleção cerâmica da família sob a guarda
        do Museu Paulista da USP, depoimentos de membros da família e
        documentação relativa à trajetória migratória e produtiva do grupo.
      </>
    ),
  },
  {
    id: "colecao-kojima",
    periodo: "2025 – 2026",
    etiquetas: ["Situação: Concluído"],
    titulo: <>Pesquisa e catalogação da coleção cerâmica da família Kojima</>,
    campos: [
      {
        rotulo: "Instituição",
        valor: <>Universidade de São Paulo (USP)</>,
      },
      {
        rotulo: "Orientação",
        valor: <>Profa. Dra. Vânia Carneiro de Carvalho</>,
      },
      {
        rotulo: "Vínculo",
        valor: (
          <>
            <a
              href="https://museudoipiranga.org.br/"
              target="_blank"
              rel="noopener noreferrer"
              className={L}
            >
              Museu Paulista (Museu do Ipiranga) da Universidade de São Paulo
            </a>{" "}
            /{" "}
            <a
              href="https://sites.usp.br/gema/"
              target="_blank"
              rel="noopener noreferrer"
              className={L}
            >
              GEMA
            </a>
          </>
        ),
      },
    ],
    texto: (
      <>
        Análise e catalogação da produção cerâmica da família Kojima, imigrantes
        japoneses do período Pós-Guerra estabelecidos na Grande São Paulo. A
        pesquisa debruçou-se sobre a coleção de artefatos da família sob a
        guarda do Museu Paulista da Universidade de São Paulo, compreendendo o
        levantamento, a classificação tipológica e o registro de metadados de 55
        peças cerâmicas em planilha institucional padronizada. O trabalho de
        catalogação foi acompanhado de pesquisa documental e de história oral
        junto a membros da família, com destaque para entrevista realizada com
        um membro da família (março de 2025), que permitiu a reconstituição de
        etapas do processo produtivo e da trajetória de instalação da olaria
        familiar em Mauá, SP. Os resultados constituem a base empírica para o
        projeto de mestrado em desenvolvimento no PPGHS-USP.
      </>
    ),
  },
  {
    id: "orientalismo",
    periodo: "2022 – 2024",
    etiquetas: ["Situação: Concluído"],
    titulo: (
      <>Orientalismo no Oriente: Hatshepsut, Egito Antigo e gênero nos mangás</>
    ),
    campos: [
      {
        rotulo: "Instituição",
        valor: <>Universidade de São Paulo (USP)</>,
      },
      {
        rotulo: "Departamento",
        valor: (
          <>
            Departamento de História da Faculdade de Filosofia, Letras e
            Ciências Humanas (FFLCH/USP)
          </>
        ),
      },
      {
        rotulo: "Orientação",
        valor: <>Profa. Dra. Thaís Rocha</>,
      },
      {
        rotulo: "Vínculo",
        valor: (
          <>
            <a
              href="https://laop.fflch.usp.br"
              target="_blank"
              rel="noopener noreferrer"
              className={L}
            >
              Laboratório do Antigo Oriente Próximo (LAOP)
            </a>
          </>
        ),
      },
    ],
    texto: (
      <>
        Pesquisa sobre as representações do Egito Antigo, e em especial da faraó
        Hatshepsut, em mangás japoneses. Ao examinar como a imagem de uma faraó
        mulher é construída por meio de tecnologias de gênero, da agência dos
        artefatos e de um orientalismo deslocado, isto é, um olhar sobre o
        &ldquo;Oriente&rdquo; produzido a partir do Japão e não da Europa, a
        investigação toma o mangá como mediador de uma modernidade japonesa que
        se pensa em relação ao Ocidente e a outros &ldquo;Orientes&rdquo;.
        Inscrita nos estudos de recepção da Antiguidade, a pesquisa ampliou o
        interesse por cultura material, gênero e pelo lugar do Japão moderno no
        mundo, eixos que orientam o projeto de mestrado sobre a matriz Meiji e a
        domesticidade nipo-brasileira.
      </>
    ),
  },
];

export const publicacoes: { subtitulo: string; itens: Entrada[] }[] = [
  {
    subtitulo: "Publicados",
    itens: [
      {
        id: "trabalho-final-fantasy-tactics",
        periodo: "2026",
        etiquetas: ["Artigo", "Internacional"],
        texto: (
          <>
            CASTRO, Pedro Vinícius de.{" "}
            <strong>
              &ldquo;A vontade de resistir está em suas mãos&rdquo;:
              neomedievalismo japonês, agência material e capitalismo tardio em
              Final Fantasy Tactics.
            </strong>{" "}
            Neomedieval, Madri, n. 6, p. 161-205, 2026. DOI:{" "}
            <a
              href="https://doi.org/10.33732/nmv.6.219"
              target="_blank"
              rel="noopener noreferrer"
              className={L}
            >
              10.33732/nmv.6.219
            </a>
            .
          </>
        ),
      },
    ],
  },
  {
    subtitulo: "No prelo",
    itens: [
      {
        id: "trabalho-vinland-saga",
        periodo: "2026",
        etiquetas: ["Capítulo de livro"],
        texto: (
          <>
            CASTRO, Pedro Vinícius de.{" "}
            <strong>
              O mangá que virou espelho: como Vinland Saga ressignifica a Idade
              Média europeia para refletir sobre o Japão.
            </strong>{" "}
            In: CRISTINA, Maria; DALLAQUA, Matheus; SILVA, Pedro de Oliveira e;
            COGHETTO, Vitor Eduardo; LOPES, Ana Vitória (orgs.). Medievalismos
            em imagens e outras mídias. São Paulo: FFLCH/USP, 2026. (Coleção
            Primeiros olhares). (previsão: dez. 2026)
          </>
        ),
      },
    ],
  },
  {
    subtitulo: "Sob avaliação",
    itens: [
      {
        id: "trabalho-hatshepsut",
        periodo: "",
        etiquetas: ["Artigo"],
        texto: (
          <>
            CASTRO, Pedro Vinícius de.{" "}
            <strong>
              Hatshepsut, a faraó fabricada: agência dos artefatos, tecnologias
              de gênero e orientalismo deslocado no mangá Aoi Horus no Hitomi
              (碧いホルスの瞳).
            </strong>{" "}
            Revista do Museu de Arqueologia e Etnologia. São Paulo: MAE-USP.
          </>
        ),
      },
    ],
  },
];

export const producaoTecnica: Entrada[] = [
  {
    periodo: "2024",
    texto: (
      <>
        <a
          href="https://revistas.usp.br/africa/pt_BR/issue/view/13308"
          target="_blank"
          rel="noopener noreferrer"
          className={L}
        >
          CASTRO, Pedro Vinícius de. Revista África, n. 45. Centro de Estudos
          Africanos da USP, 2024.
        </a>{" "}
        Editoração.
      </>
    ),
  },
  {
    periodo: "2024",
    texto: (
      <>
        CASTRO, Pedro Vinícius de. Revista África, n. 44. Centro de Estudos
        Africanos da USP, 2024. Editoração.
      </>
    ),
  },
  {
    periodo: "2023",
    texto: (
      <>
        <a
          href="https://www.ees.ac.uk/resource/being-egyptian.html"
          target="_blank"
          rel="noopener noreferrer"
          className={L}
        >
          CASTRO, Pedro Vinícius de. Edição audiovisual do projeto{" "}
          <em>Being Egyptian — The Egyptian House</em>. Egypt Exploration
          Society, 2023.
        </a>
      </>
    ),
  },
  {
    periodo: "2022",
    texto: (
      <>
        <a href="#historiae" className={L}>
          CASTRO, Pedro Vinícius de. <em>Historiae</em>: podcast de divulgação
          em história pública. 2022.
        </a>
      </>
    ),
  },
];

export const grupos: Entrada[] = [
  {
    id: "gema",
    periodo: "2025 – Atual",
    logo: "/logos/gema.png",
    titulo: (
      <>
        <a
          href="https://sites.usp.br/gema/"
          target="_blank"
          rel="noopener noreferrer"
          className={L}
        >
          GEMA
        </a>{" "}
        (Grupo de Pesquisa Espaço Doméstico, Corpo e Materialidades)
      </>
    ),
    texto: (
      <>
        O Grupo de Pesquisa Espaço Doméstico, Corpo e Materialidades (GEMA),
        coordenado pela Profa. Dra. Vânia Carneiro de Carvalho junto à Faculdade
        de Arquitetura e Urbanismo (FAU-USP) e ao Museu Paulista da Universidade
        de São Paulo (Museu do Ipiranga), tem o objetivo de aprofundar
        discussões teórico-metodológicas ligadas às relações entre o ambiente
        das casas, o corpo e os artefatos com a construção e as transformações
        da sociedade brasileira dos séculos XIX e XX. A partir do entendimento
        de que as materialidades têm capacidade agenciadora no mundo social, o
        grupo busca compreender as trajetórias biográficas dos objetos de
        decoração, de moda e de trabalho doméstico, em suas interações com
        questões de gênero e práticas cotidianas.
      </>
    ),
  },
  {
    id: "nejap",
    periodo: "2024 – Atual",
    logo: "/logos/nejap.png",
    titulo: (
      <>
        <a
          href="https://nejap.paginas.ufsc.br"
          target="_blank"
          rel="noopener noreferrer"
          className={L}
        >
          NEJAP
        </a>{" "}
        (Núcleo de Estudos Japoneses)
      </>
    ),
    texto: (
      <>
        Atuação como membro do NEJAP (Núcleo de Estudos Japoneses), grupo de
        pesquisa e extensão da Universidade Federal de Santa Catarina (UFSC)
        dedicado a estudos japoneses e asiáticos em perspectiva
        interdisciplinar. O núcleo promove colóquios, cursos de extensão e
        ciclos de leitura voltados à história, à literatura, às artes e à
        cultura do Japão. A participação no grupo articula-se à pesquisa de
        mestrado em desenvolvimento sobre a imigração japonesa e a cultura
        material nikkei em São Paulo, contribuindo para o diálogo entre os
        campos de estudos japoneses e história social no Brasil.
      </>
    ),
  },
  {
    id: "laop",
    periodo: "2022 – 2025",
    logo: "/logos/laop.png",
    titulo: (
      <>
        Laboratório do Antigo Oriente Próximo (
        <a
          href="https://laop.fflch.usp.br"
          target="_blank"
          rel="noopener noreferrer"
          className={L}
        >
          LAOP
        </a>
        )
      </>
    ),
    texto: (
      <>
        Atuação como integrante do Laboratório do Antigo Oriente Próximo
        (LAOP-USP), núcleo interdisciplinar vinculado ao Departamento de
        História da Universidade de São Paulo dedicado ao estudo das sociedades
        antigas da Mesopotâmia, Egito, Anatólia e região Siro-Palestina. A
        participação no laboratório esteve vinculada à pesquisa de Iniciação
        Científica sobre as representações do Egito Antigo na cultura pop
        japonesa e incluiu a contribuição para a organização do III Colóquio
        Internacional do Antigo Egito e Oriente Próximo (USP, 2023), bem como a
        participação em seminários de Egiptologia e eventos do grupo.
      </>
    ),
  },
];

export const divulgacao: Entrada[] = [
  {
    id: "historiae",
    periodo: "2022 – presente",
    etiquetas: ["Produção intermitente — novos episódios em desenvolvimento"],
    titulo: <>Historiae: podcast de divulgação em história pública</>,
    texto: (
      <>
        Podcast de divulgação histórica com enfoque em História Pública. A
        produção técnica inclui planejamento, roteirização, edição e divulgação
        de temas históricos com base em bibliografia especializada para o
        público geral. Produção solo: pesquisa, roteiro, narração e edição de
        áudio.
      </>
    ),
  },
  {
    id: "being-egyptian",
    periodo: "2022 – 2023",
    etiquetas: ["Situação: Concluído"],
    titulo: (
      <>
        <a
          href="https://www.ees.ac.uk/resource/being-egyptian.html"
          target="_blank"
          rel="noopener noreferrer"
          className={L}
        >
          Being Egyptian
        </a>
      </>
    ),
    texto: (
      <>
        Produção e edição de material audiovisual de divulgação científica no
        âmbito do projeto internacional Being Egyptian, organizado pela Egypt
        Exploration Society (EES), instituição britânica dedicada à pesquisa do
        Antigo Egito desde 1882. O projeto centrou-se na investigação e
        comunicação pública sobre o espaço doméstico no Egito antigo, abordando
        a casa egípcia como lugar de práticas cotidianas, organização familiar e
        cultura material. O trabalho envolveu a elaboração de narrativas
        audiovisuais voltadas à mediação entre a pesquisa historiográfica
        recente e públicos ampliados. A atuação no projeto se deu em diálogo com
        a pesquisa de Iniciação Científica então em desenvolvimento pelo
        integrante, intitulada "Orientalismo no Oriente: representações do Egito
        Antigo na cultura pop japonesa" (2022–2024), e antecipa, no plano
        temático, o interesse pelo espaço doméstico como objeto de análise
        histórica que orienta seu projeto de mestrado em curso sobre a casa e a
        produção cerâmica da família Kojima, imigrantes japoneses no estado de
        São Paulo.
      </>
    ),
  },
];

export const podcast = {
  episodios: [
    "https://open.spotify.com/embed/episode/7hZY1vh4f8d0YMgYOdUVZU?utm_source=generator",
    "https://open.spotify.com/embed/episode/3oiCxScQ08snQZ71a0DFKN?utm_source=generator",
  ],
  programa: "https://open.spotify.com/show/3TCZvfeu66ZUDczxvF3PS0",
};
