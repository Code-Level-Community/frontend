---
name: codelevel-mock-to-api
description: Migrate a component from hardcoded useState mock data to real API integration. Analyzes existing mock constants, maps them to backend endpoints, generates the service + mock + hooks files if they don't exist, and produces the exact diff to update the component. Primary targets: DashboardAdmin.tsx (mockStats, mockBugReports), DashboardInstructor.tsx (publishedCourses, draftCourses), AdminAnalytics.tsx (all chart data). Use when you see 'Mock data - Replace with real API calls' comments or useState with hardcoded arrays.
---

# CodeLevel Mock-to-API Migrator

Migrar componente de dados hardcoded (`useState` com constantes mockadas) para hooks React Query reais. Preserva os dados mock em `.mock.ts` para que `VITE_USE_MOCK=true` continue funcionando.

## When to Use

- **Conectando dashboard à API:** "Conectar AdminAnalytics à API real"
- **Substituindo mock data:** "Substituir mockStats em DashboardAdmin por dados reais"
- **Comentário visível no código:** `// Mock data - Replace with real API calls`
- **Constantes hardcoded em componente:** `const mockStats = { ... }` ou `const publishedCourses = [...]`
- **Após endpoint do backend ser implementado**

Do NOT use when:
- O endpoint do backend ainda não existe (use `codelevel-feature-plan` primeiro)
- O componente já usa um hook mas a query está desatualizada — isso é problema de cache invalidation
- Feature `auth` — o `AuthContext` é intencional, não é mock

## Known Migration Targets

| Componente | Variáveis mock | Endpoint provável |
|---|---|---|
| `DashboardAdmin.tsx` | `mockStats`, `activeUsers`, `mockContentRequests`, `mockBugReports` | `GET /admin/stats`, `GET /admin/users/active`, `GET /course-requests`, `GET /bug-reports` |
| `AdminAnalytics.tsx` | `userGrowthData`, `engagementByCategory`, `progressDistribution`, `weeklyActivity`, `topCourses`, `topUsers` | `GET /analytics/platform` |
| `DashboardInstructor.tsx` | `publishedCourses`, `draftCourses`, `forumQuestions` | `GET /courses/mine`, `GET /community/questions` |

## How to Request a Migration

```
Componente: [ex: src/features/dashboard/components/admin/AdminAnalytics.tsx]
Variáveis mock a substituir: [ex: userGrowthData, kpis, topCourses]
Endpoint do backend: [ex: GET /analytics/platform ou "desconhecido"]
Role de acesso: [ex: ROLE_ADMIN]
Service existente: [ex: src/features/dashboard/api/analytics.service.ts ou "nenhum"]
```

---

## Migration Process

### Passo 1 — Relatório de Análise

Antes de gerar qualquer arquivo, produz uma tabela mapeando cada variável:

| Variável mock | Shape | Endpoint proposto | Método do service |
|---|---|---|---|
| `kpis` | `{ mau, dau, retencao, nps }` | `GET /analytics/kpis` | `getPlatformKpis(): Promise<PlatformKpis>` |
| `userGrowthData` | `{ month, novos, ativos }[]` | `GET /analytics/user-growth` | `getUserGrowth(): Promise<UserGrowthPoint[]>` |
| `topCourses` | `{ nome, inscritos, conclusao }[]` | `GET /analytics/top-courses` | `getTopCourses(): Promise<TopCourse[]>` |

Se o endpoint é desconhecido, propõe um caminho razoável e marca com `// TODO: confirmar com o backend`.

---

### Passo 2 — Arquivos Gerados

**`api/analytics.service.ts`** (se não existir):

```typescript
import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockAnalyticsService } from './analytics.mock';

// ── Types ────────────────────────────────────────────────────────────────────

export type PlatformKpis = {
  mau: number;
  dau: number;
  retencao: number;
  nps: number;
  taxaConclusao: number;
  tempoMedio: number;
};

export type UserGrowthPoint = {
  month: string;
  novos: number;
  ativos: number;
};

export type TopCourse = {
  nome: string;
  inscritos: number;
  conclusao: number;
};

// ── Real service ─────────────────────────────────────────────────────────────

const realAnalyticsService = {
  async getPlatformKpis(): Promise<PlatformKpis> {
    const res = await api.get('/analytics/kpis'); // TODO: confirmar endpoint
    return res.data;
  },

  async getUserGrowth(): Promise<UserGrowthPoint[]> {
    const res = await api.get('/analytics/user-growth');
    return res.data;
  },

  async getTopCourses(): Promise<TopCourse[]> {
    const res = await api.get('/analytics/top-courses');
    return res.data;
  },
};

// ── Export ────────────────────────────────────────────────────────────────────

export const analyticsService =
  env.useMock ? mockAnalyticsService : realAnalyticsService;
```

