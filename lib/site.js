const siteUrl = new URL(process.env.NORTE_IA_SITE_URL || "https://norteia.solutions/");
siteUrl.pathname = siteUrl.pathname.replace(/\/*$/, "/");

export const site = {
  name: "Norte IA",
  url: siteUrl.href,
  title: "Agentes de IA personalizados para empresas | Norte IA",
  description: "A Norte IA desenvolve agentes de IA personalizados para empresas. Conecte seus sistemas, automatize rotinas e coordene agentes e equipes no mesmo fluxo.",
};

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function siteAsset(filename) {
  return new URL(`assets/${filename}`, site.url).href;
}

export const about = {
  title: "Quem somos nós | Norte IA",
  description: "Conheça a Norte IA, consultoria em automação de processos, integração de sistemas e desenvolvimento de agentes de IA personalizados para empresas.",
  url: new URL("quem-somos/", site.url).href,
};

const socialImage = {
  url: siteAsset("fluxo-de-agentes-social.webp"),
  width: 1200,
  height: 630,
  alt: "Colagem de mãos conectando e aprovando etapas de um fluxo de trabalho.",
};

export function pageMetadata({ title, description, url }) {
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url,
      siteName: site.name,
      title,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
