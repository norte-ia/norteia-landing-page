import { pageMetadata, site } from "../lib/site";
import "./globals.css";

export const metadata = pageMetadata(site);

export const viewport = {
  themeColor: "#f6f1e7",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
