# AcadOS Architectural Guidelines

This document outlines the architectural patterns, folder structures, naming conventions, and dependency boundaries established to ensure AcadOS scales to 100,000+ users while maintaining a clean, robust, and reviewable codebase.

---

## 1. Core Architectural Layers

AcadOS uses a strictly segregated multi-layered architectural model:

```mermaid
graph TD
  UI[Presentation Layer: React Components] --> Features[Feature-Sliced Modules]
  Features --> Domain[Domain Layer: Entities, Interfaces & Rules]
  Features --> Repositories[Data Access Layer: Repositories]
  Repositories --> DB[(PostgreSQL / Database)]
  UI --> Store[State Layer: Zustand Store]
  UI --> Query[Server Sync Layer: TanStack Query]
  UI --> Validation[Validation Layer: Zod schemas]
```

### Presentation Layer (`src/components/`, `src/app/`)

- Contains generic, stateless, visual-only components (buttons, input wraps, dialogs).
- **Rule**: Presentation components MUST NOT import Prisma, feature internal models, or embed complex business rules. They only translate design system rules to visual displays.

### Feature-Sliced Modules (`src/features/`)

- A modular context representing a single business capability (e.g. `auth`, `dashboard`, `subjects`, `resources`, `search`, `admin`).
- Each feature module owns its sub-assets strictly:
  - `components/`: Feature-specific views.
  - `hooks/`: Custom state or query selectors.
  - `api/`: API integration handlers.
  - `types/`: Feature specific declarations.
  - `utils/`: Core algorithmic code.
  - `validators/`: Zod request schemas.
  - `constants/`: Constant fields.

### Domain Layer (`src/domain/`)

- Represents the core business models (entities, rules, and core actions).
- **Rule**: This layer is pure TypeScript and MUST NOT depend on React, Next.js, or any layout tools.

### Repository Layer (`src/server/repositories/`)

- Isolates Prisma queries and database interactions.
- **Rule**: Never call Prisma or direct database connectors inside Next.js page files or API route handlers. All database transactions must flow through matching repositories.

---

## 2. Dependency Rules

To maintain high isolation, the following constraints are strictly enforced:

1. **No Cross-Feature Imports**: A file inside `src/features/feature-a/` cannot import from `src/features/feature-b/` directly. Share shared helpers via `src/domain/` or the generic utility layer instead.
2. **Business-Free Shared Components**: Components in `src/components/ui/` must remain generic and customizable. No reference to users, subjects, or auth sessions is allowed inside them.
3. **Database Isolation**: The presentation layer is forbidden from importing database schemas, Prisma client, or executing queries. Only server repository modules can interface with database APIs.

---

## 3. Naming Conventions

To guarantee consistency, all assets must match the naming directory:

- **Folders**: Lowercase kebab-case (`components/navigation/`, `features/auth/`).
- **React Components**: PascalCase (`Button.tsx`, `ThemeToggle.tsx`).
- **Hooks**: camelCase prefixed with "use" (`useThemeStore.ts`, `useSearchQuery.ts`).
- **Files/Variables**: camelCase or kebab-case (`site-metadata.ts`, `queryClient.ts`, `siteConfig`).
- **Constants**: UPPER_SNAKE_CASE (`DATABASE_URL`, `STALE_TIME_DEFAULT`).

---

## 4. Data Validation and Error Isolation

- All incoming request payloads (APIs, forms, query strings) are parsed against **Zod schemas** inside `src/lib/validation/` or a feature's `validators/` directory.
- Throw typed classes extending `AppError` on custom errors (e.g., `ValidationError`, `UnauthorizedError`, `NotFoundError`, `ForbiddenError`) to output descriptive responses to users and feed structured logs.
- Centralize all messages through our custom `logger`. Calling standard `console.log` directly in component templates is forbidden.
