# Template — Next.js + Supabase + Claude Code

Template de proyecto con arquitectura por capas, convenciones documentadas, skills de Claude Code, y testing con Vitest.

## Stack

- **Framework**: Next.js 16 (App Router)
- **Auth + DB**: Supabase (OTP auth, PostgreSQL, RLS)
- **Styling**: Tailwind CSS 4
- **Validation**: Zod
- **Testing**: Vitest
- **Package Manager**: pnpm

## Uso

### 1. Copiar el template

```bash
cp -r template/ ../mi-nuevo-proyecto
cd ../mi-nuevo-proyecto
```

### 2. Personalizar

Archivos a editar:

| Archivo | Qué cambiar |
|---------|-------------|
| `package.json` | `name` del proyecto |
| `src/config/app.config.ts` | `name`, agregar limits del dominio |
| `src/config/routes.config.ts` | Agregar rutas específicas del proyecto |
| `src/app/layout.tsx` | `metadata.title`, `metadata.description` |
| `src/app/page.tsx` | Contenido de la home page |

### 3. Configurar entorno

```bash
cp .env.example .env.local
# Completar las variables con tus credenciales de Supabase
```

### 4. Instalar dependencias

```bash
pnpm install
```

### 5. Desarrollar

```bash
pnpm dev          # Dev server
pnpm test         # Correr tests
pnpm test:watch   # Tests en watch mode
pnpm build        # Build de producción
```

### 6. Crear tu primera entidad

Usá el skill de Claude Code:

```
/new-feature user-profile
```

Esto genera automáticamente: entity, repository, service, action, validator, factory y tests.

## Arquitectura

```
src/
├── app/           # Pages (server) + page.client.tsx (client orchestrator)
├── entities/      # Types que reflejan tablas de la DB
├── repositories/  # SQL resolvers (Supabase queries)
├── services/      # Lógica de negocio
├── actions/       # Server actions ('use server')
├── lib/           # Utilidades, logger, supabase clients, validators
├── config/        # Constantes y configuración (as const)
├── components/    # React components (ui/ + feature/)
└── types/         # Tipos globales compartidos

tests/
├── helpers/       # Mock DB, setup de Vitest
├── factories/     # Factories para crear entidades de test
├── services/      # Tests de services
└── actions/       # Tests de actions
```

Cada subcarpeta de `src/` tiene un `CLAUDE.md` con las convenciones de esa capa. Claude Code lee estos archivos automáticamente.

## Reglas globales

- **`type` nunca `interface`** — usar intersection (`&`) para herencia
- **Funciones standalone** — `export async function`, no factory pattern
- **Convenciones por capa** — leer el `CLAUDE.md` de cada capa antes de escribir código

## Convenciones por capa

| Capa | Regla clave |
|------|-------------|
| **Entities** | `type` con `BaseEntity &`, un archivo por entidad |
| **Repositories** | Try-catch, `maybeSingle()`, logging con timing |
| **Services** | Transformers (no `.map()` inline), no acceso directo a DB |
| **Actions** | `'use server'`, auth check, try-catch, respuesta tipada |
| **Config** | Solo `as const`, sin funciones |
| **Components** | Named exports, `'use client'` para hooks, actions como props |
| **Pages** | Orchestrator: `page.tsx` (server) + `page.client.tsx` (client) |
| **Tests** | Factories descriptivas, mock repos con `vi.mock()` |

## Skills de Claude Code

| Comando | Descripción |
|---------|-------------|
| `/audit` | Audita el código contra las convenciones de los CLAUDE.md |
| `/new-feature <nombre>` | Genera scaffolding completo para una nueva entidad |
| `/migration <nombre>` | Crea migración SQL con timestamp |
| `/test-coverage` | Encuentra funciones sin tests y los genera |

## Subagentes

| Agente | Función |
|--------|---------|
| `convention-checker` | Valida convenciones antes/después de editar |
| `test-runner` | Ejecuta tests + type-check, analiza errores |
| `sync-validator` | Verifica sincronización entre entity/repo/validator/factory |
