import { ContactForm } from "../components/contact-form";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { basePath, site, siteAsset } from "../lib/site";

const applications = [
  {
    image: "agente-vendas-crm.webp",
    alt: "Colagem com ficha de contato e cartões ligados em sequência.",
    title: "Vendas e CRM",
    description: "Organize pedidos de orçamento, registre oportunidades no CRM e prepare o retorno para o comercial revisar.",
    steps: [
      "Recebe um pedido de orçamento pelo formulário.",
      "Consulta o histórico e registra a oportunidade no CRM.",
      "Prepara uma minuta e avisa a pessoa responsável.",
    ],
  },
  {
    image: "agente-atendimento.webp",
    alt: "Colagem de balões de conversa com uma mão direcionando uma mensagem.",
    title: "Atendimento e suporte",
    description: "Responda dúvidas com informações aprovadas e repasse casos que precisam de uma pessoa com o histórico da conversa.",
    steps: [
      "Identifica o assunto da mensagem.",
      "Consulta as instruções de atendimento da empresa.",
      "Responde ou passa o caso para a equipe com um resumo.",
    ],
  },
  {
    image: "agente-documentos.webp",
    alt: "Colagem mostrando uma pilha de documentos ao lado de uma tabela.",
    title: "Documentos e dados",
    description: "Transforme informações de PDFs e anexos em dados prontos para conferir em uma planilha ou sistema.",
    steps: [
      "Recebe um PDF e extrai os campos necessários.",
      "Compara os dados com os registros do sistema.",
      "Prepara o cadastro e destaca campos que precisam de revisão.",
    ],
  },
  {
    image: "agente-aprovacoes.webp",
    alt: "Colagem de uma mão carimbando uma etapa de aprovação.",
    title: "Aprovações internas",
    description: "Confira se uma solicitação está completa e encaminhe para quem decide, com os anexos e o contexto no mesmo lugar.",
    steps: [
      "Recebe uma solicitação de compra com o orçamento.",
      "Confere os campos e identifica quem deve aprovar.",
      "Encaminha a solicitação e registra a decisão da pessoa responsável.",
    ],
  },
  {
    image: "agente-relatorios.webp",
    alt: "Colagem com um gráfico de barras azuis e uma linha laranja.",
    title: "Relatórios e indicadores",
    description: "Reúna dados de várias fontes, destaque mudanças e entregue um resumo periódico para a equipe validar.",
    steps: [
      "Consulta as fontes no horário combinado.",
      "Compara os indicadores com o período anterior.",
      "Prepara o resumo e sinaliza dados ausentes ou divergentes.",
    ],
  },
  {
    image: "agente-conhecimento.webp",
    alt: "Colagem de uma lupa sobre fichas e um manual aberto.",
    title: "Conhecimento interno",
    description: "Ajude a equipe a encontrar políticas e manuais autorizados, com links para conferir a informação na fonte.",
    steps: [
      "Recebe uma pergunta no chat interno.",
      "Busca a resposta nas fontes que a pessoa pode acessar.",
      "Responde com links ou indica quem pode esclarecer a dúvida.",
    ],
  },
];

const conversation = [
  {
    name: "Ana",
    role: "Equipe comercial",
    initials: "A",
    message: "Conseguimos retomar a proposta da Delta?",
  },
  {
    name: "Agente comercial",
    initials: "AC",
    message: "Encontrei a proposta no CRM. Pedi ao agente de operações para conferir o prazo de entrega.",
  },
  {
    name: "Agente de operações",
    initials: "AO",
    message: "Conferi o prazo no sistema. A minuta está pronta para você revisar antes de enviar.",
  },
];

const method = [
  {
    title: "Mapeamos a rotina",
    description: "Identificamos a tarefa, as ferramentas envolvidas e o resultado que você quer acompanhar.",
  },
  {
    title: "Definimos acessos e regras",
    description: "Combinamos quais dados o agente pode consultar, o que pode fazer e quando precisa pedir revisão.",
  },
  {
    title: "Integramos e testamos",
    description: "Conectamos as ferramentas e testamos o fluxo com exemplos da operação antes de entrar em uso.",
  },
  {
    title: "Ajustamos com a equipe",
    description: "Revisamos os resultados do piloto e tratamos as exceções antes de ampliar o escopo.",
  },
];

