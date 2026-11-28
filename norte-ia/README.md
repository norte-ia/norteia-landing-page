# Norte IA — Next.js

Landing page institucional da Norte IA migrada para Next.js com App Router. O layout responsivo original foi mantido, e a navegação móvel e o formulário agora usam componentes React.

## Requisitos

- Node.js 20.9 ou superior
- npm

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>.

## Build e publicação estática

```bash
npm run build
```

O Next.js gera o site estático em `out/`. A configuração `.openai/hosting.json` aponta para essa pasta.

## Formulário de contato

O formulário abre uma conversa no WhatsApp ou um e-mail preparado. Copie `.env.example` para `.env.local` e configure um ou ambos os canais. O WhatsApp deve conter apenas dígitos no formato código do país + DDD + número. Sem esses valores, o formulário informa que falta conectar o canal oficial. Como são variáveis `NEXT_PUBLIC_`, configure-as antes do build estático.

O projeto está em exportação estática; o formulário não envia dados para um backend.
