---
name: migration
description: Crea un archivo de migración SQL con timestamp en scripts/migrations/ y opcionalmente actualiza la entidad, repositorio y validador asociados.
argument-hint: <nombre-migracion>
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

# Crear Migración SQL

Generá una nueva migración SQL para el cambio `$ARGUMENTS`.

## Instrucciones

### Paso 1: Contexto
1. Leé las migraciones existentes en `scripts/migrations/` para entender el esquema actual.
2. Leé las entidades en `src/entities/` para entender los tipos actuales.
3. Si el usuario no describió qué cambio quiere, preguntale antes de continuar.

### Paso 2: Generar timestamp
Usá el formato `YYYYMMDDHHMMSS` basado en la fecha actual:
```bash
date +%Y%m%d%H%M%S
```

### Paso 3: Crear archivo de migración
Creá `scripts/migrations/{timestamp}_{nombre}.sql` con:

```sql
-- Migration: {nombre}
-- Created: {fecha}
-- Description: {descripción del cambio}

-- UP
{sentencias SQL}

-- Rollback (manual)
-- {sentencias para revertir}
```

**Reglas SQL:**
- Siempre incluir `IF NOT EXISTS` / `IF EXISTS` donde aplique
- Usar `snake_case` para nombres de tablas y columnas
- Incluir `created_at` y `updated_at` en tablas nuevas con defaults
- Agregar índices para foreign keys
- Incluir RLS policies si la tabla es nueva
- Comentar el rollback para referencia

### Paso 4: Sincronizar código (preguntar primero)
Preguntá al usuario si quiere que actualice los archivos de código:

1. **Entity** (`src/entities/`): agregar/modificar campos del type
2. **Repository** (`src/repositories/`): agregar/modificar insert types y queries
3. **Validator** (`src/lib/validators/`): agregar/modificar schema Zod
4. **Factory** (`tests/factories/`): agregar campos nuevos con defaults

### Paso 5: Verificar
```bash
npx tsc --noEmit
npx vitest run
```

### Paso 6: Resumen
Mostrá:
- Path de la migración creada
- Archivos modificados (si aplica)
- Instrucciones para aplicar la migración en Supabase
