# Urban Hygiene Frontend

SPA para gestión de incidentes de higiene urbana.

## 🎯 Alcance

Dominio seleccionado: **Incidentes**. Se implementó una historia de usuario completa en 3 iteraciones:

1. **Listado con filtros** — Como operador quiero ver los incidentes y filtrarlos por status, tipo y zona para priorizar tareas.
2. **Detalle** — Como operador quiero ver el detalle de un incidente para evaluar su contexto.
3. **Creación** — Como operador quiero reportar un nuevo incidente desde la aplicación.

## 🚀 Stack

| Categoría | Tecnología |
|-----------|------------|
| Core | React 18 + TypeScript + Vite |
| Routing | React Router v6 |
| Estado servidor | TanStack React Query |
| Estado cliente | Redux Toolkit |
| Validación | Zod |
| UI | Tailwind CSS + Radix UI |
| Testing | Vitest + React Testing Library |
| Package manager | Bun |

## 📋 Features implementadas

### Listado de incidentes con filtros
- Filtros por `status`, `type` y `zoneId`
- Filtros persistidos en Redux (se mantienen al navegar)
- Actualización reactiva vía React Query al cambiar filtros
- Tabla con badges de color por status

### Detalle de incidente
- Vista completa con tipo, status, descripción, ubicación, zona y fecha
- Resolución del nombre de zona vía `/zones/:id`
- Navegación desde el listado (click en fila)

### Creación de incidente
- Formulario con validación client-side (Zod)
- Manejo de errores server-side (400 Bad Request)
- Invalidación automática de cache tras crear
- Redirección al listado al completar

## 🏗️ Decisiones técnicas

### ¿Por qué Redux Toolkit en lugar de Zustand?
El desafío sugiere Zustand como deseable, pero se eligió Redux Toolkit porque:
- Los filtros son estado compartido entre múltiples componentes (listado + formulario de filtros)
- Redux DevTools facilita el debug durante la entrevista
- RTK reduce el boilerplate clásico de Redux

### ¿Por qué queryKey descompuesto en `useIncidents`?
React Query compara el `queryKey` por referencia. Pasar un objeto `filters` causaba que no detectara cambios y la lista no se actualizara. Solución: descomponer en valores primitivos `["incidents", status, type, zoneId]`.

### ¿Por qué Radix UI Select con valor vacío para "Todos"?
Radix no maneja bien valores `undefined` en Select. Se usa string vacío `""` como valor centinela y se convierte a `undefined` antes de enviar al backend.

### ¿Por qué un solo dominio (Incidentes)?
El desafío pide implementar "las features más relevantes en el tiempo disponible". Se priorizó profundidad sobre amplitud: un dominio completo (listar, filtrar, detallar, crear) demuestra mejor el criterio técnico.

### Estructura de carpetas
```text
src/
├── features/incidents/components/  # Componentes del dominio
├── pages/                          # Rutas principales
├── store/                          # Redux slices
├── services/                       # Cliente API
├── hooks/                          # Custom hooks (React Query)
├── types/                          # Tipos + schemas Zod
└── test/                           # Setup de testing
```

## 📦 Setup

```bash
bun install
bun dev          # http://localhost:5173
bun run build    # Build producción
bun run test     # Tests
```

Requiere backend corriendo en `http://localhost:3000` (provisto por Urbetrack).

## 🧪 Testing

Tests del hook `useIncidents` que cubren:
- Fetch sin filtros
- Construcción de query string con filtros
- Manejo de errores de API

```bash
bun run test         # Una vez
bun run test:watch   # Modo watch
```

## 📝 Commits

```bash
docs: agregar README con decisiones técnicas y setup
test: agregar tests del hook useIncidents con Vitest + RTL
feat: implementar formulario de creación de incidente con validación Zod
feat: implementar vista de detalle de incidente
feat: implementar listado de incidentes con filtros
chore: configurar React Query, Redux Toolkit, tipos y cliente API
feat: estructura base con Tailwind y React Router
feat: inicializar proyecto con Vite + React + TypeScript
```
