import { basePath } from "../lib/site";

export function SiteFooter({ homePath = "" }) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="footer-brand" href={`${homePath}#inicio`} aria-label="Norte IA, início">
          <img src={`${basePath}/assets/norte-ia-logo.webp`} alt="Norte IA" width="210" height="77" loading="lazy" />
        </a>
        <p>© {new Date().getFullYear()} Norte IA</p>
        <a className="footer-top-link" href={`${homePath}#inicio`}>Voltar ao início ↑</a>
      </div>
    </footer>
  );
}
