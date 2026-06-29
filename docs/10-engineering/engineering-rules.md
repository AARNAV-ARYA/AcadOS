# AcadOS Engineering Rules

Every developer working on AcadOS must adhere strictly to these rules to maintain codebase quality, scalability, and readability.

---

## 1. Code DRYness & Component Limits

- **No Duplicated Logic**: Extract shared algorithms, utility routines, or queries into helper services or custom hooks.
- **Component File Limits**: Keep files compact. Single component structures should ideally remain **under 200 lines**. If a component exceeds this practical length, decompose it into smaller helper components.
- **Single Responsibility**: Every module, hook, helper, or class should perform one clear function.

---

## 2. Layout & Design System

- **No Hardcoded Colors**: Hex codes or custom colors are strictly forbidden in UI pages or components. All styling classes must pull from the design system definitions (e.g. `bg-brand-primary`, `text-muted-foreground`, etc.).
- **No Hardcoded Spacing/Margins**: Inline margins, paddings, or gaps like `style={{ margin: '15px' }}` are not permitted. Utilize Tailwind spacing classes which map to our central design system variables.
- **No Inline Styles**: Never declare inline HTML styles unless dynamically computing layout geometry (like calculating progress percentage dimensions in JS).

---

## 3. Typing & Validation

- **Strict Typing**: Avoid utilizing `any` at all costs. Leverage strong TypeScript declarations for api returns, functions, and state definitions.
- **Every Form Validated**: Any user submission form must parse fields against a **Zod schema** before sending payloads.
- **Every API Validated**: Every API route handler must validate incoming request body parameters or queries against validation schemas.

---

## 4. Accessibility & UI Boundaries

- **Accessibility (A11y) by Default**: Ensure correct semantic tags (`main`, `nav`, `footer`, `header`) are used. Interactive elements must possess focus indicators and `aria-label` parameters when displaying without text labels.
- **Reusable UI Components**: When implementing interface panels, always compose them using our core atomic elements under `src/components/ui/` or `src/components/layout/`.
