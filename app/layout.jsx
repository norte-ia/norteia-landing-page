import { pageMetadata, site } from "../lib/site";
import { GoogleAnalytics } from "../components/google-analytics";
import "./globals.css";

export const metadata = pageMetadata(site);

export const viewport = {
  themeColor: "#f6f1e7",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
