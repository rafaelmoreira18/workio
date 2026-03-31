# Workio — Plano de Projeto

## Visão Geral

App mobile (React Native/Expo) que conecta clientes a prestadores de serviço com feed estilo rede social. Pense em um Instagram para contratar serviços: cliente rola o feed, encontra o profissional, contrata — tudo no app.

---

## Papéis de Usuário

| Papel           | O que faz                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------- |
| **Cliente**     | Rola o feed, busca serviços, posta vagas, contrata, avalia, paga                             |
| **Contratante** | Cria perfil profissional, lista serviços, encontra vagas, envia propostas, recebe pagamentos |

> Um usuário pode alternar entre os dois papéis na mesma conta.

---

## Categorias de Serviço

House Cleaning · Painting · Construction & Masonry · Plumbing · Electrical · Carpentry · Landscaping · Moving Help · Handyman · HVAC · Pest Control · Home Renovation · Freelance/Remote Work · Categorias personalizadas

---

## Funcionalidades Principais

1. **Feed social** — cards de contratantes e vagas com foto, rating, faixa de preço, localização
2. **Filtros por categoria** — chips horizontais (categoria, localização, preço, disponibilidade, rating)
3. **Postagem dupla** — clientes postam vagas; contratantes postam serviços
4. **Perfis & portfólios** — bio, fotos de trabalhos anteriores, certificações, avaliações, taxa de resposta
5. **Mensagens in-app** — chat em tempo real após conexão estabelecida
6. **Booking & pagamentos** — preço fixo, por hora e por milestone; modelo escrow
7. **Avaliações** — estrelas (1–5) + texto após conclusão; ambos avaliam cada um
8. **Notificações push** — matches, mensagens, propostas, pagamentos, reviews

---

## Design System

| Token           | Valor                  |
| --------------- | ---------------------- |
| Primary         | `#0F6E56`              |
| CTA / Action    | `#1D9E75`              |
| Light accent    | `#9FE1CB`              |
| Surface tint    | `#E1F5EE`              |
| Background      | `#F7F9F8`              |
| Rating / Busy   | `#BA7517` / `#FAEEDA`  |
| Freelance badge | `#0C447C` / `#E6F1FB`  |
| Card border     | `#C8E4D8` (0.5px)      |
| Card radius     | 14px                   |
| Topbar / Header | `#0F6E56`              |
| Tipografia      | Inter, pesos 400 e 600 |
| Touch targets   | mínimo 44×44pt         |

---

## Stack Técnico

| Camada          | Tecnologia                        | Justificativa                                                 |
| --------------- | --------------------------------- | ------------------------------------------------------------- |
| Mobile          | Expo Managed → Bare se necessário | OTA updates, expo-\* SDKs cobrem 80% das necessidades nativas |
| Backend         | Supabase                          | Auth + Postgres + Realtime + Storage em um só lugar           |
| Banco           | PostgreSQL + PostGIS              | Queries de proximidade com índice GIST para o ranking         |
| Pagamentos      | Stripe Connect Express            | Escrow nativo, split de pagamentos, 1099-K automático         |
| Push            | Expo Notifications + FCM/APNs     | Abstrai iOS/Android com uma única API                         |
| Mapas           | Google Maps + Places Autocomplete | Melhor cobertura para endereços residenciais                  |
| Estado servidor | TanStack Query (React Query)      | Cache, paginação infinita, updates otimistas                  |
| Estado cliente  | Zustand                           | Filtros ativos, papel ativo, rascunho de vaga                 |
| Listas          | FlashList (Shopify)               | Performance superior ao FlatList em feeds com imagens         |
| Navegação       | React Navigation v7               | Controle explícito de auth gates e tabs por papel             |

---

## Fases de Implementação

### Fase 0 — Fundação (Sem 1–2)

Setup completo antes de qualquer feature. Expo + TypeScript strict, ESLint/Prettier/Husky, design tokens, Supabase CLI local, GitHub Actions CI, navegação skeleton.

### Fase 1 — Auth & Onboarding (Sem 3–4)

Registro, login (email/password + Google OAuth), JWT em expo-secure-store, AuthProvider com `activeRole` e `switchRole()`, wizard de onboarding, RLS desde o primeiro dia.

### Fase 2 — Perfis & Listings (Sem 5–7)

Perfil completo de contratante (bio, portfólio, certificações), criação de serviços (pricing_type: fixed/hourly/milestone), perfil do cliente, pipeline de upload de imagens.

### Fase 3 — Feed & Busca (Sem 8–10)

Feed infinito com FlashList, ranking ponderado em Postgres (proximidade > rating > jobs > resposta > completeness > recência), filtros, busca full-text, cards de contratante e vaga.

### Fase 4 — Vagas & Propostas (Sem 11–12)

Clientes criam vagas (wizard multi-step + Google Places), contratantes enviam propostas, cliente aceita/recusa/contrapropõe, status machine do job.

### Fase 5 — Mensagens (Sem 13–14)

Chat em tempo real via Supabase Realtime, inbox com unread badge, status de leitura (sent/delivered/read), indicador de digitação via Presence, anexo de imagens.

### Fase 6 — Booking & Pagamentos (Sem 15–17)

Stripe Connect Express onboarding, PaymentSheet com escrow (capture manual), milestones (capture individual), hourly (timesheet → aprovação → capture), disputas, telas de ganhos e histórico.

### Fase 7 — Avaliações (Sem 18)

Review mútuo com visibilidade diferida de 14 dias (modelo Airbnb), trigger para atualizar avg_rating nas tabelas denormalizadas, cron de expiração de visibilidade.

### Fase 8 — Notificações (Sem 19)

