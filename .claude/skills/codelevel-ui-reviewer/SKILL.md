---
name: codelevel-ui-reviewer
description: Validate frontend code changes against all CodeLevel conventions and catch antipatterns before commit. Checks 10 rules: dangerouslySetInnerHTML, wrong toast library, token manipulation outside auth lib, useMutation without cache invalidation, wrong cn() import, hardcoded mock flag, missing .mock.ts file, query key format, auth route bypass, and mock data left in component. Produces severity-rated findings (ERROR/WARNING/INFO) with actionable fixes. Always run as the last step before git add.
---

# CodeLevel UI Reviewer

Validar alterações de código frontend contra todas as convenções do projeto. Executar **sempre como último passo** antes do commit — equivalente ao `codelevel-architecture-reviewer` do backend.

## When to Use

- **Antes de qualquer commit:** "Revisar este componente antes de commitar"
- **Após implementar uma feature:** "Validar a feature de notificações"
- **Em code review de PR:** "Verificar se segue nossas convenções"
- **Automaticamente:** última etapa de qualquer workflow de feature

**Input:** liste os arquivos a revisar, ou diga "revisar minhas últimas alterações" (lê o `git diff`).

Do NOT use on:
- Arquivos em `src/shared/components/ui/` (gerados pelo shadcn — não seguem as mesmas regras)
- Código legado não modificado da feature `auth` (ex: `Auth.tsx` usa `useToast` intencionalmente em código que não está sendo alterado)

---

## Checklist Rápido

| # | Regra | Severidade | Proibido | Correto |
|---|---|---|---|---|
| 1 | HTML cru | ERRO | `dangerouslySetInnerHTML` | `<SafeHTML html={x} />` |
| 2 | Toast legado em código novo | ERRO | `useToast` de `use-toast` | `toast.success/error` de Sonner |
| 3 | Token fora da auth lib | ERRO | `localStorage.setItem('accessToken', ...)` fora de `auth/api/` | Chamar `authApi.login()` |
| 4 | Mutation sem invalidação | AVISO | `useMutation` sem `onSuccess` invalidando queries | `onSuccess: () => qc.invalidateQueries(...)` |
| 5 | Import `cn()` errado | AVISO | `import { cn } from 'clsx'` ou path relativo | `import { cn } from '@/shared/lib/utils'` |
| 6 | Flag mock hardcoded | AVISO | `if (true)` ou `NODE_ENV === 'development'` para mock | `env.useMock ? mock : real` |
| 7 | Service sem `.mock.ts` | AVISO | `X.service.ts` sem `X.mock.ts` | Ambos os arquivos com mesmo contrato |
| 8 | Query key fora do padrão | INFO | `queryKey: 'courses'` ou `['getCourses']` | `['courses', 'all'] as const` |
| 9 | Rota `/auth/` sem bypass | INFO | Novo endpoint `/auth/*` não na lista de bypass | Verificar `isAuthRoute` em `src/shared/lib/axios.ts` |
| 10 | Mock data no componente | AVISO | `const mock* = ...` ou `useState([...dados fixos])` | Hook `use*` do diretório `hooks/` da feature |

---

## Detailed Rules

### Regra 1 — dangerouslySetInnerHTML

```
SEVERIDADE: ERRO
PADRÃO: Injeção direta de HTML
PROIBIDO: <div dangerouslySetInnerHTML={{ __html: content }} />
CORRETO:  <SafeHTML html={content} className="..." />
          importado de @/shared/components/SafeHTML
POR QUÊ: Risco de XSS; a sanitização com DOMPurify no SafeHTML é obrigatória
```

**Exemplo de finding:**
```
ERRO — HTML Cru
Arquivo: src/features/dashboard/components/DashboardAdmin.tsx
Linha:   87
Problema: dangerouslySetInnerHTML={{ __html: notification.message }}
Por quê: XSS — a API pode retornar HTML malicioso
Correção:
  import SafeHTML from '@/shared/components/SafeHTML';
  <SafeHTML html={notification.message} />
```

---

### Regra 2 — Toast library errada em código novo

```
SEVERIDADE: ERRO
PADRÃO: Uso de biblioteca de toast legada em código novo
PROIBIDO: import { useToast } from '@/shared/hooks/use-toast'
          const { toast } = useToast()
          toast({ title: "...", description: "..." })
CORRETO:  import { toast } from '@/shared/components/ui/sonner'
          toast.success("...")  ou  toast.error("...")
POR QUÊ: Sonner é o padrão atual; use-toast é legado e será removido
```

**Nota:** Se o arquivo em revisão é código pré-existente que não está sendo modificado (ex: `Auth.tsx`), não reportar este item.

---

### Regra 3 — Manipulação de token fora da auth lib

```
SEVERIDADE: ERRO
PADRÃO: Gravação de token fora dos arquivos autorizados
PROIBIDO: localStorage.setItem('accessToken', token)
          em qualquer arquivo exceto:
            src/features/auth/api/auth.service.ts
            src/features/auth/api/auth.mock.ts
CORRETO:  Chamar authApi.login() que gerencia o storage internamente
POR QUÊ: O ciclo de vida dos tokens pertence exclusivamente à camada de auth
```

---

### Regra 4 — useMutation sem invalidação de cache

```
SEVERIDADE: AVISO
PADRÃO: Mutation que não atualiza o cache após sucesso
PROIBIDO:
  return useMutation({
    mutationFn: (id: number) => service.deleteItem(id),
    // sem onSuccess
  });
CORRETO:
  return useMutation({
    mutationFn: (id: number) => service.deleteItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ITEM_KEYS.all });
    },
  });
POR QUÊ: Sem invalidação, a UI mostra dados desatualizados após a mutação
```

