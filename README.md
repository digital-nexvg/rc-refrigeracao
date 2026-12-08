# RC Refrigeração

Landing page institucional em React, TypeScript, Vite e Tailwind CSS.

## Desenvolvimento

Execute `npm install` e depois `npm run dev`. Para validar a versão de produção, execute `npm run build` e `npm run preview`.

## Configuração antes da publicação

Copie `.env.example` para `.env.local` e configure:

- `VITE_WHATSAPP_NUMBER`: número real do WhatsApp com código do país e DDD, apenas dígitos. Sem um número válido, os botões exibem um aviso em vez de abrir uma conversa incorreta.
- `VITE_SITE_URL`: URL pública final do site, incluindo `https://`. O build gera `sitemap.xml`, inclui sua localização no `robots.txt` e adiciona URL canônica e metadados Open Graph somente quando esta variável está configurada. Não publique sem configurá-la.
- `VITE_GTM_ID`: opcional, identificador do contêiner no formato `GTM-XXXXXXX`. Configure no GTM uma conversão do Google Ads para o evento `whatsapp_click`, que inclui os parâmetros `contact_location` e `contact_intent` (`venda`, `manutencao` ou `geral`). Os cliques são enviados à `dataLayer` quando um número válido está configurado. Botões específicos de venda e manutenção abrem mensagens adequadas a cada assunto; os contatos gerais usam uma mensagem neutra.

As variáveis são incorporadas no build; gere-o novamente após qualquer alteração. Configure o consentimento e as tags de publicidade no GTM conforme a política de privacidade aplicável.

## Publicação no GitHub Pages

Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions** como fonte. O workflow publica a versão compilada em `https://digital-nexvg.github.io/rc-refrigeracao/` após cada push para `main` e também pode ser iniciado manualmente na aba Actions.

Em **Settings → Secrets and variables → Actions → Variables**, crie `VITE_WHATSAPP_NUMBER` e, se necessário, `VITE_GTM_ID`. Execute novamente o workflow após alterar essas variáveis. A URL pública e o caminho do repositório estão definidos no workflow; ajuste-os se o site mudar de endereço.

Fotografias: [Caroline Minor Christensen](https://unsplash.com/photos/two-white-air-condensers-LAnc1nT9b7g), [Le Toan](https://unsplash.com/photos/a-white-room-with-a-wall-mounted-air-conditioner-TJL3TiWxwSk) e [runda choo](https://unsplash.com/photos/air-conditioner-unit-mounted-on-a-building-exterior-Fdd85z5gog4), via Unsplash; [José Andrés Pacheco Cortes](https://www.pexels.com/photo/man-repairing-an-aircon-5463580/), via Pexels.
