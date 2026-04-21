---
name: test-coverage
description: Analiza la cobertura de tests del proyecto, identifica funciones sin testear en services y actions, y genera los tests faltantes usando las factories existentes.
argument-hint: [capa-o-archivo]
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, Agent
---

# Análisis de Cobertura de Tests

Analizá la cobertura de tests y generá los tests faltantes.

## Instrucciones

### Paso 1: Inventariar funciones exportadas
Buscá todas las funciones exportadas en:
- `src/services/*.ts` — todas las funciones `export async function`
- `src/actions/*.ts` — todas las funciones `export async function`

Si se pasó un argumento (`$ARGUMENTS`), limitá el análisis a esa capa o archivo.

### Paso 2: Inventariar tests existentes
Buscá todos los `describe` e `it` en:
- `tests/services/*.test.ts`
- `tests/actions/*.test.ts`

### Paso 3: Cruzar datos
Generá una tabla de cobertura:

| Función | Archivo | Tests | Estado |
|---------|---------|-------|--------|
| `createExpense` | `expense.service.ts` | 2 | Cubierta |
| `newFunction` | `expense.service.ts` | 0 | Sin tests |

### Paso 4: Generar tests faltantes
Para cada función sin tests:

1. Leé la implementación de la función
2. Leé las factories disponibles en `tests/factories/`
3. Leé el CLAUDE.md de tests (`tests/CLAUDE.md`) para las convenciones
4. Generá tests que:
   - Usen factories con nombres descriptivos (no objetos inline)
   - Mockeen repos con `vi.mock()`
   - Cubran: caso exitoso, errores, edge cases
   - Sigan el patrón de tests existentes en el mismo archivo

### Paso 5: Verificar
```bash
npx vitest run
npx tsc --noEmit
```

### Paso 6: Reporte final
Mostrá:
- Cantidad de funciones totales vs testeadas (antes y después)
- Tests nuevos generados
- Funciones que siguen sin tests (con justificación si aplica)
