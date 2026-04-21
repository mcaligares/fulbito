# Claude Code — Skills, Subagentes y Hooks

## Estructura

```
.claude/
├── settings.json              # Hooks y configuración
├── skills/                    # Comandos /slash invocables
│   ├── audit/SKILL.md         # /audit — auditoría de convenciones
│   ├── new-feature/SKILL.md   # /new-feature — scaffolding de features
│   ├── migration/SKILL.md     # /migration — crear migraciones SQL
│   └── test-coverage/SKILL.md # /test-coverage — analizar cobertura
├── agents/                    # Subagentes especializados
│   ├── convention-checker.md  # Verificador de convenciones
│   ├── test-runner.md         # Ejecutor de tests
│   └── sync-validator.md      # Validador de sincronización
└── hooks/                     # Scripts de hooks
```

## Skills

| Comando | Descripción | Ejemplo |
|---------|-------------|---------|
| `/audit` | Audita código contra los CLAUDE.md | `/audit services` |
| `/new-feature` | Scaffolding completo de entidad | `/new-feature category` |
| `/migration` | Crea migración SQL con timestamp | `/migration add-users-table` |
| `/test-coverage` | Detecta y genera tests faltantes | `/test-coverage` |

## Subagentes

| Agente | Cuándo se usa | Qué hace |
|--------|---------------|----------|
| `convention-checker` | Antes/después de editar código | Valida reglas de los CLAUDE.md |
| `test-runner` | Después de escribir código | Corre `vitest` + `tsc`, analiza errores |
| `sync-validator` | Al modificar entidades/schema | Verifica sync entre entity/repo/validator/factory |

## Hooks

| Evento | Acción |
|--------|--------|
| `Stop` | Notificación macOS al terminar tarea |

## Cómo se relacionan

```
/new-feature → SKILL expande instrucciones
  │
  ├─→ sync-validator (entiende tipos actuales)
  ├─→ Claude genera entity → repo → service → action → tests
  ├─→ convention-checker (valida cada capa)
  └─→ test-runner (vitest + tsc)
```

- **Skills** = interfaz (qué querés hacer)
- **Subagentes** = maquinaria interna (cómo lo hace)
- **Hooks** = automatización determinista (siempre pasa)
