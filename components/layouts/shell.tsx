"use client";

import { usePathname } from "next/navigation";

// A home e a Biografia ocupam a tela inteira e trazem a própria navegação. As
// demais páginas mantêm a coluna estreita, com cabeçalho, rodapé e degradê.
const TELA_INTEIRA = ["/", "/biografia"];

export default function Shell({
  header,
  footer,
  backdrop,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  backdrop: React.ReactNode;
  children: React.ReactNode;
}) {
  if (TELA_INTEIRA.includes(usePathname())) return <main>{children}</main>;

  return (
    <div className="container mx-auto min-h-screen flex flex-col px-4 py-5 max-w-3xl">
      <div className="flex-1">
        {header}
        {children}
      </div>
      {footer}
      {backdrop}
    </div>
  );
}
