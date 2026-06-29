# AcadOS

AcadOS is a production-grade, stateful SaaS application designed for modern academic management, resource sharing, and learning discovery. Built to scale to 100,000+ users, it enforces strict architectural boundaries, a robust design system, and feature-first boundaries.

---

## Technical Stack
- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS v4, TypeScript
- **State Management**: Zustand (UI and persist states)
- **Data Fetching**: TanStack Query v5 (React Query)
- **Backend/ORM**: Next.js Route Handlers, PostgreSQL, Prisma ORM
- **Testing**: Vitest, React Testing Library, JSDOM
- **Code Style**: ESLint, Prettier

---

## Project Directory Structure

The codebase is organized following a strict multi-layered, feature-sliced architectural convention:

```
.github/
  workflows/                # GitHub Actions CI templates
prisma/                     # Database schema definition
docs/                       # Architecture, decisions, security and engineering logs
src/
  app/                      # Next.js route router pages (and api/v1/ endpoints)
  components/               # Generic visual components
    ui/                     # Atomic inputs (Buttons, Cards, Inputs)
    layout/                 # Structural framing elements (Footer, PageContainer)
    navigation/             # Site nav panels (Navbar, Sidebar)
    common/                 # Shared widgets (Logo, ThemeToggle, SectionHeader)
  design-system/            # UI design tokens (Single source of truth)
  domain/                   # React-free business model entities and rules
  features/                 # Feature-sliced context directories (auth, search, admin, etc.)
  lib/                      # Third-party integrations (Query client, validation helper, logger)
  config/                   # App environments, features config, site parameters
  metadata/                 # Page SEO, manifests, Open Graph configurations
  providers/                # Composed client React contexts
  server/                   # API utilities, permissions middleware, database repositories
  store/                    # Zustand stores
  types/                    # Strong typing declarations
  utils/                    # Utility categorizations (string, date, array, browser, etc.)
```

---

## Getting Started

### Prerequisites
- Node.js >= 20.0.0
- npm >= 10.0.0

### Installation
1. Clone the repository and navigate to the project directory:
   ```bash
   git clone https://github.com/acados/acados.git
   cd acados
   ```

2. Install package dependencies:
   ```bash
   npm install
   ```

3. Setup environment configuration:
   ```bash
   cp .env.example .env
   ```
   *(Update the `.env` variables with your local database connection values if required)*

4. Execute database migration setup:
   ```bash
   npx prisma generate
   ```

5. Launch the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

---

## Package Scripts

Execute the following commands during development and review:

- **`npm run dev`**: Launches Next.js dev server on port 3000.
- **`npm run build`**: Compiles and bundles production static and server builds.
- **`npm run lint`**: Executes ESLint checks to verify code styling.
- **`npm run typecheck`**: Runs compiler-level type checking using TypeScript.
- **`npm run format`**: Formats files with Prettier rules.
- **`npm run test`**: Runs unit and component test suites with Vitest.

---

## Architecture and Engineering Rules

Refer to the documentation inside the `/docs` folder for detailed rules:
- **Architecture Flow**: [/docs/architecture.md](file:///Users/aarnavarya/Documents/AcadOS/docs/architecture.md)
- **Engineering Rules**: [/docs/10-engineering/engineering-rules.md](file:///Users/aarnavarya/Documents/AcadOS/docs/10-engineering/engineering-rules.md)
- **Security Checklists**: [/docs/09-security/security-checklist.md](file:///Users/aarnavarya/Documents/AcadOS/docs/09-security/security-checklist.md)
- **Architecture Decision Records**: [/docs/decisions/](file:///Users/aarnavarya/Documents/AcadOS/docs/decisions/)
