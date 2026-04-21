---
name: audit
description: Audita el código del proyecto contra las convenciones definidas en los CLAUDE.md de cada capa. Detecta violaciones de arquitectura, naming, patrones y reglas.
argument-hint: [capa-o-archivo]
allowed-tools: Read, Grep, Glob, Agent
---

# Auditoría de Convenciones

Realizá una auditoría completa del código contra las convenciones del proyecto.

## Instrucciones

1. **Leé todos los CLAUDE.md** del proyecto (root + cada subcarpeta de `src/`). Estos definen las reglas por capa.

2. **Auditá cada capa** buscando violaciones. Usá subagentes en paralelo para las capas independientes.

3. **Checklist por capa:**

### Entities (`src/entities/`)
- [ ] Usa `type` en vez de `interface`
- [ ] Herencia con `BaseEntity &` donde corresponda
- [ ] Un archivo por entidad, nombrado `{name}.entity.ts`
- [ ] Campos coinciden con columnas de la DB

### Config (`src/config/`)
- [ ] Solo objetos `as const`, sin funciones
- [ ] Sin lógica runtime
- [ ] Un config por concern

### Repositories (`src/repositories/`)
- [ ] Funciones standalone exportadas (no factory pattern)
- [ ] Try-catch en cada función
- [ ] Logging verbose con `performance.now()`
- [ ] Usa `maybeSingle()`, nunca `.single()` ni `PGRST116`
- [ ] Sin lógica de negocio

### Services (`src/services/`)
- [ ] Funciones standalone exportadas
- [ ] Usa transformers, no `.map()` inline para construir objetos de respuesta
- [ ] Logger scoped con `logger.service('name')`
- [ ] Sin acceso directo a DB (siempre vía repositories)
- [ ] Sin FormData ni HTTP concerns

### Actions (`src/actions/`)
- [ ] Directiva `'use server'`
- [ ] Validación Zod solo de campos críticos
- [ ] Try-catch obligatorio
- [ ] Auth check con `db.auth.getUser()`
- [ ] Logger scoped con `logger.action('name')`

### Components (`src/components/`)
- [ ] Named exports (no default exports)
- [ ] `'use client'` cuando usa hooks/events
- [ ] Atomic (`ui/`): solo props primitivas
- [ ] Feature: no importan actions directamente, las reciben como props

### Pages (`src/app/`)
- [ ] Patrón orchestrator: `page.tsx` (server) + `page.client.tsx` (client)
- [ ] `page.tsx` solo fetching, `page.client.tsx` maneja interacción

### Lib (`src/lib/`)
- [ ] Funciones puras en `utils/`
- [ ] Validators usan `appConfig` para límites

### Global
- [ ] `type` nunca `interface` en todo el proyecto
- [ ] Sin `interface` en ningún archivo `.ts` o `.tsx`

4. **Reportá** las violaciones encontradas en formato tabla:

| Archivo | Línea | Regla violada | Detalle |
|---------|-------|---------------|---------|

5. **Si se pasa un argumento** (`$ARGUMENTS`), auditá solo esa capa o archivo específico.

6. **Al final**, preguntá si querés que aplique los fixes automáticamente.

Target: $ARGUMENTS
