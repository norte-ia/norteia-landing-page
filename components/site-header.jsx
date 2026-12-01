"use client";

import { useEffect, useRef, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function SiteHeader({ isAboutPage = false }) {
  const home = isAboutPage ? `${basePath}/` : "";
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
        <a className="brand" href={`${home}#inicio`} aria-label="Norte IA — início">
          <img
            src={`${basePath}/assets/norte-ia-logo.webp`}
            alt="Norte IA"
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
          <a href={`${home}#agentes`} onClick={closeNavigation}>Agentes</a>
          <a href={`${home}#aplicacoes`} onClick={closeNavigation}>Aplicações</a>
          <a href={`${home}#cases`} onClick={closeNavigation}>Cases</a>
          <a href={`${home}#perguntas`} onClick={closeNavigation}>Perguntas</a>
          <a
            href={`${basePath}/quem-somos/`}
            aria-current={isAboutPage ? "page" : undefined}
            onClick={closeNavigation}
          >
            Quem somos nós
          </a>
          <a className="button button-small" href={`${home}#contato`} onClick={closeNavigation}>
            Fale com a gente <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
