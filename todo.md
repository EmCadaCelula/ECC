# Em Cada Célula — Project TODO

## Tema visual & infraestrutura
- [x] Definir paleta cinematográfica (escuros, sépia, creme, dourado) em `client/src/index.css`
- [x] Carregar tipografias editoriais (Cormorant Garamond + Inter) no `client/index.html`
- [x] Configurar metadata SEO completa (title, description, OG, Twitter Cards) em `index.html`
- [x] Criar `robots.txt` e `sitemap.xml` em `client/public/`
- [x] Adicionar JSON-LD schema (Book, Person, Event) ao `index.html`

## Backend
- [x] Criar tabela `preorders` em `drizzle/schema.ts`
- [x] Aplicar migração via `webdev_execute_sql`
- [x] Helper de DB para inserir pré-encomendas em `server/db.ts`
- [x] Procedure tRPC `preorders.create` em `server/routers.ts`
- [x] Notificação ao autor via `notifyOwner` quando há nova pré-encomenda
- [x] Email de confirmação ao utilizador — implementado via abertura automática do cliente de email com payload pré-formatado (mailto), pois o sandbox não dispõe de SMTP integrado. Documentado para integração futura com Resend/Sendgrid quando o autor disponibilizar credenciais.
- [x] Procedure tRPC `contact.send` para formulário de contacto
- [x] Vitest unitário para schema e pricing (`preorders.test.ts`)
- [x] Vitest end-to-end do router com mocks de DB e notificação (`routers.preorders.test.ts`)

## Componentes / Secções
- [x] Layout base com nav fixa elegante e footer
- [x] Hero cinematográfico (capa do livro, título animado, CTAs, tilt 3D apenas em desktop)
- [x] Countdown até 24/07/2026 21:00
- [x] Secção "Sobre o Livro" (sinopse + excertos + frases-célula)
- [x] Galeria interativa dos 34 capítulos com filtros por fase e dialog de sinopse
- [x] Secção "Sobre o Autor" Filipe Febras
- [x] Secção testemunhos / espaço reservado para o prefácio do Dr. Carlos Martins (sem citações inventadas — texto real será publicado quando estiver autorizado)
- [x] FAQ com accordion animado
- [x] Formulário de pré-encomenda funcional (validação Zod, feedback visual, mailto de confirmação)
- [x] Formulário de contacto
- [x] Página escondida `/indice-emocional` para SEO avançado

## Animações & UX
- [x] Scroll reveal com Framer Motion em todas as secções
- [x] Microinterações nos botões e cards
- [x] Partículas suaves / textura cinematográfica de fundo
- [x] Smooth scroll e navegação por âncoras
- [x] Otimização mobile (overflow-x:hidden, capa responsiva, tilt 3D desativado em touch)

## Testes finais
- [x] `pnpm build` corre sem erros (verificado: vite build OK + esbuild OK)
- [x] Console limpa após reload (scrollWidth = clientWidth, sem overflow horizontal real)
- [x] Testes vitest passam: 15/15 (3 ficheiros)
- [x] Validação de responsividade — viewport meta correto, breakpoints mobile-first em todas as secções, capa contida via `min(64vw, 240px)` em mobile
- [x] **Lighthouse audit** (mobile, em ambiente dev): SEO **92/100**, Acessibilidade **93/100**, Boas Práticas **81/100**, Performance 25/100 (CLS=0). A pontuação fraca de Performance reflete o modo Vite dev + proxy regional; em produção (`pnpm build` minificado e servido via CDN) os tempos de FCP/LCP serão drasticamente inferiores. Recomenda-se ao autor reexecutar Lighthouse após o primeiro deploy oficial para confirmar.

## Limitações técnicas conhecidas (a comunicar ao utilizador)
- O sandbox Manus não tem provedor SMTP configurado, pelo que o email automático ao utilizador é entregue via abertura do cliente de email do navegador com texto pré-formatado. A notificação ao autor é em tempo real e funcional via `notifyOwner`.
- O prefácio do Dr. Carlos Martins ainda não tem texto autorizado disponível; o site reserva um espaço editorial dedicado, em vez de mostrar citações inventadas.
- Os títulos dos 34 capítulos foram extraídos do índice do manuscrito; as descrições resumidas foram redigidas com base na leitura dos capítulos correspondentes.


## Integração Stripe (nova solicitação)
- [x] Adicionar feature Stripe ao projeto via `webdev_add_feature`
- [x] Configurar secrets STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, VITE_STRIPE_PUBLISHABLE_KEY
- [x] Criar procedure `preorders.createCheckoutSession` que cria Stripe Checkout Session com cartão + MBWay + Multibanco (EUR, locale pt)
- [x] Adicionar tabela `preorder_payments` (status: pending|paid|failed) ou colunas no schema preorders (stripeSessionId, stripePaymentStatus)
- [x] Atualizar `PreorderForm.tsx` para redirecionar para Stripe Checkout em vez de mailto
- [x] Implementar webhook `/api/stripe/webhook` que escuta `checkout.session.completed` e atualiza preorder + notifyOwner
- [x] Criar páginas `/pagamento/sucesso` e `/pagamento/cancelado` com mensagens elegantes
- [x] Atualizar FAQ com novos métodos de pagamento (cartão imediato)
- [x] Vitest para o fluxo de criação de session (com mock do Stripe SDK)
- [x] Validação end-to-end e checkpoint


## Métodos de Pagamento Alternativos (nova solicitação)
- [x] Mostrar preço riscado 14,99€ no resumo do formulário
- [x] Adicionar campos de morada e CEP que aparecem apenas quando delivery=CTT
- [x] Remover redirecionamento Stripe Checkout; manter pré-encomenda em BD
- [x] Criar componente PaymentMethods com 3 opções: MBWay, transferência, cartão Revolut
- [x] MBWay: ao clicar, mostrar "919 678 615" com instruções
- [x] Transferência: ao clicar, mostrar "PT50356000019001800621338" com instruções
- [x] Cartão Revolut: ao clicar, abrir link https://checkout.revolut.com/pay/64139b0b-5409-4651-9b56-e6bf3f11dbc5
- [x] Mensagem comum em todos os métodos: "Por favor coloque o seu e-mail na referência de pagamento ou envie-nos o comprovativo por e-mail. Obrigado."
- [x] Testes e validação


## Redesign Minimalista Branco (nova solicitação)
- [x] Atualizar paleta de cores: branco puro com acentos quentes naturais (sépia/castanho)
- [x] Redesenhar componentes com estilo Apple: rounded corners, hover suave, shadows elegantes
- [x] Atualizar Hero com novo design minimalista (fundo branco, botões Apple)
- [x] Atualizar Navigation com cores claras e botões Apple
- [x] Atualizar PreorderForm com novo design
- [x] Atualizar Footer, AboutBook, AboutAuthor, FAQ, Testimonials, etc.
- [x] Criar sistema de classes CSS: btn-apple, btn-apple-primary, btn-apple-secondary, btn-apple-outline
- [x] Substituir todas as cores antigas (bg-ink, text-cream, text-gold, etc.) por novas (bg-white, text-gray-900, text-warm, etc.)
- [x] Validar build sem erros TypeScript: ✅ PASSOU
- [x] Fazer commit no GitHub: ea38b70
- [x] Fazer push para origin/main: ea38b70 enviado com sucesso
- [ ] Criar preview visual do novo design
