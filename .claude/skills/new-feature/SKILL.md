---
name: new-feature
description: Genera el scaffolding completo para una nueva feature/entidad siguiendo las convenciones del proyecto. Crea entity, repository, service, action, validator, pages, components, factory y tests.
argument-hint: <nombre-entidad>
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, Agent
---

# Scaffolding de Nueva Feature

Generá todos los archivos necesarios para la entidad `$ARGUMENTS` siguiendo las convenciones del proyecto.

## Instrucciones

### Paso 0: Validar argumento
Si no se proporcionó nombre de entidad, pedilo al usuario antes de continuar.

### Paso 1: Investigar convenciones
Leé los CLAUDE.md relevantes antes de generar código:
- `CLAUDE.md` (root) — reglas globales
- `src/entities/CLAUDE.md`
- `src/repositories/CLAUDE.md`
- `src/services/CLAUDE.md`
- `src/actions/CLAUDE.md`
- `src/lib/CLAUDE.md`
- `src/components/CLAUDE.md`
- `src/app/CLAUDE.md`
- `tests/CLAUDE.md`

Además, leé archivos existentes como referencia del patrón:
- Una entidad existente (ej: `src/entities/expense.entity.ts`)
- Un repositorio existente (ej: `src/repositories/expense.repository.ts`)
- Un servicio existente (ej: `src/services/expense.service.ts`)
- Un action existente (ej: `src/actions/expense.actions.ts`)
- Un validator existente (ej: `src/lib/validators/expense.schema.ts`)
- Una factory existente (ej: `tests/factories/expense.factory.ts`)
- Un test existente (ej: `tests/services/expense.service.test.ts`)

### Paso 2: Preguntar al usuario
Antes de generar, preguntá:
1. Qué campos tiene la entidad (nombre, tipo, nullable)
2. Si necesita página propia o solo CRUD dentro de groups
3. Si tiene relación con alguna entidad existente
4. Si la ruta de la nueva feature necesita funciones dinámicas en `src/lib/utils/routes.ts`

### Paso 3: Generar archivos
Creá los siguientes archivos en orden:

1. **Entity**: `src/entities/$0.entity.ts`
   - `type` con `BaseEntity &`
   - Campos según lo definido por el usuario

2. **Repository**: `src/repositories/$0.repository.ts`
   - Funciones standalone: `insert`, `findById`, `findAll`, `update`, `delete`
   - Try-catch, verbose logging, `maybeSingle()`

3. **Validator**: `src/lib/validators/$0.schema.ts`
   - Zod schema con `appConfig` para límites
   - Export del schema + tipo inferido

4. **Service**: `src/services/$0.service.ts`
   - Funciones standalone
   - Usa repository functions, no DB directo
   - Usa transformers si necesita mapear datos
   - Logger scoped

5. **Action**: `src/actions/$0.actions.ts`
   - `'use server'`
   - Validación Zod, auth check, try-catch
   - Logger scoped

6. **Routes** (si aplica):
   - Agregar constante en `src/config/routes.config.ts`
   - Agregar función en `src/lib/utils/routes.ts`

7. **Pages** (si aplica):
   - `src/app/(main)/.../$0/page.tsx` — server component
   - `src/app/(main)/.../$0/page.client.tsx` — client orchestrator

8. **Components** (si aplica):
   - `src/components/$0s/` — feature components
   - Reciben actions como props

9. **Factory**: `tests/factories/$0.factory.ts`
   - `create$Entity(overrides?)` con defaults
   - Variantes descriptivas

10. **Tests**:
    - `tests/services/$0.service.test.ts`
    - `tests/actions/$0.actions.test.ts`

### Paso 4: Verificar
Corré los siguientes comandos:
```bash
npx tsc --noEmit
npx vitest run
```

### Paso 5: Resumen
Mostrá un resumen de todos los archivos creados con sus paths.
