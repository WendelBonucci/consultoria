# Team Lare — Consultoria Online

Site institucional de consultoria, construído com Next.js App Router, React, CSS Modules, Swiper e EmailJS.

## Desenvolvimento

```bash
npm ci
npm run dev
npm run build
npm run lint
```

Páginas: home, /contact e /privacidade. O sitemap e robots são gerados pelo App Router.

## Formulário

O envio continua usando a configuração pública existente do EmailJS. Para substituí-la, configure NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID e NEXT_PUBLIC_EMAILJS_PUBLIC_KEY na hospedagem. São identificadores públicos, não segredos. Nunca exponha chaves privadas em NEXT_PUBLIC_*.

A validação, o honeypot, o bloqueio de navegadores headless e o intervalo entre envios no SDK são proteções do cliente, não substituem proteção no servidor. Configure a lista de origens autorizadas no EmailJS, verifique o suporte a CAPTCHA e as cotas do serviço. Para proteção forte, migre o envio para rota de servidor com CAPTCHA validado no servidor e limitação distribuída, e desabilite o envio público anterior.

Antes de publicar: confirme as autorizações das imagens e relatos dos alunos, o escopo dos serviços profissionais, a política de privacidade e os dados do PDF. Teste o formulário com autorização da responsável, links, navegação por teclado e dispositivos móveis. Execute npm audit e atualize dependências afetadas com o lockfile regenerado.

Produção: https://consultoria-ls.vercel.app
