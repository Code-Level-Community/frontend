---
name: codelevel-feature-scaffold
description: Generate complete feature boilerplate following the CodeLevel frontend pattern. Creates api/service.ts, api/mock.ts, hooks/use*.ts with React Query, and a component skeleton with all four UI states (loading/error/empty/populated). Reference pattern: auth feature for service/hook structure, useCourseRequests for mutations with cache invalidation. Use AFTER the feature plan is agreed on and BEFORE manual implementation.
---

# CodeLevel Feature Scaffold

Gerar o boilerplate completo de uma feature nova. Cria todos os arquivos da camada de dados seguindo o padrão canônico da feature `auth` e `courseRequests`.

## When to Use

- **Iniciando uma feature nova:** "Gerar scaffold para notificações"
- **Criando a camada de API:** "Criar api/hooks para vagas de instrutor"
- **Após o plan estar aprovado:** Execute depois de `codelevel-feature-plan`
- **Boilerplate pesado:** Quando você precisa de service + mock + hooks + skeleton sem escrever tudo à mão

Do NOT use when:
- A feature já existe parcialmente (use `codelevel-mock-to-api`)
- Você só precisa de um formulário sem lista (use `codelevel-form-generator`)
- A feature usa React Context como `AuthContext` — esse é o único caso que foge do padrão hooks; reproduza o padrão `auth` manualmente

## How to Request a Scaffold

```
Feature: [ex: notifications]
Caminho: [ex: src/features/notifications]
Base path do backend: [ex: /notifications]
Tipos: [cole os tipos do plan ou descreva os campos]
Operações: [list, get-by-id, mark-read, delete, create, update…]
Role de acesso: [ROLE_USER | ROLE_INSTRUCTOR | ROLE_ADMIN | todos]
Tem rota própria?: [sim/não — se sim, caminho ex: /notifications]
```

---

## Generated File Structure

Para uma feature `notifications`:

```
src/features/notifications/
  api/
    notification.service.ts    ← tipos + real service + toggle
    notification.mock.ts       ← mesmo contrato, dados em memória
  hooks/
    useNotifications.ts        ← hooks React Query individuais por operação
  components/
    NotificationList.tsx       ← skeleton com 4 estados
  pages/                       ← apenas se tem rota própria
    Notifications.tsx
```

---

## Generated Code Examples

### `api/notification.service.ts`

```typescript
import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockNotificationService } from './notification.mock';

// ── Types matching backend DTOs ──────────────────────────────────────────────

export type NotificationResponse = {
  id: number;
  recipientId: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
};

// ── Real service ─────────────────────────────────────────────────────────────

const realNotificationService = {
  async getAll(): Promise<NotificationResponse[]> {
    const res = await api.get('/notifications');
    return res.data;
  },

  async markRead(id: number): Promise<NotificationResponse> {
    const res = await api.post(`/notifications/${id}/read`);
    return res.data;
  },

  async deleteNotification(id: number): Promise<void> {
    await api.delete(`/notifications/${id}`);
  },
};

// ── Export: real or mock depending on VITE_USE_MOCK ─────────────────────────

export const notificationService =
  env.useMock ? mockNotificationService : realNotificationService;
```

---

### `api/notification.mock.ts`

```typescript
import type { NotificationResponse } from './notification.service';

let MOCK_NOTIFICATIONS: NotificationResponse[] = [
  {
    id: 1,
    recipientId: '00000000-0000-0000-0000-000000000002',
    type: 'COURSE_REQUEST_APPROVED',
    title: 'Solicitação aprovada',
    message: 'Sua solicitação de curso foi aprovada.',
    read: false,
    createdAt: new Date().toISOString(),
  },
];

export const mockNotificationService = {
  async getAll(): Promise<NotificationResponse[]> {
    return Promise.resolve([...MOCK_NOTIFICATIONS]);
  },

  async markRead(id: number): Promise<NotificationResponse> {
    MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.map(n =>
      n.id === id ? { ...n, read: true } : n
    );
    const found = MOCK_NOTIFICATIONS.find(n => n.id === id);
    if (!found) throw new Error('Notificação não encontrada');
    return Promise.resolve(found);
  },

  async deleteNotification(id: number): Promise<void> {
    MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.filter(n => n.id !== id);
    return Promise.resolve();
  },
};
```

