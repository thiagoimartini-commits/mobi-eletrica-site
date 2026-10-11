# Eleva Mobi

Site responsivo para a empresa do perfil [@mobi.eletrica](https://www.instagram.com/mobi.eletrica/), que se apresenta como **Eleva Mobi**. Desenvolvido com a skill de design system indicada e referências de organização da [Loja Pace](https://lojapace.com/).

## Executar

```bash
npm ci
npm run dev
```

Site local: http://127.0.0.1:3003. Painel: http://127.0.0.1:3003/admin.

```bash
npm run typecheck
npm run build
npm run start
```

## Stack e estrutura

- Next.js App Router, TypeScript e React.
- CSS Modules, tokens completos em `styles/globals.css`, cinco temas e componentes reutilizáveis.
- GSAP com respeito a movimento reduzido e limpeza de contexto.
- Payload CMS, PostgreSQL/Neon, Vercel Blob e Brevo.
- Fontes Inter locais com licença em `public/fonts/OFL.txt`.
- Vitrine com filtros e modal nativo, calculadora, galeria, FAQ e contato pelo WhatsApp oficial.

`app/(site)` contém as páginas públicas. `app/(payload)` contém o painel e a API. Os layouts raiz separados são o padrão de integração do Payload com o Next.js. Os componentes de página ficam em `components/home`.

## Painel e serviços

O site público funciona sem credenciais. Para ativar serviços, copie `.env.example` para `.env.local` e configure:

- `DATABASE_URL`: PostgreSQL do Neon.
- `PAYLOAD_SECRET`: segredo aleatório de pelo menos 32 caracteres.
- `BLOB_READ_WRITE_TOKEN`: token do Vercel Blob.
- `BREVO_API_KEY`, `BREVO_SENDER_NAME`, `BREVO_SENDER_EMAIL`: envio de notificações; remetente verificado no Brevo.
- `NEXT_PUBLIC_SITE_URL`: domínio público definitivo.

O painel inclui artigos, mídia, contatos, destinatários, usuários e configurações globais. O WhatsApp, Instagram e localização usados na página são lidos do global `site-settings`, com atualização da página em até 60 segundos. Sem banco, a página usa os dados públicos verificados.

A biblioteca recusa uploads sem Vercel Blob e nunca grava uploads no disco. Os arquivos de imagem fornecidos com o projeto são assets estáticos, obtidos do perfil público da própria empresa.

O fluxo de formulário está preparado em `app/actions/submitForm.ts`: validação → registro no Payload → hook de notificação via Brevo → marcação de envio. O site publicado nesta versão usa contato direto no WhatsApp; não exibe um formulário sem backend configurado. Falhas de email preservam o lead e deixam `notificationSent` desmarcado.

Os artigos possuem editor Lexical, capa, campos SEO e status. A coleção e a API estão prontas; esta landing page não inclui uma seção de blog.

## Publicar na Vercel

Importe o repositório como projeto Next.js e configure as variáveis. Antes de ativar o CMS em produção, gere e aplique a migração do Payload para o banco correspondente. O schema automático está habilitado somente em desenvolvimento.

```bash
npm run generate:types
npm run generate:importmap
npx payload migrate:create
npx payload migrate
```

As credenciais não foram fornecidas nesta sessão; banco, upload e email não foram ativados ou testados contra serviços reais. Nenhum deploy público foi executado.

## Conteúdo

Dados observados e origem das imagens estão em `docs/fontes.md`. Não foram inventados preços, fichas técnicas, condições comerciais, endereço ou depoimentos. A calculadora usa premissas hipotéticas visíveis e ajustáveis, sem promessa de economia real.

## Validação

- Compilação de produção e TypeScript.
- Navegação desktop e viewport móvel de 390 px.
- Filtros, abertura de detalhes, FAQ, calculadora e menu móvel.
- Imagens carregadas, ausência de overflow horizontal e ausência de erros no console durante a revisão.
- Verificação de referências a tokens: nenhum token ausente, cor literal ou referência direta a swatches nos CSS Modules.

O favicon SVG usa valores vetoriais próprios; os componentes visuais usam os tokens do sistema.
