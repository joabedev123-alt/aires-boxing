# AIRES BOXING

Site institucional em três idiomas (inglês em `/`, espanhol em `/es`, português do Brasil em `/pt`) do projeto de boxe do Coach Claudio Aires, em Sandy, Utah.

## Tecnologias
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, next-intl, React Hook Form + Zod, Bootstrap Icons (embutidos em SVG), Next Image. Animações em CSS.

## Instalação e uso
Requer Node.js 20.9 ou superior.

    npm install
    cp .env.example .env.local
    npm run dev                      # http://localhost:3000
    npm run build && npm start       # produção
    npm run lint
    npm run typecheck
    npm run test:e2e                 # com o site rodando; usa o Chrome instalado

## Estrutura
    imagens/          originais do cliente (só na máquina local, fora do Git; nunca alterados)
    public/images/    versões recortadas e otimizadas
    messages/         todo o texto (en.json, es.json)
    scripts/          imagens, ícones, checagem de traduções, teste e2e
    src/app/[locale]  páginas          src/app/api    formulários
    src/components    interface        src/config     contato, endereço, fotos
    docs/             pendências, imagens, publicação

## Variáveis de ambiente
| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domínio definitivo (canonical, sitemap, Open Graph). **Obrigatória em produção.** |
| `EMAIL_API_KEY`, `EMAIL_FROM`, `CONTACT_EMAIL` | Envio dos formulários via Resend |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Opcional: URL de incorporação do Google Maps |
| `NEXT_PUBLIC_GTM_ID` | Opcional: Google Tag Manager |

Depois de mudar qualquer variável, rode o build novamente (as páginas são estáticas).

## Formulários
1. Crie uma conta em resend.com e verifique um domínio remetente.
2. Preencha `EMAIL_API_KEY`, `EMAIL_FROM` (endereço do domínio verificado) e `CONTACT_EMAIL` (quem recebe).
3. Faça o build e envie um teste real.

Sem isso, o site avisa que o envio on-line está indisponível e oferece telefone e e-mail; nada é simulado.
Há validação no cliente e no servidor, honeypot e limite de 5 envios por IP a cada 10 minutos (em memória, por instância).

## Mapas
O mapa carrega só quando o visitante clica. Endereço e links ficam em `src/config/site.ts`.

## Idiomas e conteúdo
Edite `messages/en.json`, `messages/es.json` e `messages/pt.json` com as mesmas chaves (`node scripts/check-messages.mjs` confere).
Telefone, e-mail e endereço ficam em `src/config/site.ts`. O endereço também aparece no texto do FAQ e da página da academia nos dois arquivos de idioma.

## Fotografias
Adicione o recorte em `scripts/optimize-images.mjs`, rode `npm run images`, registre em `src/config/assets.ts`
e escreva `alt` e `caption` em `photos` nos dois idiomas. A galeria oculta categorias sem fotos.

## Conversões
Eventos em `window.dataLayer`: `click_call`, `click_sms`, `click_email`, `click_google_maps`, `click_apple_maps`,
`copy_address`, `start_training_click`, `contact_form_submit`, `partnership_form_submit`, `language_change`.
Sem dados pessoais. O envio de formulário só é registrado após sucesso real.

Publicação: veja `docs/deployment.md`. Pendências do cliente: `docs/content-confirmation.md`.

## Problemas de instalação
Rode apenas um `npm install` por vez nesta pasta. Se algum módulo aparecer corrompido ou a instalação travar
no `@swc/core`, apague `node_modules` e use `npm ci --ignore-scripts`.
