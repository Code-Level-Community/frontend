---
name: codelevel-form-generator
description: Generate a complete React Hook Form + Zod form component following CodeLevel patterns. Creates the Zod schema, useForm wiring, shadcn/ui field components with inline error messages in Brazilian Portuguese, submit handler with loading state, and Sonner toasts on success and error. Use whenever a multi-field form with validation is needed.
---

# CodeLevel Form Generator

Gerar formulário completo com React Hook Form + Zod. Elimina o padrão manual de `useState` + validação artesanal visto em modais antigos do projeto.

## When to Use

- **Formulário multi-campo com validação:** "Gerar o form de solicitação de curso"
- **Form em modal (Dialog):** "Criar form de candidatura de instrutor dentro de um Dialog"
- **Edição de dados existentes:** "Form para editar perfil do usuário"
- **Qualquer form que envia dados para a API**

Do NOT use when:
- Campo de busca ou filtro simples (não vale a sobrecarga do schema)
- Form de login/signup (já existe em `Auth.tsx` com lógica de redirect específica)
- Input inline de rename (use `useState` local)

## How to Request a Form

```
Nome do form: [ex: CourseRequestForm]
Caminho: [ex: src/features/dashboard/components]
Campos:
  - nomeDoCampo: tipo (obrigatório/opcional) — regras de validação
  - ex: title: string (obrigatório) — mín 5, máx 100 chars
  - ex: categoryId: number (obrigatório)
  - ex: description: string (opcional) — máx 500 chars
  - ex: rating: number (obrigatório) — entre 1 e 5
Hook de mutação: [ex: useCreateCourseRequest]
Mensagem de sucesso: [ex: "Solicitação enviada com sucesso!"]
Mensagem de erro padrão: [ex: "Erro ao enviar solicitação."]
Wrapper: [Dialog | standalone]
```

---

## Generated Code Example

Para o request acima (`CourseRequestForm`, standalone):

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from '@/shared/components/ui/sonner';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Textarea } from '@/shared/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { useCreateCourseRequest } from '../hooks/useCourseRequests';

// ── Zod schema ────────────────────────────────────────────────────────────────

const courseRequestSchema = z.object({
  title: z
    .string()
    .min(5, 'O título deve ter pelo menos 5 caracteres')
    .max(100, 'O título deve ter no máximo 100 caracteres'),
  description: z
    .string()
    .max(500, 'A descrição deve ter no máximo 500 caracteres')
    .optional(),
  categoryId: z
    .number({ required_error: 'Selecione uma categoria' })
    .int()
    .positive(),
});

type CourseRequestFormValues = z.infer<typeof courseRequestSchema>;

// ── Component ─────────────────────────────────────────────────────────────────

interface CourseRequestFormProps {
  onSuccess?: () => void;
}

export function CourseRequestForm({ onSuccess }: CourseRequestFormProps) {
  const createMutation = useCreateCourseRequest();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CourseRequestFormValues>({
    resolver: zodResolver(courseRequestSchema),
  });

  const onSubmit = async (values: CourseRequestFormValues) => {
    try {
      await createMutation.mutateAsync(values);
      toast.success('Solicitação enviada com sucesso!');
      reset();
      onSuccess?.();
    } catch (error: any) {
      const message =
        error?.response?.data?.error ?? 'Erro ao enviar solicitação.';
      toast.error(message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

      {/* title */}
      <div className="space-y-2">
        <Label htmlFor="title">Título *</Label>
        <Input
          id="title"
          placeholder="Ex: Docker e Kubernetes"
          {...register('title')}
          className={errors.title ? 'border-destructive' : ''}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* description */}
      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          placeholder="Justifique sua solicitação..."
          rows={3}
          {...register('description')}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      {/* submit */}
      <Button
        type="submit"
        disabled={isSubmitting || createMutation.isPending}
        className="w-full"
      >
        {(isSubmitting || createMutation.isPending) && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        )}
        Enviar Solicitação
      </Button>

    </form>
  );
}
```

---

## Dialog-Wrapped Variant

Quando `Wrapper: Dialog`, o form é gerado dentro de `DialogContent`:

```tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog';

interface CourseRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CourseRequestModal({ open, onOpenChange }: CourseRequestModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Solicitar Novo Curso</DialogTitle>
        </DialogHeader>
        <CourseRequestForm onSuccess={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
```

---

## Select Fields

Para campos `Select` (ex: `categoryId`), o generator usa `Controller` de React Hook Form + o primitivo shadcn/ui — nunca `<select>` nativo:

```tsx
import { Controller } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';

// Dentro do form, onde categoryId é Controller:
<div className="space-y-2">
  <Label htmlFor="categoryId">Categoria *</Label>
  <Controller
    name="categoryId"
    control={control}
    render={({ field }) => (
      <Select
        onValueChange={(value) => field.onChange(Number(value))}
        value={field.value?.toString()}
      >
        <SelectTrigger className={errors.categoryId ? 'border-destructive' : ''}>
          <SelectValue placeholder="Selecione uma categoria" />
        </SelectTrigger>
        <SelectContent>
          {/* TODO: popular com useCategories() ou array estático */}
          <SelectItem value="1">Frontend</SelectItem>
          <SelectItem value="2">Backend</SelectItem>
        </SelectContent>
      </Select>
    )}
  />
  {errors.categoryId && (
    <p className="text-sm text-destructive">{errors.categoryId.message}</p>
  )}
</div>
```

---

## Zod Type Map

| Tipo do campo | Zod base | Validações comuns |
|---|---|---|
| `string` obrigatório | `z.string()` | `.min(n, msg)`, `.max(n, msg)`, `.email(msg)` |
| `string` opcional | `z.string().optional()` | `.max(n, msg)` |
| `number` obrigatório | `z.number({ required_error: msg })` | `.min(n, msg)`, `.max(n, msg)`, `.int()` |
| `boolean` | `z.boolean()` | — |
| `enum` | `z.enum(['A', 'B'])` | — |
| Confirmação de senha | `z.string()` + `.refine()` | Comparar com outro campo |

---

## Conventions Enforced

- `toast.success` / `toast.error` de Sonner (`@/shared/components/ui/sonner`) — **nunca** `useToast`
- Mensagens de erro em **português brasileiro**
- Submit button desabilitado quando `isSubmitting || mutation.isPending` (dupla proteção)
- Mensagem de erro do campo: `<p className="text-sm text-destructive">` abaixo do input
- `reset()` chamado após submit bem-sucedido
- `onSuccess?: () => void` prop para fechar modal ou fazer redirect
- `Select` shadcn com `Controller` (não `<select>` nativo)
- Erro da API: `error?.response?.data?.error ?? 'Mensagem padrão'`

---

## After Generation

1. Substituir os `// TODO: popular com ...` nos campos `Select`
2. Ajustar placeholder texts e labels para o contexto real
3. Adicionar campos ocultos ou `defaultValues` se for form de edição
4. Executar `codelevel-ui-reviewer` antes do commit

---

## Workflow

```
codelevel-feature-scaffold      (fornece o hook de mutação)
  → codelevel-form-generator    ← aqui (gerar form)
  → codelevel-ui-reviewer       (antes do commit)
```
