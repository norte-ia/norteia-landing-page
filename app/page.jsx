import { ContactForm } from "../components/contact-form";
import { SiteHeader } from "../components/site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <SiteHeader />
      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-grid-bg" aria-hidden="true"></div>
          <div className="hero-glow hero-glow-one" aria-hidden="true"></div>
          <div className="hero-glow hero-glow-two" aria-hidden="true"></div>

          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-dot"></span> CONSULTORIA EM IA E AUTOMAÇÃO</p>
              <h1>Dê direção à IA do <span>seu negócio.</span></h1>
              <p className="hero-description">
                A Norte IA transforma tarefas repetitivas em fluxos inteligentes com automação,
                chatbots e agentes criados para a realidade da sua operação.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contato">Mapear uma oportunidade</a>
                <a className="text-link text-link-light" href="#solucoes">Conheça as soluções</a>
              </div>
              <div className="hero-proof" aria-label="Especialidades da Norte IA">
                <span>Automação</span>
                <i aria-hidden="true"></i>
                <span>Chatbots</span>
                <i aria-hidden="true"></i>
                <span>Agentes com escopo definido</span>
              </div>
            </div>

            <figure className="flow-card">
              <div className="flow-card-top">
                <span className="flow-label"><span className="flow-label-mark"></span> UM FLUXO EM AÇÃO</span>
                <span className="flow-status"><span></span> Exemplo ilustrativo</span>
              </div>

              <div className="flow-message">
                <div className="message-avatar" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.8-3.3A7.5 7.5 0 1 1 20 11.5Z" />
                    <path d="M8.5 11.5h7M8.5 14.5h4" />
                  </svg>
                </div>
                <div>
                  <span className="message-caption">NOVA MENSAGEM</span>
                  <p>“Quero saber os horários disponíveis.”</p>
                </div>
              </div>

              <div className="flow-connector" aria-hidden="true"><span></span></div>

              <div className="flow-engine">
                <div className="engine-mark" aria-hidden="true">
                  <span className="engine-n">N</span>
                  <span className="engine-needle"></span>
                  <span className="engine-ring"></span>
                </div>
                <div className="engine-copy">
                  <span className="message-caption">NORTE IA</span>
                  <strong>Entende o contexto</strong>
                  <span>Segue as regras definidas com a equipe</span>
                </div>
                <span className="engine-pulse" aria-hidden="true"></span>
              </div>

              <div className="flow-connector flow-connector-split" aria-hidden="true"><span></span></div>

              <div className="flow-results">
                <div className="flow-result">
                  <span className="result-icon result-icon-blue" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none"><path d="m5 12 4.5 4.5L19 7" /></svg>
                  </span>
                  <span><strong>Responde</strong><small>com informação aprovada</small></span>
                </div>
                <div className="flow-result">
                  <span className="result-icon result-icon-violet" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13H4V6a1 1 0 0 1 1-1Z" /><path d="m9 14 2 2 4-4" /></svg>
                  </span>
                  <span><strong>Encaminha</strong><small>para o próximo passo</small></span>
                </div>
              </div>

              <figcaption>Um exemplo de como um atendimento pode seguir com mais clareza e menos etapas manuais.</figcaption>
            </figure>
          </div>

          <div className="hero-bottom-line" aria-hidden="true"></div>
        </section>

        <section className="intro-band" aria-label="Posicionamento da Norte IA">
          <div className="container intro-band-inner">
            <span className="intro-symbol" aria-hidden="true">N</span>
            <p><strong>Seu time de IA,</strong> da estratégia à operação.</p>
            <span className="intro-band-note">Tecnologia com contexto. Pessoas no controle.</span>
          </div>
        </section>

        <section className="section solutions-section" id="solucoes">
          <div className="container">
            <div className="section-heading section-heading-split">
              <div>
                <p className="eyebrow"><span className="eyebrow-dot"></span> O QUE PODEMOS CONSTRUIR</p>
                <h2>IA aplicada a processos que <span>movem</span> o negócio.</h2>
              </div>
              <p className="section-lead">
                Cada empresa tem rotinas próprias. A solução começa entendendo o processo,
                as pessoas envolvidas e o resultado que precisa melhorar.
              </p>
            </div>

            <div className="solution-list">
              <article className="solution-row">
                <div className="solution-icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none"><path d="M26 15.5a10 10 0 0 1-10 10H8l2.3-4.3A10 10 0 1 1 26 15.5Z" /><path d="M12 14h8M12 18h5" /></svg>
                </div>
                <div className="solution-title"><span className="solution-index">01</span><h3>Atendimento inteligente</h3></div>
                <p>Responda dúvidas frequentes, organize solicitações e encaminhe cada conversa para a pessoa certa.</p>
                <span className="solution-detail">Chatbots · triagem · atendimento</span>
              </article>

              <article className="solution-row">
                <div className="solution-icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none"><path d="M7 9h8v8H7zM17 17h8v8h-8z" /><path d="M15 13h4a2 2 0 0 1 2 2v2M11 17v4a2 2 0 0 0 2 2h4" /><path d="m12 12 2 2 4-4" /></svg>
                </div>
                <div className="solution-title"><span className="solution-index">02</span><h3>Automação de processos</h3></div>
                <p>Conecte etapas repetitivas entre ferramentas e reduza o trabalho manual na rotina da equipe.</p>
                <span className="solution-detail">Fluxos · integrações · rotinas</span>
              </article>

              <article className="solution-row">
                <div className="solution-icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none"><path d="M16 4v5M16 23v5M4 16h5M23 16h5M7.5 7.5l3.5 3.5M21 21l3.5 3.5M24.5 7.5 21 11M11 21l-3.5 3.5" /><circle cx="16" cy="16" r="6" /><circle cx="16" cy="16" r="2" /></svg>
                </div>
                <div className="solution-title"><span className="solution-index">03</span><h3>Agentes com escopo definido</h3></div>
                <p>Crie agentes para executar tarefas permitidas, consultar fontes aprovadas e pedir ajuda quando necessário.</p>
                <span className="solution-detail">Agentes · regras · supervisão</span>
              </article>

              <article className="solution-row">
                <div className="solution-icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none"><circle cx="8" cy="16" r="3" /><circle cx="24" cy="8" r="3" /><circle cx="24" cy="24" r="3" /><path d="m11 15 10-6M11 17l10 6" /></svg>
                </div>
                <div className="solution-title"><span className="solution-index">04</span><h3>Integração entre sistemas</h3></div>
                <p>Faça informações circularem entre canais e sistemas para dar continuidade ao processo de ponta a ponta.</p>
                <span className="solution-detail">APIs · dados · ferramentas</span>
              </article>
            </div>
          </div>
        </section>

        <section className="section applications-section" id="aplicacoes">
          <div className="container">
            <div className="section-heading section-heading-centered">
              <p className="eyebrow"><span className="eyebrow-dot"></span> EXEMPLOS DE APLICAÇÃO</p>
              <h2>Começamos pelo desafio.<br /><span>Depois escolhemos a tecnologia.</span></h2>
              <p className="section-lead">
                Estes são exemplos de fluxos que podem ser desenhados junto com cada negócio.
                O escopo final depende dos sistemas, das regras e das necessidades da equipe.
              </p>
            </div>

            <div className="application-grid">
              <article className="application-card application-card-clinic">
                <div className="application-topline">
                  <span className="application-symbol" aria-hidden="true">
                    <svg viewBox="0 0 32 32" fill="none"><path d="M16 6v20M6 16h20" /><circle cx="16" cy="16" r="12" /></svg>
                  </span>
                  <span className="application-type">ATENDIMENTO E AGENDA</span>
                </div>
                <h3>Clínicas de estética</h3>
                <p>Ajude a equipe a organizar o primeiro contato e o caminho até o agendamento.</p>
                <ul>
                  <li>Responder dúvidas administrativas com informações aprovadas</li>
                  <li>Direcionar pedidos de horário para a agenda ou recepção</li>
                  <li>Automatizar confirmações e lembretes definidos pela clínica</li>
                </ul>
                <span className="application-footer">A equipe assume dúvidas clínicas e situações fora do fluxo.</span>
              </article>

              <article className="application-card application-card-legal">
                <div className="application-topline">
                  <span className="application-symbol" aria-hidden="true">
                    <svg viewBox="0 0 32 32" fill="none"><path d="M16 5v22M8 10h16M10 10l-5 9h10l-5-9ZM22 10l-5 9h10l-5-9ZM10 27h12" /></svg>
                  </span>
                  <span className="application-type">ORGANIZAÇÃO E TRIAGEM</span>
                </div>
                <h3>Escritórios jurídicos</h3>
                <p>Reduza tarefas administrativas e facilite o acesso a informações internas.</p>
                <ul>
                  <li>Organizar informações iniciais e encaminhar contatos</li>
                  <li>Classificar documentos e localizar dados importantes</li>
                  <li>Pesquisar modelos e materiais internos aprovados</li>
                </ul>
                <span className="application-footer">Análises e comunicações jurídicas permanecem sob revisão do advogado.</span>
              </article>

              <article className="application-card application-card-operations">
                <div className="application-topline">
                  <span className="application-symbol" aria-hidden="true">
                    <svg viewBox="0 0 32 32" fill="none"><path d="M6 8h20v16H6zM10 13h12M10 17h7M10 21h9" /><path d="M11 5v3M21 5v3" /></svg>
                  </span>
                  <span className="application-type">ROTINAS INTERNAS</span>
                </div>
                <h3>Equipes administrativas e comerciais</h3>
                <p>Automatize tarefas recorrentes que dependem de copiar, conferir ou encaminhar informações.</p>
                <ul>
                  <li>Resumir solicitações e gerar registros organizados</li>
                  <li>Acionar etapas seguintes conforme regras do processo</li>
                  <li>Preparar respostas e relatórios para validação da equipe</li>
                </ul>
                <span className="application-footer">Cada automação é adaptada ao fluxo e às ferramentas existentes.</span>
              </article>
            </div>
            <p className="examples-note"><span aria-hidden="true">i</span> Exemplos ilustrativos — não representam projetos ou clientes já atendidos.</p>
          </div>
        </section>

        <section className="method-section" id="metodo">
          <div className="container method-layout">
            <div className="method-intro">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-dot"></span> COMO TRABALHAMOS</p>
              <h2>Um caminho claro, do processo à <span>solução.</span></h2>
              <p>
                Antes de automatizar, entendemos o que acontece hoje. Assim, a tecnologia entra
                com uma função definida e as pessoas sabem quando revisar ou assumir.
              </p>
              <a className="text-link text-link-light" href="#contato">Converse com a Norte IA</a>
            </div>

            <div className="method-steps">
              <article className="method-step">
                <span className="step-number">01</span>
                <div><h3>Entender</h3><p>Mapeamos a rotina, as exceções e o ponto que mais consome tempo.</p></div>
                <span className="step-line" aria-hidden="true"></span>
              </article>
              <article className="method-step">
                <span className="step-number">02</span>
                <div><h3>Definir o escopo</h3><p>Combinamos o que a solução pode fazer, quais dados usa e quando chama uma pessoa.</p></div>
                <span className="step-line" aria-hidden="true"></span>
              </article>
              <article className="method-step">
                <span className="step-number">03</span>
                <div><h3>Construir e integrar</h3><p>Desenvolvemos o fluxo e conectamos as ferramentas necessárias para o processo.</p></div>
                <span className="step-line" aria-hidden="true"></span>
              </article>
              <article className="method-step">
                <span className="step-number">04</span>
                <div><h3>Acompanhar</h3><p>Observamos o uso, ajustamos as regras e evoluímos a solução com a equipe.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="principles-section">
          <div className="container principles-layout">
            <div>
              <p className="eyebrow"><span className="eyebrow-dot"></span> IA COM DIREÇÃO</p>
              <h2>Automatizar com clareza também é saber <span>quando parar.</span></h2>
            </div>
            <div className="principles-copy">
              <p>
                Uma boa solução conhece seus limites. Por isso, cada fluxo é pensado com regras,
                fontes de informação e caminhos de revisão definidos desde o início.
              </p>
              <div className="principle-points">
                <span><i aria-hidden="true"></i> Escopo e permissões explícitos</span>
                <span><i aria-hidden="true"></i> Revisão humana nos pontos críticos</span>
                <span><i aria-hidden="true"></i> Integrações adequadas ao processo</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-dot"></span> PRÓXIMO PASSO</p>
              <h2>Qual processo da sua empresa merece <span>um novo caminho?</span></h2>
              <p>
                Conte um pouco sobre a rotina que você gostaria de melhorar. A conversa começa
                entendendo o desafio — sem precisar chegar com a solução pronta.
              </p>
              <div className="contact-aside">
                <span className="contact-aside-mark" aria-hidden="true">N</span>
                <span>Seu time de IA, da estratégia à operação.</span>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-main">
          <a className="footer-brand" href="#inicio" aria-label="Voltar ao início">
            <img src={`${basePath}/assets/norte-ia-logo.png`} alt="Norte IA" width="210" height="77" />
          </a>
          <p>Inteligência artificial e automação com direção.</p>
          <a className="footer-top-link" href="#inicio">Voltar ao início</a>
        </div>
        <div className="container footer-bottom">
          <span>© <span>{currentYear}</span> Norte IA</span>
          <span>Consultoria em IA e automação</span>
        </div>
      </footer>
    </>
  );
}