---

### `hooks/useNotifications.ts`

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationService } from '../api/notification.service';

export const NOTIFICATION_KEYS = {
  all:    ['notifications', 'all'] as const,
  detail: (id: number) => ['notifications', 'detail', id] as const,
};

export const useNotifications = () =>
  useQuery({
    queryKey: NOTIFICATION_KEYS.all,
    queryFn: () => notificationService.getAll(),
  });

export const useMarkRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => notificationService.markRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATION_KEYS.all });
    },
  });
};

export const useDeleteNotification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => notificationService.deleteNotification(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATION_KEYS.all });
    },
  });
};
```

---

### `components/NotificationList.tsx` (skeleton com 4 estados)

```tsx
import { useNotifications } from '../hooks/useNotifications';
import { cn } from '@/shared/lib/utils';

export function NotificationList() {
  const { data, isLoading, isError } = useNotifications();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-16 rounded-lg bg-muted/50 animate-pulse" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-center text-destructive py-8">
        Erro ao carregar notificações.
      </p>
    );
  }

  if (!data || data.length === 0) {
    return (
      <p className="text-center text-muted-foreground py-8">
        Nenhuma notificação no momento.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {data.map((notification) => (
        <div
          key={notification.id}
          className={cn(
            'p-4 rounded-lg border border-border',
            !notification.read && 'border-primary/30 bg-primary/5'
          )}
        >
          <p className="font-medium">{notification.title}</p>
          {/* TODO: notification.message pode conter HTML — use <SafeHTML html={notification.message} /> */}
        </div>
      ))}
    </div>
  );
}
```

---

## Naming Conventions Applied

O scaffold aplica automaticamente:

| Artefato | Convenção | Exemplo |
|---|---|---|
| Service file | `<feature>.service.ts` | `notification.service.ts` |
| Mock file | `<feature>.mock.ts` | `notification.mock.ts` |
| Hooks file | `use<Feature>.ts` | `useNotifications.ts` |
| Query keys | `FEATURE_KEYS` (SCREAMING_SNAKE) | `NOTIFICATION_KEYS` |
| Component | `<Feature>List.tsx`, `<Feature>Item.tsx` | `NotificationList.tsx` |
| Mock array | `MOCK_<FEATURES>` | `MOCK_NOTIFICATIONS` |

---

## Conventions Enforced

- Mock sempre importa tipos de `.service.ts`, **nunca** redeclara
- Nenhum `dangerouslySetInnerHTML` gerado — campos HTML recebem `{/* TODO: use <SafeHTML /> */}`
- `cn()` sempre importado de `@/shared/lib/utils`
- Toast **não** importado automaticamente — comentário `// TODO: import { toast } from '@/shared/components/ui/sonner'` onde necessário
- Toda mutação inclui `onSuccess` com `invalidateQueries`
- Query keys usam `as const` em todas as tuplas

---

## After Generation

1. Revisar os tipos gerados contra os DTOs reais do backend
2. Preencher os `// TODO:` (SafeHTML, toasts, validações de negócio)
3. Usar `codelevel-form-generator` se a feature tiver formulário
4. Executar `codelevel-ui-reviewer` antes do commit

---

## Workflow

```
codelevel-feature-plan
  → codelevel-feature-scaffold    ← aqui (gerar boilerplate)
  → (preencher TODOs)
  → codelevel-form-generator      (se tiver formulário)
  → codelevel-ui-reviewer         (antes do commit)
```
