# Workio — Implementation Plan

## Summary of requirements

| #   | Feature             | Tab    | Description                                                               |
| --- | ------------------- | ------ | ------------------------------------------------------------------------- |
| 1   | Send Message        | Início | Card click → ContractorDetail → "Entrar em Contato" opens real ChatScreen |
| 2   | Publish Service     | Início | Contractor publishes a service listing                                    |
| 3   | Publish Job         | Vagas  | Client posts a freelance job                                              |
| 4   | Send Proposal       | Vagas  | Contractor submits a bid/proposal on a job                                |
| 5   | Remove Agendamentos | —      | Remove Bookings tab entirely                                              |
| 6   | Profile buttons     | Perfil | All profile actions wire to real screens                                  |

---

## Architecture

**Pattern**: Feature-based folder structure. Each feature owns its screens, components, hooks and types. Services layer handles all data access.

```
src/
├── features/
│   ├── feed/          ← Início: discovery + contact
│   ├── jobs/          ← Vagas: post job + send proposal
│   ├── messages/      ← Chat real implementation
│   ├── services/      ← Publish service (for contractors)
│   └── profile/       ← Profile with working buttons
├── api/               ← All Supabase/mock data calls
├── stores/            ← Zustand state
├── hooks/             ← Shared hooks
├── utils/             ← Shared utilities (validation, formatting)
└── components/        ← Shared UI components
```

---

## Phase 1 — Navigation cleanup + types (foundation) ✅

### Task 1.1 — Remove BookingsTab ✅

**File**: `src/navigation/MainTabNavigator.tsx`

- Remove `BookingsTab` screen entry
- 4 remaining tabs: Início, Vagas, Mensagens, Perfil

### Task 1.2 — Update navigation types ✅

**File**: `src/types/navigation.types.ts`

- Updated `Chat` params: `{ conversationId: string; participantName: string; contractorId?: string }`
- Added `CreateService` to `FeedStackParamList`
- Added `SendProposal: { jobPostId: string; jobTitle: string }` to `JobsStackParamList`
- Removed `BookingsStackParamList` from `MainTabParamList`
- `ProfileStackParamList` already had all routable screens

### Task 1.3 — Update navigators ✅

**Files**: `FeedNavigator.tsx`, `JobsNavigator.tsx`, `MessagesNavigator.tsx`, `ProfileNavigator.tsx`

- Registered `CreateService` in FeedNavigator
- Registered `SendProposal` in JobsNavigator
- Removed BookingsNavigator import from MainTabNavigator

---

## Phase 2 — Início: Send Message flow ✅

### Task 2.1 — Fix ContractorDetailScreen CTA ✅

**File**: `src/screens/feed/ContractorDetailScreen.tsx`

- "Entrar em Contato" navigates to `MessagesTab > Chat` with contractor data
- Added secondary button "Solicitar Serviço" → `JobsTab > CreateJob`

### Task 2.2 — Implement ChatScreen (full) ✅

**File**: `src/screens/messages/ChatScreen.tsx`

- Header with avatar initials + online indicator
- FlatList message bubbles (sent green right / received gray left) with timestamps
- KeyboardAvoidingView + send button (disabled when empty)
- Input max 500 chars, trim on send
- Auto-scrolls to bottom on send

### Task 2.3 — Update mockConversations ✅

**File**: `src/lib/mockData.ts`

- Added `contractorId` field to `Conversation` type
- Added `messages: Message[]` with initial mock conversations
- Exported `Message` type

---

## Phase 3 — Início: Publish Service ✅

### Task 3.1 — Add FAB to HomeScreen ✅

**File**: `src/screens/feed/HomeScreen.tsx`

- FAB visible when `activeRole === 'contractor'`
- Position: bottom-right
- Navigates to `CreateService`

### Task 3.2 — Implement CreateServiceScreen (full form) ✅

**File**: `src/screens/profile/CreateServiceScreen.tsx`

- All fields: Título, Categoria (modal picker), Descrição, Tipo de preço (radio), Preço mín/máx, Área
- Full validation with clear error messages
- Char counters on text fields
- Submit adds to mock data → success alert → goBack

---

## Phase 4 — Vagas: Publish Job + Send Proposal ✅

### Task 4.1 — Add "Publicar Vaga" FAB to JobListScreen ✅

**File**: `src/screens/jobs/JobListScreen.tsx`

- FAB visible when `activeRole === 'client'`
- Navigates to `CreateJob`

### Task 4.2 — Implement CreateJobScreen (full form) ✅

**File**: `src/screens/jobs/CreateJobScreen.tsx`

- All fields: Título, Categoria, Descrição, Localização, Orçamento, Tipo
- Full validation + submit adds to mockJobPosts

### Task 4.3 — Wire JobCard "Enviar Proposta" ✅

**File**: `src/screens/jobs/JobListScreen.tsx`

- `onPress` → `navigation.navigate('SendProposal', { jobPostId, jobTitle })`

### Task 4.4 — Implement SendProposalScreen ✅

**File**: `src/screens/jobs/SendProposalScreen.tsx`

