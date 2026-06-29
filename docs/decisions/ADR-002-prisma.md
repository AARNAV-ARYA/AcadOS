# ADR-002: Prisma ORM

## Status

Approved

## Context

AcadOS needs to maintain high type safety from database schemas up to frontend presentation layers. We require a schema migration system and query interface that is maintainable and reduces database query errors.

## Decision

We chose **Prisma ORM** for database interaction and migration tracking.

## Consequences

- **Type Safety**: Prisma Client automatically generates TypeScript types directly from the database schema (`schema.prisma`).
- **Declarative Schemas**: All relationships, indexes, and tables are defined in a single human-readable file.
- **Migration Tracking**: Prisma Migrate tracks schema changes and automates table creations securely.
- **Testing**: Clean schema mocking capabilities during unit tests.
