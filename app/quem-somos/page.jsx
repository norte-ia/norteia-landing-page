import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { about, basePath, pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(about);

export default function AboutPage() {
  const home = `${basePath}/`;

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <SiteHeader isAboutPage />
      <main id="conteudo">
        <section className="section about-section" aria-labelledby="about-title">
          <div className="container about-layout">
            <div>
              <p className="eyebrow">Norte IA</p>
              <h1 id="about-title">Quem somos nós</h1>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                Somos a Norte IA, uma consultoria em automação de processos e inteligência artificial
                para empresas. Conectamos as ferramentas que sua equipe já usa e desenvolvemos agentes
                de IA sob medida para o trabalho do dia a dia.
              </p>
              <p>
                Começamos conversando com quem faz o trabalho. Assim entendemos onde as informações
                se perdem, quais tarefas se repetem e quais decisões precisam ficar com a equipe.
                A partir daí, desenhamos a solução: pode ser integrar um formulário ao CRM, organizar
                solicitações ou criar agentes que colaboram no mesmo fluxo.
              </p>
              <p>
                Construímos e testamos o primeiro fluxo com a sua equipe. Combinamos quais dados
                a automação pode acessar, o que ela pode fazer e quando deve pedir revisão.
                Depois do piloto, ajustamos o processo com base no que funcionou na rotina.
              </p>
              <div className="hero-actions">
                <a className="button" href={`${home}#contato`}>Conversar com a Norte IA <span aria-hidden="true">↗</span></a>
                <a className="text-link" href={`${home}#aplicacoes`}>Ver aplicações <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter homePath={home} />
    </>
  );
}
