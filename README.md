# A.M.D Diesel — Landing page

Landing page institucional em Next.js, TypeScript e Tailwind CSS.

## Rodar localmente
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Configuração comercial
Edite `lib/site-config.ts` para alterar as regiões e serviços. Configure domínio, WhatsApp e e-mail em variáveis `NEXT_PUBLIC_*`. O número de WhatsApp deve conter código do país e DDD, apenas dígitos.

O formulário monta a mensagem e encaminha para o WhatsApp quando o número estiver configurado. Sem número, apresenta orientação para configurar o canal — nenhum contato fictício é exibido.

## Imagens
As fotos ilustrativas atuais usam imagens remotas e devem ser substituídas pelas fotos reais autorizadas da empresa antes da publicação. O mapa mostra Curitiba e região sem marcar endereço comercial.

## Publicação
Compatível com Vercel. Defina `NEXT_PUBLIC_SITE_URL` com o domínio final antes de publicar para canonical, Open Graph, sitemap e JSON-LD.