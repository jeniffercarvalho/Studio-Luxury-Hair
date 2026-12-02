# Studio Michelle Fonseca

Site institucional de mega hair e extensões capilares, com serviços, galeria ilustrativa, curso e contato pelo WhatsApp. Desenvolvimento e manutenção pela **SD Soluções Digitais**.

## Ambiente local

O projeto usa Next.js (App Router), React, TypeScript, Tailwind CSS e pnpm. Use Node.js 24 e a versão do pnpm indicada em `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm start
pnpm exec tsc --noEmit
pnpm audit --prod
```

Acesse `http://localhost:3000`. A compilação de produção também verifica os tipos. O site não exige banco de dados, chave de API ou variável de ambiente para funcionar localmente.

## Onde editar nos ajustes mensais

| O que mudar | Arquivo | Procure por |
|---|---|---|
| Fotos de antes e depois | `app/page.tsx` e `public/images/` | `id="resultados"` |
| Técnicas e descrições de serviços | `app/page.tsx` | `const services` |
| Descrição e técnicas do curso | `app/page.tsx` | `id="cursos"` |
| Número comercial e mensagens de cada botão | `lib/whatsapp.ts` | `const number` e `const messages` |
| Instagram, Facebook e descrição para buscadores | `lib/site.ts` | `instagramUrl`, `facebookUrl` e `description` |
| Cidade nos dados estruturados | `app/layout.tsx` | `addressLocality` |
| Foto do banner para desktop e celular | `app/gallery.css` e `public/images/` | `hero-chocolate-desktop.webp` e `hero-chocolate-mobile.webp`. Antes de trocar o nome dos arquivos, atualize também os preloads em `app/layout.tsx` e a imagem de compartilhamento em `lib/site.ts`. |
| Rodapé | `app/page.tsx` e `app/gallery.css` | `<footer>`, `.footer-inner` e `.footer-signature` |

Antes de publicar um ajuste mensal, rode `pnpm dev` para conferir no celular e no desktop, depois `pnpm build`.

## Estrutura e manutenção

- `app/page.tsx` contém os serviços, a galeria, cursos e contato. `app/globals.css` e `app/gallery.css` contêm os estilos.
- `components/` contém a navegação, as animações e o carrossel reutilizável.
- `lib/whatsapp.ts` centraliza o telefone comercial e as mensagens por seção.
- `lib/site.ts`, `app/layout.tsx`, `app/robots.ts` e `app/sitemap.ts` concentram as configurações de SEO.
- `public/images/` guarda os arquivos usados pelo site.

Para adicionar um resultado, salve a comparação em WebP na pasta de imagens e acrescente um `figure` à galeria em `app/page.tsx`. Use a mesma proporção das imagens atuais, informe as dimensões e descreva o conteúdo em `alt`. O carrossel calcula os indicadores e os limites de navegação a partir da quantidade de itens. Valide a procedência e a autorização da profissional e das pessoas retratadas. Identifique imagens ilustrativas como tal.

Os perfis oficiais do Instagram e do Facebook estão em `lib/site.ts`. A cidade informada para SEO local é Duque de Caxias, RJ. Antes de alterar o WhatsApp, confirme o número em formato internacional e teste a mensagem sem enviá-la.

## Publicação e domínio na Vercel

1. Trabalhe em branch separada e execute o build, a verificação de tipos e a auditoria das dependências.
2. Após autorização, associe o repositório ao projeto existente na Vercel e use a configuração Next.js. Guarde credenciais apenas no gerenciador de segredos. Evite vincular o snapshot local a um projeto antes de confirmar o destino.
3. Para domínio próprio, adicione o domínio ao projeto, siga os registros DNS indicados pela Vercel e confirme o HTTPS. Atualize `siteUrl` em `lib/site.ts` para o endereço público definitivo.
4. Confira a URL canônica, Open Graph, `/robots.txt` e `/sitemap.xml`. Previews da Vercel recebem instruções de não indexação.
5. No Search Console, use uma propriedade com prefixo de URL ou verifique a propriedade de domínio por DNS. Envie o sitemap após a publicação. Cadastre endereço, cidade, horários e perfis só depois da confirmação da cliente.

## Segurança e privacidade

Evite credenciais no Git, mantenha o lockfile versionado, revise dependências antes de atualizar e verifique os cabeçalhos em produção. O site encaminha mensagens ao WhatsApp mediante clique e contém Vercel Web Analytics; o ambiente também carrega fontes do Google e ícones do jsDelivr. Confirme com a cliente as responsabilidades, retenção, transparência e licenças antes da entrega comercial. Não publique dados pessoais nem fotos de clientes sem a autorização aplicável.
