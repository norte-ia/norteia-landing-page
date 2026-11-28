# Norte IA — Next.js

Landing page institucional da Norte IA migrada para Next.js com App Router. O layout responsivo original foi mantido, e a navegação móvel e o formulário usam componentes React.

## Desenvolvimento local

Requisitos: Node.js 20.9 ou superior e npm.

```bash
npm ci
npm run dev
```

Abra <http://localhost:3000>.

## GitHub Pages

O workflow `.github/workflows/deploy.yml` compila e publica o site no GitHub Pages a cada push na branch `main`. O site é exportado para `out/` com o prefixo de caminho necessário para o repositório `lfverri/norte-ia`.

No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** em **Build and deployment → Source**. Depois de enviar os arquivos atualizados para `main`, acompanhe a publicação na aba **Actions**. A URL do projeto será <https://lfverri.github.io/norte-ia/>.

Opcionalmente, crie as variáveis de repositório `NORTE_IA_WHATSAPP` e `NORTE_IA_EMAIL` em **Settings → Secrets and variables → Actions → Variables**. Elas serão usadas pelo formulário no build; o WhatsApp deve conter apenas dígitos no formato código do país + DDD + número. Sem esses valores, o formulário informa que falta conectar o canal oficial.

O site usa exportação estática; o formulário prepara um link para WhatsApp ou e-mail e não envia os dados para um backend.
