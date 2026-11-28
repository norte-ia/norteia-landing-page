import "./globals.css";

export const metadata = {
  title: "Norte IA | Consultoria em IA e Automação",
  description:
    "A Norte IA transforma processos de negócio com inteligência artificial, automação, chatbots e agentes com escopo definido.",
};

export const viewport = {
  themeColor: "#07152b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