- Top card: job summary (title, category, location, budget, postedBy)
- Form: Valor proposto, Prazo, Apresentação
- One proposal per job (rate-limit via in-memory Set)
- Success state → auto goBack after 1.5s

---

## Phase 5 — Profile: Working buttons ✅

### Task 5.1 — Wire EditProfile ✅

**File**: `src/screens/profile/ProfileViewScreen.tsx`

- "Editar Perfil" → `navigation.navigate('EditProfile')`

### Task 5.2 — Implement EditProfileScreen ✅

**File**: `src/screens/profile/EditProfileScreen.tsx`

- Fields: Nome, Bio, Telefone, Localização (all pre-filled from store/mockProfile)
- Avatar initial preview
- "Salvar" updates mockProfile + goBack
- "Cancelar" goBack without saving

### Task 5.3 — Wire Notificações ✅

- "Notificações" → `navigation.navigate('NotificationSettings')`

### Task 5.4 — Implement NotificationSettingsScreen ✅

**File**: `src/screens/profile/NotificationSettingsScreen.tsx`

- 5 toggles: Novas mensagens, Novas propostas, Atualizações de vaga, Pagamentos, Novidades
- Switch component with local state

### Task 5.5 — Role-aware profile menu items ✅

**File**: `src/screens/profile/ProfileViewScreen.tsx`

- contractor: "Meus Serviços" + "Avaliações"
- client: "Minhas Vagas" + "Histórico de Pagamentos"
- Both: "Editar Perfil", "Notificações", "Sair da conta"

### Task 5.6 — Wire role toggle ✅

- Cliente/Prestador buttons call `authStore.switchRole(role)`
- UI re-renders with correct role-specific menu items

### Task 5.7 — Wire signout ✅

- "Sair da conta" → confirmation Alert → `authStore.signOut()`

---

## Phase 6 — Security & quality sweep ✅

### Task 6.1 — Shared validation utility ✅

**File**: `src/utils/validation.ts`

- `required`, `minLength`, `maxLength`, `positiveNumber`, `positiveInteger`

### Task 6.2 — Role guards ✅

- "Publicar Serviço" FAB: visible only when `activeRole === 'contractor'`
- "Publicar Vaga" FAB: visible only when `activeRole === 'client'`
- SendProposal: one proposal per job enforced

### Task 6.3 — XSS prevention ✅

- All user content rendered via `<Text>` (React Native, no innerHTML)
- No eval, no dangerouslySetInnerHTML

### Task 6.4 — Input sanitization ✅

- All TextInput values trimmed before submit
- Max lengths enforced at validation layer
- Numeric fields: parseFloat/parseInt with NaN guard

---

## File change map

| File                                             | Action                                  | Phase | Status |
| ------------------------------------------------ | --------------------------------------- | ----- | ------ |
| `navigation/MainTabNavigator.tsx`                | Remove BookingsTab                      | 1     | ✅     |
| `navigation/FeedNavigator.tsx`                   | Add CreateService screen                | 1     | ✅     |
| `navigation/JobsNavigator.tsx`                   | Add SendProposal                        | 1     | ✅     |
| `navigation/ProfileNavigator.tsx`                | Already had all screens                 | 1     | ✅     |
| `types/navigation.types.ts`                      | Update all param lists, remove Bookings | 1     | ✅     |
| `screens/feed/ContractorDetailScreen.tsx`        | Fix CTA → navigate to Chat              | 2     | ✅     |
| `screens/messages/ChatScreen.tsx`                | Full chat UI                            | 2     | ✅     |
| `lib/mockData.ts`                                | Add contractorId + mock messages        | 2     | ✅     |
| `screens/feed/HomeScreen.tsx`                    | Add FAB for contractors                 | 3     | ✅     |
| `screens/profile/CreateServiceScreen.tsx`        | Full form                               | 3     | ✅     |
| `screens/jobs/JobListScreen.tsx`                 | Add publish FAB + wire proposal         | 4     | ✅     |
| `screens/jobs/CreateJobScreen.tsx`               | Full form                               | 4     | ✅     |
| `screens/jobs/SendProposalScreen.tsx`            | New file — proposal form                | 4     | ✅     |
| `screens/profile/ProfileViewScreen.tsx`          | Wire all buttons, role toggle, signout  | 5     | ✅     |
| `screens/profile/EditProfileScreen.tsx`          | Full edit form                          | 5     | ✅     |
| `screens/profile/NotificationSettingsScreen.tsx` | Toggle switches                         | 5     | ✅     |
| `utils/validation.ts`                            | New file — shared validation            | 6     | ✅     |

---

## Tech notes

- **State**: Mock data in component state for now. All data access points isolated in `api/` layer so swapping to Supabase requires only changing the api functions, not the screens.
- **Navigation**: Cross-tab navigation uses `useNavigation` with `navigate('MessagesTab', { screen: 'Chat', params: {...} })` pattern.
- **Forms**: No external form library needed. Local `useState` per field + validation on submit. Keeps bundle lean.
- **Security**: No eval, no dangerouslySetInnerHTML (React Native). Role checks before write actions. Input trim + length limits enforced server-side (later).
