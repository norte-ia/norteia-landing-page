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
  --build-arg NEXT_PUBLIC_NORTE_IA_EMAIL=contato@exemplo.com .
```

Esses valores são incorporados ao site gerado; para alterá-los, reconstrua a imagem.

## GitHub Pages

O workflow `.github/workflows/deploy.yml` compila e publica o site no GitHub Pages a cada push na branch `main`. O site é exportado para `out/` com o prefixo calculado a partir do repositório que publica a página.

No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** em **Build and deployment → Source**. Depois de enviar os arquivos atualizados para `main`, acompanhe a publicação na aba **Actions**.

Opcionalmente, crie as variáveis de repositório `NORTE_IA_WHATSAPP` e `NORTE_IA_EMAIL` em **Settings → Secrets and variables → Actions → Variables**. Elas serão usadas pelo formulário no build; o WhatsApp deve conter apenas dígitos no formato código do país + DDD + número. Sem esses valores, o formulário informa que falta conectar o canal oficial.

O site usa exportação estática; o formulário prepara um link para WhatsApp ou e-mail e não envia os dados para um backend.

## Endereço público e indexação

O build usa `https://norteia.solutions/` como URL canônica e fonte dos endereços usados no sitemap, no compartilhamento e nos dados estruturados. Se o endereço oficial mudar, defina `NORTE_IA_SITE_URL` antes do build. No GitHub Actions, use uma variável de repositório com esse nome. Inclua o subdiretório se ele fizer parte do endereço público.

O sitemap é gerado em `out/sitemap.xml`. O `robots.txt` deve estar disponível na raiz do domínio público.
