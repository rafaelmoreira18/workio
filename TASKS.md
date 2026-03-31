# Workio — Lista de Tasks

> Total: 35 tasks | 9 fases | 22 semanas

---

## Fase 0 — Fundação (Sem 1–2)

- [x] **#1** Inicializar projeto Expo com TypeScript strict
  - Criar projeto Expo managed workflow com TypeScript em modo strict
  - Configurar `tsconfig.json` com path aliases (`@/components`, `@/screens`, `@/lib`, etc.)
  - Instalar dependências base

- [x] **#2** Configurar ESLint, Prettier e Husky
  - Instalar ESLint com regras para React Native
  - Configurar Prettier para formatação
  - Configurar Husky com pre-commit hook (lint + type-check)

- [x] **#3** Criar design tokens (theme.ts)
  - `colors.ts` — #0F6E56, #1D9E75, #9FE1CB, #E1F5EE, #F7F9F8, âmbar, azul
  - `typography.ts` — Inter, pesos 400/600
  - `spacing.ts` — escala base 4pt
  - `radii.ts` — 14px para cards
  - `shadows.ts` — elevações
  - Re-exportar tudo via `index.ts`

- [x] **#4** Configurar Supabase (projeto + CLI local)
  - Criar projeto no Supabase
  - Instalar Supabase CLI e configurar ambiente local com Docker
  - Criar `supabase/migrations/` e `supabase/functions/`
  - Habilitar extensão PostGIS

- [x] **#5** Configurar CI/CD (GitHub Actions + EAS Build)
  - `.github/workflows/ci.yml` — lint + type-check em todo PR
  - `.github/workflows/eas-build.yml` — build automático no merge para main
  - Configurar `app.config.ts` com vars de ambiente para dev/staging/production

- [x] **#6** Montar navegação skeleton com React Navigation v7
  - Instalar React Navigation v7
  - Criar `RootNavigator` (auth gate)
  - Criar `AuthNavigator` e os 5 Tab Navigators (Feed, Jobs, Messages, Bookings, Profile)
  - Telas placeholder em todas as rotas
  - Configurar `linking.ts` (deep links) e `types.ts` (tipagem de rotas)

---

## Fase 1 — Auth & Onboarding (Sem 3–4)

- [ ] **#7** Implementar autenticação com Supabase Auth
  - Supabase Auth com email/password e Google OAuth
  - JWT armazenado via `expo-secure-store`
  - Criar `AuthProvider` com `user`, `profile`, `activeRole` e `switchRole()`
  - Telas: Register, Login, ForgotPassword, ResetPassword, EmailConfirm

- [ ] **#8** Criar fluxo de onboarding
  - `RoleSelectScreen` — cliente / contratante / ambos
  - `BasicInfoScreen` — nome, localização, foto de perfil
  - `ContractorSetupScreen` — categorias, bio, prompt para primeiro serviço
  - `ClientSetupScreen` — preferências, confirmar localização

- [ ] **#9** Criar migration inicial e RLS policies
  - `0001_init_profiles.sql` — tabela `profiles` com `geometry(Point, 4326)`
  - `0008_rls_policies.sql` — políticas de segurança em todas as tabelas
  - Nunca usar `service_role` key no client

---

## Fase 2 — Perfis & Listings (Sem 5–7)

- [ ] **#10** Criar migration de service_listings e portfolio_photos
  - `0002_service_listings.sql` — `service_listings`, `portfolio_photos`, `certifications`
  - Campos: category, pricing_type, price_min/max, service_area_km, is_available, is_sponsored
  - RLS policies correspondentes

- [ ] **#11** Implementar tela de perfil do contratante
  - `ContractorDetailScreen`: avatar, bio, categorias, `PortfolioGallery`, `CertificationBadge`, `ReviewItem`, `StatsSummary`
  - Pipeline de upload: `expo-image-manipulator` (resize) → Supabase Storage
  - Header com background `#0F6E56`

- [ ] **#12** Implementar criação e edição de serviços
  - `CreateServiceScreen` e `EditServiceScreen`
  - Formulário: categoria, título, descrição, pricing_type (fixed/hourly/milestone), faixa de preço, raio de atendimento, toggle de disponibilidade
  - `completeness_score` atualizado por trigger Postgres

- [ ] **#13** Implementar tela de perfil do cliente
  - `ProfileViewScreen` (papel cliente): nome, foto, histórico de vagas, rating médio
  - `EditProfileScreen` compartilhado entre papéis
  - `SwitchRoleScreen`

---

## Fase 3 — Feed & Busca (Sem 8–10)

