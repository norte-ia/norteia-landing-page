import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { about, basePath, pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(about);

const services = [
  {
    title: "Marketing e vendas",
    description: "Leve os contatos de campanhas e formulários ao CRM com a origem e o contexto de cada pedido. A equipe comercial recebe as informações para dar sequência.",
  },
  {
    title: "Atendimento e apoio interno",
    description: "Crie agentes que respondem com base em manuais e políticas da empresa, ajudam a localizar informações e encaminham casos que precisam de uma pessoa.",
  },
  {
    title: "Operações e gestão",
    description: "Conecte planilhas e sistemas para conferir cadastros, organizar aprovações e preparar relatórios para a equipe validar.",
  },
  {
    title: "Agentes de IA sob medida",
    description: "Dê a cada agente uma função clara. Um agente comercial pode consultar o CRM e pedir ao agente de operações que confirme um prazo antes de preparar a resposta.",
  },
];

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
                Somos a Norte IA, uma consultoria em automação e inteligência artificial para empresas.
                Criamos soluções sob medida para simplificar rotinas, conectar sistemas e devolver
                tempo à sua equipe.
              </p>
              <p>
                Começamos conversando com quem faz o trabalho. Mapeamos as tarefas repetitivas,
                escolhemos um processo para testar e implantamos o primeiro fluxo junto com a equipe.
                Em cada projeto, definimos quais dados a automação pode acessar, quais ações pode
                executar e quando deve pedir revisão.
              </p>
            </div>
          </div>
        </section>

        <section className="section about-services" aria-labelledby="services-title">
          <div className="container">
            <h2 id="services-title">O que podemos construir com sua equipe</h2>
            <ul className="about-services-grid">
              {services.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section method-section" aria-labelledby="mission-title">
          <div className="container about-layout">
            <h2 id="mission-title">Nossa missão</h2>
            <div className="about-copy">
              <p className="about-lead">
                Ajudar empresas brasileiras a crescer com operações mais simples, usando automação
                e IA para reduzir retrabalho e dar à equipe mais tempo para atender clientes e tomar decisões.
              </p>
              <div className="hero-actions">
                <a className="button" href={`${home}#contato`}>Conversar com a Norte IA <span aria-hidden="true">↗</span></a>
                <a className="text-link" href={`${home}#cases`}>Ver cases <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter homePath={home} />
    </>
  );
}
