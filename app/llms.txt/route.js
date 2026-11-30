import { about, site } from "../../lib/site";

export const dynamic = "force-static";

export function GET() {
  const content = `# ${site.name}

> Consultoria em automação de processos e inteligência artificial para empresas. A Norte IA desenvolve agentes personalizados para conectar sistemas e apoiar rotinas de trabalho.

## Páginas

- [Início](${site.url}): visão geral dos agentes de IA personalizados, aplicações, método de trabalho e perguntas frequentes.
- [Quem somos](${about.url}): apresentação da Norte IA e como a consultoria conduz projetos de automação.
`;

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