---

### Regra 5 — Import de `cn()` errado

```
SEVERIDADE: AVISO
PADRÃO: cn() importado de path errado
PROIBIDO: import { cn } from 'clsx'
          import { cn } from 'tailwind-merge'
          import { cn } from '../../../lib/utils'
          import { cn } from '../../shared/lib/utils'
CORRETO:  import { cn } from '@/shared/lib/utils'
POR QUÊ: O alias @/ garante resolução consistente; paths relativos quebram ao mover arquivos
```

---

### Regra 6 — Flag mock hardcoded

```
SEVERIDADE: AVISO
PADRÃO: Seleção entre real/mock sem usar env.useMock
PROIBIDO: if (true) { use mock
          if (process.env.NODE_ENV === 'development') { use mock
          const USE_MOCK = true;
CORRETO:  export const service = env.useMock ? mockService : realService;
          importando env de @/shared/config/env
POR QUÊ: VITE_USE_MOCK é a única fonte de verdade para o modo mock
```

---

### Regra 7 — Service sem `.mock.ts` correspondente

```
SEVERIDADE: AVISO
PADRÃO: Arquivo de service sem par mock
VERIFICAR: Se src/features/X/api/X.service.ts existe,
           src/features/X/api/X.mock.ts também deve existir
CORRETO:  Ambos os arquivos implementam o mesmo contrato de tipos
POR QUÊ: O toggle env.useMock só funciona se ambos os arquivos existem
```

---

### Regra 8 — Query key fora do padrão de tupla

```
SEVERIDADE: INFO
PADRÃO: Query key não segue a convenção de tupla
PROIBIDO: queryKey: ['courses']              // falta segmento de ação
          queryKey: ['getCourses']           // prefixo de verbo
          queryKey: 'courses'               // string, não array
CORRETO:  queryKey: ['courses', 'all'] as const
          queryKey: ['courses', 'detail', id] as const
POR QUÊ: Formato consistente permite invalidação wildcard segura
```

---

### Regra 9 — Nova rota `/auth/` sem bypass no interceptor

```
SEVERIDADE: INFO
PADRÃO: Endpoint de auth não listado na função de bypass
VERIFICAR: Se um novo endpoint começa com /auth/, verificar se está
           contemplado na função isAuthRoute em src/shared/lib/axios.ts
POR QUÊ: Rotas de auth não podem disparar o ciclo de refresh de token
```

---

### Regra 10 — Mock data deixado no componente

```
SEVERIDADE: AVISO
PADRÃO: Constantes mock hardcoded dentro de componente React
PROIBIDO:
  const mockStats = { totalUsers: 1234, ... };
  const [items, setItems] = useState([{ id: 1, nome: 'Hardcoded' }]);
CORRETO:  Usar hook useQuery do diretório hooks/ da feature
POR QUÊ: Dados hardcoded ignoram VITE_USE_MOCK=false e não refletem estado real
```

---

## Review Report Format

```
REVISÃO: AdminAnalytics.tsx

VIOLAÇÕES ENCONTRADAS: 3

[ERRO] HTML Cru
  Arquivo: src/features/dashboard/components/admin/AdminAnalytics.tsx
  Linha:   203
  Problema: dangerouslySetInnerHTML={{ __html: course.description }}
  Por quê: XSS — conteúdo de curso pode conter HTML malicioso
  Correção: <SafeHTML html={course.description} />

[AVISO] Mock data no componente
  Arquivo: src/features/dashboard/components/admin/AdminAnalytics.tsx
  Linhas:  44–99
  Problema: const userGrowthData = [...], const kpis = { ... } hardcoded
  Por quê: Dados estáticos ignoram a API real quando VITE_USE_MOCK=false
  Correção: Usar useUserGrowth(), usePlatformKpis() de hooks/useAnalytics.ts
            (usar codelevel-mock-to-api para gerar os arquivos necessários)

[INFO] Query key sem segmento de ação
  Arquivo: src/features/dashboard/hooks/useAnalytics.ts
  Linha:   8
  Problema: queryKey: ['analytics']
  Por quê: Impossível invalidar subsets sem o segmento de ação
  Correção: queryKey: ['analytics', 'kpis'] as const

RESUMO
------
Erros:   1 (corrigir antes do commit)
Avisos:  1 (corrigir antes do commit)
Infos:   1 (corrigir se possível)
Status:  ❌ REPROVADO

AÇÃO RECOMENDADA: Corrigir os erros. Reenviar para revisão.
```

---

## Checklist Before Commit

- [ ] Nenhum `dangerouslySetInnerHTML` em arquivos JSX/TSX
- [ ] Todas as notificações de toast usam Sonner em código novo
- [ ] Nenhuma gravação de `accessToken`/`refreshToken` fora de `auth/api/`
- [ ] Toda `useMutation` tem `onSuccess` com `invalidateQueries`
- [ ] `cn()` importado de `@/shared/lib/utils` em todos os componentes
- [ ] Service files usam `env.useMock ? mock : real`
- [ ] Todo `X.service.ts` tem seu `X.mock.ts` correspondente
- [ ] Query keys são arrays de 2-3 segmentos com `as const`
- [ ] Novos endpoints `/auth/*` verificados no interceptor bypass
- [ ] Nenhum `const mock* = ...` dentro de componentes React

---

## Workflow

```
(qualquer trabalho de feature completo)
  → codelevel-ui-reviewer    ← sempre por último, antes do git add
  → corrigir itens ERRO
  → commit
```
