"use client";

import { useEffect } from "react";

// Destaca o trecho apontado pelo endereço (ex.: /biografia#gema). O :target do
// CSS não basta, porque a navegação interna do Next não o atualiza.
export default function Destaque() {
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

  return null;
}