- [ ] **#14** Implementar query de ranking do feed
  - Função Postgres com ranking ponderado:
    - Proximidade via `ST_Distance` (maior peso)
    - `avg_rating`, `completed_jobs_count`, `response_time_minutes`, `completeness_score`, `updated_at`
  - Patrocinados (`is_sponsored`) no topo com label "Sponsored"

- [ ] **#15** Criar HomeScreen com feed infinito (FlashList)
  - `FlashList` + `useInfiniteQuery` (React Query)
  - Skeleton loading, pull-to-refresh, estados de erro e vazio
  - Solicitar permissão de localização aqui

- [ ] **#16** Criar componentes de card do feed
  - `ContractorCard`: avatar, nome, badges de categoria, rating pill âmbar, faixa de preço, distância, badges Available/Busy/Sponsored
  - `JobPostCard`: categoria, título, orçamento, localização, tempo postado
  - Design: white bg, 14px radius, 0.5px border `#C8E4D8`

- [ ] **#17** Implementar filtros e busca
  - `CategoryFilterBar` — `FlatList` horizontal de chips
  - `FilterModal` — preço máximo, rating mínimo, disponibilidade
  - `SearchScreen` — busca full-text debounced via `pg_trgm` ou `fts`
  - Filtros ativos no `feedStore` (Zustand)

---

## Fase 4 — Vagas & Propostas (Sem 11–12)

- [ ] **#18** Criar migration de job_posts e bids
  - `0003_jobs_and_bids.sql`: `job_posts`, `bids`, `job_attachments`
  - Status machine: `open → awarded → in_progress → completed / cancelled`
  - Bid status: `pending / accepted / declined / withdrawn / countered`
  - `expires_at` default: `created_at + 30 days`

- [ ] **#19** Implementar fluxo de postagem de vagas (cliente)
  - `CreateJobScreen` — wizard multi-step: categoria, título/descrição, orçamento, Google Places Autocomplete, data desejada, fotos
  - Estado do wizard no `draftJobStore` (Zustand)
  - `JobListScreen` (vagas do cliente por status) e `EditJobScreen`

- [ ] **#20** Implementar fluxo de propostas (contratante)
  - `BrowseJobsScreen` — vagas próximas filtradas por `ST_DWithin`
  - Formulário de bid: preço, mensagem, duração estimada
  - `MyBidsScreen` — acompanhamento por status
  - `BidsListScreen` e `BidDetailScreen` para o cliente (aceitar / recusar / contraproposta)

---

## Fase 5 — Mensagens (Sem 13–14)

- [ ] **#21** Criar migration de conversations e messages
  - `0005_messages.sql`: `conversations` (participant_a/b ordenados para dedup), `messages` (status: sent/delivered/read)
  - `last_message_at` indexado para ordenação do inbox
  - Conversa criada automaticamente ao aceitar bid
  - RLS: apenas participantes acessam

- [ ] **#22** Implementar chat em tempo real
  - `InboxScreen` — lista de conversas com preview e badge de não lidas
  - `ChatScreen`:
    - Supabase Realtime subscription em `messages`
    - Envio otimista
    - Status de leitura (sent/delivered/read)
    - Indicador de digitação via Supabase Presence
    - Anexo de imagem
  - Componentes: `MessageBubble`, `TypingIndicator`, `ChatInput`

---

## Fase 6 — Booking & Pagamentos (Sem 15–17)

- [ ] **#23** Criar migration de bookings, milestones e time_entries
  - `0004_bookings.sql`: `bookings`, `milestones`, `time_entries`
  - Status machine: `pending_payment → active → paused → completed / disputed / cancelled`
  - Milestone status: `pending → in_progress → submitted → approved → paid`
  - `stripe_payment_intent_id` por booking e por milestone

- [ ] **#24** Configurar Stripe Connect Express para contratantes
  - Integrar `@stripe/stripe-react-native`
  - `StripeOnboardingScreen` — redirect para Express onboarding
  - `StripeReturnScreen` — tela de retorno pós-onboarding
  - Armazenar `stripe_account_id` no profile
  - Edge Function `stripe-webhook`: `payment_intent.succeeded`, `payment_intent.payment_failed`, `account.updated`

- [ ] **#25** Implementar fluxo de pagamento e escrow
  - `CheckoutScreen` — Stripe PaymentSheet com `capture_method: manual` (escrow)
  - Milestone: cliente libera individualmente (capture por milestone)
  - Hourly: contratante loga horas → cliente aprova → capture
  - `DisputeScreen` — fundos congelados, admin notificado
  - `PaymentHistoryScreen` (cliente) e `EarningsScreen` (contratante)

---

## Fase 7 — Avaliações (Sem 18)

- [ ] **#26** Criar migration de reviews
  - `0006_reviews.sql`: unique em `(booking_id, reviewer_id)`, `is_visible` (false até submissão mútua ou 14 dias)
  - Trigger para atualizar `avg_rating_as_contractor` e `avg_rating_as_client` em `profiles`
  - Edge Function `review-visibility` para cron de expiração (14 dias)

