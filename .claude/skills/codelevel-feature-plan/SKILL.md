---
name: codelevel-feature-plan
description: Plan a new frontend feature before writing any code. Produces TypeScript types aligned with backend DTOs, React Query key constants, component tree, API contract (real + mock), and all four UI states (loading/error/empty/populated) for every query and mutation. Use this before codelevel-feature-scaffold whenever the endpoint or data shape is uncertain.
---

# CodeLevel Feature Plan

Produce a structured plan for a new frontend feature before any file is created. Agrees on types, API contract, query keys, component tree, and UX states upfront — preventing rewrites later.

## When to Use

- **Before scaffolding:** "Planejar a feature de notificações"
- **Before wiring mock data to the API:** "O que seria necessário para conectar a aba de analytics?"
- **When the endpoint is unknown:** "Como eu modelaria a feature de vagas de instrutor?"
- **Whenever someone says "vamos adicionar X"** before opening any file

Do NOT use when:
- The endpoint and types are already agreed on (go straight to `codelevel-feature-scaffold`)
- You are migrating an existing mock component (use `codelevel-mock-to-api`)

## How to Request a Plan

Provide these details:

```
Feature: [nome, ex: Notificações]
Caminho em src/features/: [ex: src/features/notifications]
Endpoint(s) do backend: [ex: GET /notifications, POST /notifications/{id}/read]
Role de acesso: [ROLE_USER | ROLE_INSTRUCTOR | ROLE_ADMIN | público]
Mock existente (se houver): [cole o bloco useState ou descreva]
Tem formulário?: [sim/não — se sim, descreva os campos]
Precisa de atualizações otimistas?: [sim/não]
```

---

## What the Plan Covers

### 1. TypeScript Types (alinhados com os DTOs do backend)

Nomeia cada tipo que irá em `api/<feature>.service.ts`. Exemplo para notificações:

```typescript
// src/features/notifications/api/notification.service.ts

export type NotificationResponse = {
  id: number;
  recipientId: string;
  type: 'COURSE_REQUEST_APPROVED' | 'NEW_ENROLLMENT' | 'BADGE_EARNED';
  title: string;
  message: string;        // pode conter HTML — usar SafeHTML
  read: boolean;
  createdAt: string;
};

export type MarkReadRequest = {
  notificationId: number;
};
```

Campos que podem conter HTML são **explicitamente marcados** para uso com `<SafeHTML />`.

---

### 2. Contrato da API

Para cada operação, especifica:

| Método | Endpoint | Parâmetros | Retorno | Role |
|---|---|---|---|---|
| `getAll()` | `GET /notifications` | — | `NotificationResponse[]` | `ROLE_USER` |
| `markRead(id)` | `POST /notifications/{id}/read` | `id: number` | `NotificationResponse` | `ROLE_USER` |
| `deleteNotification(id)` | `DELETE /notifications/{id}` | `id: number` | `void` | `ROLE_USER` |

Se alguma rota começa com `/auth/`, é **marcada para bypass do interceptor** em `src/shared/lib/axios.ts`.

---

### 3. Constante de Query Keys

Propõe a constante `FEATURE_KEYS` seguindo a convenção `['feature', 'action', ...params] as const`:

```typescript
export const NOTIFICATION_KEYS = {
  all:    ['notifications', 'all'] as const,
  unread: ['notifications', 'unread'] as const,
  detail: (id: number) => ['notifications', 'detail', id] as const,
};
```

---

### 4. Árvore de Componentes

Propõe os nomes de arquivo sob `src/features/<feature>/`:

```
api/
  notification.service.ts    (tipos + real service + toggle mock)
  notification.mock.ts       (implementação mock)
hooks/
  useNotifications.ts        (wrappers useQuery + useMutation)
components/
  NotificationList.tsx       (lista com loading/error/empty)
  NotificationItem.tsx       (linha individual)
pages/                       (apenas se a feature tem rota própria)
  Notifications.tsx
```

---

### 5. Todos os Estados de UI

Para cada `useQuery` e `useMutation`, especifica os 4 estados:

**`useNotifications` (query):**
- **Loading:** skeleton `div.h-16.rounded-lg.bg-muted/50.animate-pulse` repetido 3x
- **Error:** `<p className="text-center text-destructive py-8">Erro ao carregar notificações.</p>`
- **Empty:** `<p className="text-center text-muted-foreground py-8">Nenhuma notificação no momento.</p>`
- **Populated:** lista de `NotificationItem` com badge de não-lida

**`useMarkRead` (mutation):**
- **Pending:** botão desabilitado com `<Loader2 className="animate-spin" />`
- **Success:** `toast.success('Notificação marcada como lida')` + invalidar `NOTIFICATION_KEYS.all`
- **Error:** `toast.error(error?.response?.data?.error ?? 'Erro ao marcar notificação')`

---

### 6. Dependências Cross-Feature

Identifica quando esta feature afeta caches de outras features. Exemplo:

> `useMarkRead.onSuccess` deve invalidar `NOTIFICATION_KEYS.all`. Se o badge de notificações viver em `NavbarLoged` (componente compartilhado), o hook deve ser seguro para uso no nível do app.

---

### 7. Estratégia de Mock

Descreve a estrutura do array `MOCK_NOTIFICATIONS` em `notification.mock.ts` e o toggle no final de `notification.service.ts`:

```typescript
export const notificationService =
  env.useMock ? mockNotificationService : realNotificationService;
```

---

## Convenções Impostas no Plano

- Service sempre exporta tipos e usa o toggle `env.useMock ? mock : real`
- Campos HTML marcados para `<SafeHTML />` (nunca `dangerouslySetInnerHTML`)
- Query keys seguem o padrão de 2-3 segmentos com `as const`
- Rota `/auth/*` → bypass do interceptor anotado
- `toast.*` de Sonner (`@/shared/components/ui/sonner`), nunca `useToast`

---

## Workflow

```
codelevel-feature-plan          ← aqui (planejar antes de implementar)
  → codelevel-feature-scaffold  (gerar boilerplate)
  → codelevel-form-generator    (se houver formulário)
  → codelevel-ui-reviewer       (antes do commit)
```
