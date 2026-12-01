import type { Metadata } from "next";
import HomePaisagem from "@/components/home/HomePaisagem";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      {/* Dados estruturados (schema.org/Person) — ajuda o Google (e outros
          buscadores) a entender que esta é a página pessoal de um
          pesquisador, e a ligar o site aos seus perfis acadêmicos
          (Lattes, ORCID, Academia.edu). Pode contribuir para rich results
          e para o Knowledge Graph. */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Pedro Vinícius de Castro",
            alternateName: "ペドロ・ヴィニシウス・デ・カストロ",
            url: "https://pedrocas.vercel.app",
            jobTitle: "Historiador",
            description:
              "Historiador; explorando as conexões entre cultura material, migração e identidade no Japão Meiji e no Brasil.",
            email: "mailto:pedro.cas@usp.br",
            affiliation: {
              "@type": "CollegeOrUniversity",
              name: "Universidade de São Paulo (FFLCH/USP)",
              url: "https://fflch.usp.br/",
            },
            sameAs: [
              "https://lattes.cnpq.br/1970471858793746",
              "https://usp-br1.academia.edu/PedroCastro",
              "https://orcid.org/0009-0000-4556-3753",
            ],
          }),
        }}
      />

      <HomePaisagem />
    </>
  );
}