- [ ] **#27** Implementar telas de avaliação
  - `LeaveReviewScreen` — prompt automático ao completar booking, `StarRating` interativo (1–5), textarea 1000 chars
  - `ReviewsScreen` — todos os reviews recebidos pelo perfil
  - Visibilidade diferida: nenhuma parte vê o review do outro até ambos submeterem ou após 14 dias

---

## Fase 8 — Notificações (Sem 19)

- [ ] **#28** Criar migration de notifications e device_tokens
  - `0007_notifications.sql`: `notifications` (type enum, payload jsonb, is_read), `device_tokens` (expo_push_token, platform)
  - Types: `new_bid`, `bid_accepted`, `new_message`, `payment_released`, `review_received`, etc.
  - RLS: usuário acessa apenas suas notificações

- [ ] **#29** Implementar push notifications e deep links
  - Registrar push token via Expo Notifications → salvar em `device_tokens`
  - Edge Function `send-notification` (Expo Push API) disparada por database webhooks
  - Eventos: novo bid, bid aceito, nova mensagem, mudança de status, pagamento liberado, review recebido
  - `NotificationSettingsScreen` — opt-out por categoria
  - Deep link de notificação → tela correspondente

---

## Fase 9 — Polimento & Lançamento (Sem 20–22)

- [ ] **#30** Criar seed.sql com dados de desenvolvimento
  - 10+ perfis (clientes e contratantes)
  - Serviços em diversas categorias
  - Job posts, bids, bookings em diferentes status
  - Reviews, mensagens, notificações
  - Cobre todos os casos de uso para testes manuais e E2E

- [ ] **#31** Criar componentes UI primitivos do design system
  - `Button` — filled teal (primary) + ghost/outline (secondary)
  - `Card` — white, 14px radius, 0.5px border `#C8E4D8`
  - `Badge` — chips de categoria/status
  - `Avatar` — com indicador online/busy
  - `StarRating` — interativo e display-only
  - `TextInput` — com label e mensagem de erro
  - `BottomSheet` — via `@gorhom/bottom-sheet`
  - `Skeleton`, `EmptyState`, `ErrorState`
  - Touch targets mínimos 44×44pt em todos

- [ ] **#32** Auditoria de acessibilidade e performance
  - Todos os touch targets >= 44×44pt
  - `accessibilityLabel` e `accessibilityRole` em componentes interativos
  - Contraste WCAG AA: `#0F6E56` em branco = 5.6:1 (aprovado)
  - Profiling: FlashList render budget, React DevTools re-renders
  - `EXPLAIN ANALYZE` nas queries do feed

- [ ] **#33** Configurar Sentry e analytics
  - Sentry para error tracking (crashes + JS errors)
  - PostHog ou Amplitude para funil: `sign_up`, `first_listing`, `first_booking`, `first_payment`, `review_submitted`
  - Rate limiting nas Edge Functions
  - Fluxo de reporte de abuso/spam

- [ ] **#34** Habilitar Stripe live mode e Apple/Google Pay
  - Migrar de test mode para live mode
  - Adicionar Apple Pay e Google Pay ao `PaymentSheet`
  - Validar webhook signature verification em produção
  - Testar escrow completo em staging antes do go-live

- [ ] **#35** Submeter para App Store e Google Play
  - Screenshots, ícone, splash screen, descrição (PT + EN)
  - Política de privacidade (localização, dados, pagamentos)
  - Configurar Apple Pay merchant ID
  - Gerar builds de produção via EAS Build
  - Submeter para revisão na App Store e Google Play Console

---

## Progresso

| Fase                       | Tasks                   | Status   |
| -------------------------- | ----------------------- | -------- |
| Fase 0 — Fundação          | #1 #2 #3 #4 #5 #6       | ✅ 6/6   |
| Fase 1 — Auth & Onboarding | #7 #8 #9                | 0/3      |
| Fase 2 — Perfis & Listings | #10 #11 #12 #13         | 0/4      |
| Fase 3 — Feed & Busca      | #14 #15 #16 #17         | 0/4      |
| Fase 4 — Vagas & Propostas | #18 #19 #20             | 0/3      |
| Fase 5 — Mensagens         | #21 #22                 | 0/2      |
| Fase 6 — Pagamentos        | #23 #24 #25             | 0/3      |
| Fase 7 — Avaliações        | #26 #27                 | 0/2      |
| Fase 8 — Notificações      | #28 #29                 | 0/2      |
| Fase 9 — Lançamento        | #30 #31 #32 #33 #34 #35 | 0/6      |
| **Total**                  |                         | **6/35** |