Expo push tokens em device_tokens, Edge Function send-notification disparada por database webhooks, deep links de notificação para tela correspondente, configurações de opt-out.

### Fase 9 — Polimento & Lançamento (Sem 20–22)

Seed SQL, design system completo, auditoria de acessibilidade/performance, Sentry + analytics, Stripe live mode + Apple/Google Pay, submissão App Store e Google Play.

---

## Modelo de Dados

```
profiles ──< service_listings ──< portfolio_photos
profiles ──< job_posts ──< bids >── profiles (contractor)
bids ──> bookings <── service_listings
bookings ──< milestones
bookings ──< time_entries
bookings ──> conversations ──< messages
bookings ──< reviews
profiles ──< device_tokens
profiles ──< notifications
```

### Entidades Principais

| Entidade           | Campos-chave                                                                                                                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `profiles`         | id, display_name, avatar_url, location (geometry), active_role, roles_enabled[], completeness_score, stripe_account_id, avg_rating_as_contractor, avg_rating_as_client, response_time_minutes |
| `service_listings` | contractor_id, category, pricing_type, price_min/max, service_area_km, is_available, is_sponsored, avg_rating, completed_jobs_count                                                           |
| `job_posts`        | client_id, category, budget_type, budget_min/max, location (geometry), status (open→awarded→in_progress→completed/cancelled), expires_at                                                      |
| `bids`             | job_post_id, contractor_id, proposed_price, status (pending/accepted/declined/withdrawn/countered)                                                                                            |
| `bookings`         | client_id, contractor_id, pricing_type, agreed_price, status (pending_payment→active→completed/disputed/cancelled), stripe_payment_intent_id, escrow_released_at                              |
| `milestones`       | booking_id, title, amount, status (pending→in_progress→submitted→approved→paid), stripe_payment_intent_id                                                                                     |
| `time_entries`     | booking_id, started_at, ended_at, hours, client_approved                                                                                                                                      |
| `conversations`    | participant_a/b (UUIDs ordenados para dedup), last_message_at                                                                                                                                 |
| `messages`         | conversation_id, sender_id, content, status (sent/delivered/read)                                                                                                                             |
| `reviews`          | booking_id, reviewer_id, reviewee_id, rating (1–5), body, is_visible                                                                                                                          |
| `notifications`    | user_id, type, payload (jsonb), is_read                                                                                                                                                       |

---

## Decisões Técnicas Importantes

| Decisão                                                   | Justificativa                                                               |
| --------------------------------------------------------- | --------------------------------------------------------------------------- |
| RLS desde o dia 0                                         | Segurança na camada do banco; nunca depende só da aplicação                 |
| Colunas denormalizadas (avg_rating, completed_jobs_count) | Feed query < 200ms; agregação em tempo real seria lenta demais              |
| Reviews com visibilidade diferida (14 dias)               | Evita retaliation bias entre cliente e contratante                          |
| PostGIS em vez de lat/lng simples                         | Índice GIST para `ST_DWithin` escala corretamente                           |
| Uma tabela `bookings` para todos os pricing types         | Evita union queries; `milestones` e `time_entries` guardam o detalhe        |
| Expo Managed primeiro                                     | Evitar ejeção prematura; ejeta só se comprovar necessidade de módulo nativo |

---

## Estrutura de Pastas

```
workio/
├── app.config.ts
├── src/
│   ├── theme/           # colors, typography, spacing, radii, shadows
│   ├── navigation/      # RootNavigator, AuthNavigator, tabs por papel
│   ├── screens/         # auth/, onboarding/, feed/, jobs/, messages/, bookings/, payments/, profile/, reviews/
│   ├── components/
│   │   ├── ui/          # Button, Card, Badge, Avatar, StarRating, TextInput, BottomSheet, Skeleton
│   │   ├── feed/        # ContractorCard, JobPostCard, CategoryFilterBar, FilterModal, FeedList
│   │   ├── profile/     # PortfolioGallery, ReviewItem, CertificationBadge, StatsSummary
│   │   ├── booking/     # MilestoneItem, TimeEntryRow, BookingStatusBar
│   │   ├── chat/        # MessageBubble, TypingIndicator, ChatInput
│   │   └── layout/      # ScreenHeader, TabBar, SafeAreaWrapper, KeyboardAvoidingWrapper
│   ├── hooks/           # useAuth, useProfile, useFeed, useJobs, useBids, useBooking, useConversation, useNotifications, useLocation, useImagePicker
│   ├── api/             # profiles, feed, jobs, bids, bookings, messages, reviews, payments, notifications
│   ├── stores/          # authStore (activeRole), feedStore (filtros), draftJobStore (wizard)
│   ├── lib/             # supabase.ts, stripe.ts, queryClient.ts, notifications.ts
│   ├── types/           # database.types.ts (gerado), app.types.ts, navigation.types.ts
│   └── utils/           # formatters, validators (Zod), constants (categorias)
├── supabase/
│   ├── migrations/      # 0001_init_profiles → 0008_rls_policies
│   └── functions/       # stripe-webhook, send-notification, feed-ranking, review-visibility
└── .github/workflows/   # ci.yml, eas-build.yml
```

---

## Arquivos Mais Críticos

| Arquivo                                     | Por quê                                               |
| ------------------------------------------- | ----------------------------------------------------- |
| `src/theme/colors.ts`                       | Fonte única de verdade do design system               |
| `src/navigation/RootNavigator.tsx`          | Auth gate + role-based tabs + deep links              |
| `src/api/feed.ts`                           | Query de ranking é o diferencial central do produto   |
| `supabase/migrations/0008_rls_policies.sql` | Define todo o modelo de segurança                     |
| `src/stores/authStore.ts`                   | `activeRole` e `switchRole()` propagam para cada tela |