const questions = [
  {
    question: "Qual é a diferença entre um agente de IA e um chatbot?",
    answer: "Um chatbot conversa com o usuário. Um agente de IA também pode consultar fontes e executar etapas do fluxo, como classificar um pedido ou preparar uma atualização no CRM. O que ele faz depende das ferramentas e permissões configuradas.",
  },
  {
    question: "Agentes de IA podem conversar entre si?",
    answer: "Sim. Um agente pode compartilhar contexto ou pedir uma informação a outro dentro do fluxo. Por exemplo, o agente comercial consulta o agente de operações sobre um prazo e apresenta a resposta para a equipe validar.",
  },
  {
    question: "Quais sistemas podem ser integrados aos agentes?",
    answer: "Agentes podem se conectar a CRMs, planilhas, e-mail, formulários e bases de conhecimento. A viabilidade de cada integração depende dos acessos, das APIs disponíveis e das regras da empresa.",
  },
  {
    question: "Como controlar o que um agente de IA pode fazer?",
    answer: "O projeto define quais dados o agente acessa, quais ações pode executar e quando pede aprovação. Ações como enviar propostas ou alterar registros podem passar por revisão humana.",
  },
  {
    question: "Quanto custa criar um agente de IA personalizado?",
    answer: "O preço depende do processo, das integrações e do volume de uso. O primeiro passo é mapear uma rotina concreta e estimar o escopo de um piloto.",
  },
];

