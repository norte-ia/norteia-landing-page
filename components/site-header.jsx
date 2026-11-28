"use client";

import { useEffect, useRef, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("click", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function closeNavigation() {
    setIsOpen(false);
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container nav-wrap">
        <a className="brand" href="#inicio" aria-label="Norte IA — início">
          <img
            src={`${basePath}/assets/norte-ia-logo.png`}
            alt="Norte IA — Consultoria em IA e automação"
            width="250"
            height="92"
          />
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="navigation"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span></span><span></span>
        </button>

        <nav
          className={`navigation${isOpen ? " is-open" : ""}`}
          id="navigation"
          aria-label="Navegação principal"
        >
          <a href="#solucoes" onClick={closeNavigation}>Soluções</a>
          <a href="#aplicacoes" onClick={closeNavigation}>Aplicações</a>
          <a href="#metodo" onClick={closeNavigation}>Como trabalhamos</a>
          <a className="button button-small button-dark" href="#contato" onClick={closeNavigation}>
            Vamos conversar
          </a>
        </nav>
      </div>
    </header>
  );
}
