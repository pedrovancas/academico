import PaginaBiografia from "@/components/biografia/PaginaBiografia";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biografia",
  description:
    "Biografia, pesquisa, produção acadêmica, grupos e divulgação científica de Pedro Vinícius de Castro.",
  alternates: {
    canonical: "/biografia",
  },
};

export default function Biografia() {
  return <PaginaBiografia />;
}