const organizationId = `${site.url}#organizacao`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: site.url,
      logo: siteAsset("norte-ia-logo.webp"),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}#site`,
      name: site.name,
      url: site.url,
      inLanguage: "pt-BR",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "Service",
      "@id": `${site.url}#agentes`,
      name: "Agentes de IA personalizados para empresas",
      serviceType: "Desenvolvimento de agentes de IA e automação de processos",
      description: site.description,
      url: site.url,
      provider: { "@id": organizationId },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <SiteHeader />
      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Automação para equipes</p>
              <h1 id="hero-title">Agentes de IA <span>personalizados</span> para empresas.</h1>
              <p className="hero-description">
                A Norte IA desenvolve agentes sob medida para consultar informações, conectar
                sistemas e cuidar das etapas repetitivas do trabalho junto com a sua equipe.
              </p>
              <div className="hero-actions">
                <a className="button" href="#contato">Planejar meu primeiro agente <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="#agentes">Ver como funciona <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <figure className="hero-figure">
              <img
                className="hero-art"
                src={`${basePath}/assets/fluxo-de-agentes.webp`}
                srcSet={`${basePath}/assets/fluxo-de-agentes-mobile.webp 768w, ${basePath}/assets/fluxo-de-agentes.webp 1240w`}
                sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1296px) 48vw, 595px"
                alt="Colagem de mãos conectando cartões e aprovando uma etapa de um fluxo de trabalho."
                width="1240"
                height="827"
                fetchPriority="high"
              />
            </figure>
          </div>
        </section>

        <section className="section agents-section" id="agentes" aria-labelledby="agents-title">
          <div className="container">
            <div className="section-heading section-heading-split">
              <h2 id="agents-title">O que é um agente de IA personalizado?</h2>
              <p className="section-lead">
                É um assistente configurado para uma rotina da empresa. Ele entende pedidos,
                consulta dados autorizados e executa etapas com regras e permissões definidas pela equipe.
              </p>
            </div>
            <div className="collaboration">
              <figure className="collaboration-picture">
                <img
                  src={`${basePath}/assets/agentes-em-conversa.webp`}
                  alt="Colagem de dois agentes trocando mensagens e uma mão marcando uma delas como aprovada."
                  width="920"
                  height="690"
                  loading="lazy"
                />
              </figure>
              <section className="conversation" aria-labelledby="conversation-title">
                <header className="conversation-heading">
                  <h3 id="conversation-title">Exemplo de conversa entre pessoas e agentes</h3>
                </header>
                <ol className="conversation-messages">
                  {conversation.map(({ name, role, initials, message }) => (
                    <li className="conversation-message" key={name}>
                      <span className="chat-avatar" aria-hidden="true">{initials}</span>
                      <div>
                        <p className="chat-speaker"><strong>{name}</strong>{role && <span> · {role}</span>}</p>
                        <p>{message}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </div>
        </section>

        <section className="section applications-section" id="aplicacoes" aria-labelledby="applications-title">
          <div className="container">
            <div className="section-heading section-heading-split">
              <h2 id="applications-title">O que dá para automatizar com agentes de IA?</h2>
              <p className="section-lead">
                Agentes de IA podem classificar mensagens, preencher cadastros, preparar relatórios
                e encaminhar decisões. Veja seis exemplos de como isso funciona no dia a dia.
              </p>
            </div>
            <div className="application-grid" id="solucoes">
              {applications.map(({ image, alt, title, description, steps }) => (
                <article className="application-card" key={title}>
                  <img
                    className="application-image"
                    src={`${basePath}/assets/${image}`}
                    alt={alt}
                    width="570"
                    height="380"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="application-copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <details className="application-details" name="fluxos-de-automacao">
                      <summary>
                        <span>Ver fluxo <span className="sr-only">de {title.toLowerCase()}</span></span>
                        <span className="application-expand" aria-hidden="true"></span>
                      </summary>
                      <ol className="flow-steps">
                        {steps.map(step => <li key={step}>{step}</li>)}
                      </ol>
                    </details>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section cases-section" id="cases" aria-labelledby="cases-title">
          <div className="container">
            <h2 id="cases-title">Cases em operação</h2>
            <div className="cases-grid">
              <article className="case-card" aria-labelledby="kanban-force-title">
                <p className="eyebrow">Escritório de advocacia</p>
                <h3 id="kanban-force-title">Kanban Force</h3>
                <p>
                  O Kanban Force é um produto de gestão jurídica aplicado à rotina de um escritório
                  de advocacia. Ele reúne processos e prazos e organiza as tarefas em um quadro
                  Kanban, com responsáveis e datas visíveis para a equipe.
                </p>
                <ol className="case-workflow" aria-label="Fluxo no escritório">
                  <li>Publicação recebida</li>
                  <li>Triagem</li>
                  <li>Tarefa com responsável e data</li>
                </ol>
                <p>
                  A equipe acompanha a execução no quadro e usa a agenda para ver os próximos vencimentos.
                </p>
              </article>

              <article className="case-card" aria-labelledby="commercial-case-title">
                <p className="eyebrow">Vendas e comercial</p>
                <h3 id="commercial-case-title">Time comercial 100% agêntico</h3>
                <p>
                  Uma empresa já opera com um time de vendas formado por agentes de IA. Os agentes
                  trabalham em conjunto para conduzir a rotina comercial.
                </p>
                <a className="text-link" href="#agentes">Veja um exemplo de colaboração entre agentes <span aria-hidden="true">→</span></a>
              </article>
            </div>
          </div>
        </section>

        <section className="section method-section" id="metodo" aria-labelledby="method-title">
          <div className="container">
            <h2 id="method-title">Como criamos seu agente de IA</h2>
            <ol className="method-steps">
              {method.map(({ title, description }, index) => (
                <li className="method-step" key={title}>
                  <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section faq-section" id="perguntas" aria-labelledby="faq-title">
          <div className="container faq-layout">
            <h2 id="faq-title">Perguntas sobre agentes de IA</h2>
            <dl className="faq-list">
              {questions.map(({ question, answer }) => (
                <div className="faq-item" key={question}>
                  <dt>{question}</dt>
                  <dd>{answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section contact-section" id="contato" aria-labelledby="contact-title">
          <div className="container contact-layout">
            <div className="contact-copy">
              <h2 id="contact-title">Qual rotina seu primeiro agente pode assumir?</h2>
              <p>Conte qual tarefa toma tempo da equipe e quais ferramentas vocês usam. A partir disso, podemos desenhar um fluxo para testar.</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
