# Norte IA — Next.js

Landing page institucional da Norte IA sobre agentes de IA personalizados e automação de processos, feita com Next.js e exportada como site estático.

## Desenvolvimento local

Requisitos: Node.js 20.9 ou superior e npm.

```bash
npm ci
npm run dev
```

Abra <http://localhost:3000>.

## Docker

```bash
docker build -t norte-ia .
docker run --rm -p 8080:80 norte-ia
```

Abra <http://localhost:8080>. O container serve a exportação estática pelo Nginx. Para configurar os canais do formulário, passe os valores durante o build:

```bash
docker build -t norte-ia \
  --build-arg NEXT_PUBLIC_NORTE_IA_WHATSAPP=5511999999999 \
  --build-arg NEXT_PUBLIC_NORTE_IA_EMAIL=contato@exemplo.com \
  --build-arg NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX .
```

Esses valores são incorporados ao site gerado; para alterá-los, reconstrua a imagem.

## GitHub Pages

O workflow `.github/workflows/deploy.yml` compila e publica o site no GitHub Pages a cada push na branch `main`. O site é exportado para `out/` com o caminho base extraído da URL pública configurada.

No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** em **Build and deployment → Source**. O caminho base do build é extraído do caminho público configurado em `NORTE_IA_SITE_URL` (vazio quando o domínio aponta para a raiz). Depois de enviar os arquivos atualizados para `main`, acompanhe a publicação na aba **Actions**.

Opcionalmente, crie as variáveis de repositório `NORTE_IA_WHATSAPP` e `NORTE_IA_EMAIL` em **Settings → Secrets and variables → Actions → Variables**. Elas serão usadas pelo formulário no build; o WhatsApp deve conter apenas dígitos no formato código do país + DDD + número. Sem esses valores, o formulário informa que falta conectar o canal oficial.

Para ativar o Google Analytics 4, crie a variável de repositório `NEXT_PUBLIC_GA_MEASUREMENT_ID` com o ID de medição no formato `G-XXXXXXXXXX`. O site só carrega o GA4 depois que a pessoa permite cookies de análise. A conversão `generate_lead` é enviada quando o formulário prepara contato por WhatsApp ou e-mail; os campos preenchidos não são enviados ao Analytics. Sem o ID, nenhum aviso ou script do Analytics é exibido.

No Dokploy, configure `NEXT_PUBLIC_GA_MEASUREMENT_ID` em **Environment → Build Time Arguments** e faça um novo deploy. Como o site é exportado estaticamente, uma variável disponível apenas no ambiente de execução do Nginx não altera os arquivos JavaScript já gerados.

O site usa exportação estática; o formulário prepara um link para WhatsApp ou e-mail e não envia os dados para um backend.

## Endereço público e indexação

O build usa `https://norteia.solutions/` como URL canônica e fonte dos endereços usados no sitemap, no compartilhamento e nos dados estruturados. Se o endereço oficial mudar, defina `NORTE_IA_SITE_URL` antes do build. No GitHub Actions, use uma variável de repositório com esse nome. Inclua o subdiretório se ele fizer parte do endereço público.

O sitemap e o `robots.txt` são gerados no build. O `llms.txt` também é gerado na raiz usando o endereço público configurado.
