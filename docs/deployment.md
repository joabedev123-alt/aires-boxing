# Publicação

1. Resolver os itens "Antes de publicar" de `content-confirmation.md`.
2. Hospedagem com Node.js (ex.: Vercel, ou servidor próprio com `npm run build && npm start` atrás de HTTPS).
3. Cadastrar as variáveis de ambiente, em especial `NEXT_PUBLIC_SITE_URL` com o domínio definitivo.
4. Fazer o deploy e conferir: `/sitemap.xml`, `/robots.txt`, um envio real de cada formulário, telefone, SMS e rotas no celular.
5. Cadastrar o domínio no Google Search Console e enviar o sitemap.
6. Criar/atualizar o Perfil da Empresa no Google somente com endereço e relação com o local confirmados.

Observações:
- O limite de envios é por instância. Em ambiente serverless ele é apenas parcial; se houver abuso, usar um armazenamento compartilhado ou o firewall da hospedagem.
- O limite usa o cabeçalho `x-forwarded-for`, que precisa ser definido pelo proxy da hospedagem.
- Depois da confirmação dos dados comerciais, adicionar `LocalBusiness` em `src/components/seo/JsonLd.tsx`.