**`api/analytics.mock.ts`** — dados extraídos verbatim das constantes hardcoded do componente:

```typescript
// Data migrated from AdminAnalytics.tsx hardcoded constants
import type { PlatformKpis, UserGrowthPoint, TopCourse } from './analytics.service';

const MOCK_KPIS: PlatformKpis = {
  mau: 8420,
  dau: 1250,
  retencao: 68,
  nps: 72,
  taxaConclusao: 45,
  tempoMedio: 2.3,
};

const MOCK_USER_GROWTH: UserGrowthPoint[] = [
  { month: 'Jan', novos: 120, ativos: 890 },
  // ... copiado exatamente do componente original
];

export const mockAnalyticsService = {
  async getPlatformKpis(): Promise<PlatformKpis> {
    return Promise.resolve(MOCK_KPIS);
  },

  async getUserGrowth(): Promise<UserGrowthPoint[]> {
    return Promise.resolve([...MOCK_USER_GROWTH]);
  },
};
```

**`hooks/useAnalytics.ts`**:

```typescript
import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '../api/analytics.service';

export const ANALYTICS_KEYS = {
  kpis:       ['analytics', 'kpis'] as const,
  userGrowth: ['analytics', 'userGrowth'] as const,
  topCourses: ['analytics', 'topCourses'] as const,
};

export const usePlatformKpis = () =>
  useQuery({
    queryKey: ANALYTICS_KEYS.kpis,
    queryFn:  () => analyticsService.getPlatformKpis(),
    staleTime: 5 * 60 * 1000, // 5 min para dados de analytics
  });

export const useUserGrowth = () =>
  useQuery({
    queryKey: ANALYTICS_KEYS.userGrowth,
    queryFn:  () => analyticsService.getUserGrowth(),
    staleTime: 5 * 60 * 1000,
  });
```

---

### Passo 3 — Diff Exato do Componente

Mostra exatamente o que remover e o que adicionar — linha por linha:

**REMOVER** (constantes hardcoded):
```typescript
// REMOVER estas linhas de AdminAnalytics.tsx:
const kpis = { mau: { valor: 8420, ... }, ... };
const userGrowthData = [{ month: 'Jan', novos: 120, ativos: 890 }, ...];
const topCourses = [...];
```

**ADICIONAR** no topo do componente (imports):
```typescript
import { usePlatformKpis, useUserGrowth, useTopCourses } from '../hooks/useAnalytics';
```

**ADICIONAR** no corpo do componente:
```typescript
const { data: kpisData, isLoading: kpisLoading } = usePlatformKpis();
const { data: userGrowthData = [] } = useUserGrowth();
const { data: topCourses = [] } = useTopCourses();

if (kpisLoading) {
  return <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="h-32 rounded-lg bg-muted/50 animate-pulse" />)}</div>;
}
```

**SUBSTITUIR** usos das variáveis:
```typescript
// Antes:  kpis.mau.valor
// Depois: kpisData?.mau ?? 0
```

---

## Conventions Enforced

- Mock **preservado** em `.mock.ts` (nunca deletado) — `VITE_USE_MOCK=true` continua funcionando
- Comentário `// Mock data - Replace with real API calls` **removido** do componente após migração
- Se o componente usa `useToast` de Radix, é **substituído** por `toast` de Sonner durante a migração
- `useState` mutations que não foram migradas recebem comentário explícito:
  ```typescript
  // TODO: wire <variavel> to real API endpoint
  ```
- `staleTime: 5 * 60 * 1000` aplicado automaticamente para dados de analytics (muda raramente)
- Dados migrados para o mock com comentário `// Data migrated from <Componente>.tsx`

---

## After Migration

1. Verificar que os endpoints propostos estão corretos com o backend
2. Substituir os `// TODO: confirmar endpoint` com as rotas reais
3. Rodar `npm run type-check` para verificar compatibilidade de tipos
4. Testar com `VITE_USE_MOCK=true` (deve funcionar igual ao antes) e `VITE_USE_MOCK=false`
5. Executar `codelevel-ui-reviewer` antes do commit

---

## Workflow

```
(componente com dados mockados em useState)
  → codelevel-feature-plan        (se endpoint desconhecido)
  → codelevel-mock-to-api         ← aqui (migrar)
  → codelevel-ui-reviewer         (antes do commit)
```
