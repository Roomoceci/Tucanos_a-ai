# Tucanos Açaí

Landing page da Tucanos Açaí, com catálogo profissional de produtos alimentícios do Norte do Pará e atendimento pelo WhatsApp no Santinho, Florianópolis.

## Tecnologias

- Next.js 16 e React 19
- TypeScript
- Tailwind CSS 4

## Pré-requisitos

- Node.js 20.9 ou superior
- npm

## Desenvolvimento

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Verificações antes do envio

```bash
npm run lint
npm run build
```

## Imagens

As imagens usadas pelo site estão em `public/`. As versões `.webp` são exibidas na página; os PNGs são os arquivos-fonte. Após substituir um PNG, gere novamente as versões otimizadas com:

```bash
npm run optimize:images
```

## Segurança e publicação

- Arquivos `.env*`, dependências e a saída de build já são ignorados pelo Git.
- Não inclua tokens, senhas, chaves ou dados pessoais em commits.
- Antes de publicar, execute `npm audit` e mantenha as dependências corrigidas.
- O projeto pode ser publicado em qualquer serviço com suporte a Node.js executando `npm run build` e `npm run start`.
