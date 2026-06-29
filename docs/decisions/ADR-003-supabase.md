# ADR-003: Supabase Integration

## Status

Approved

## Context

A production-grade SaaS requires auth providers, secure storage buckets, and a managed SQL database. Implementing auth providers and storage servers from scratch introduces security risks and maintenance overhead.

## Decision

We chose **Supabase** for database hosting (PostgreSQL), security authentication (Supabase Auth), and asset hosting (Supabase Storage).

## Consequences

- **Managed PostgreSQL**: Supabase hosts our core database on AWS/Vercel with low-latency linkups.
- **Row-Level Security (RLS)**: Fine-grained security access controls can be declared directly in the PostgreSQL engine.
- **Authentication**: Fully managed login workflows, oauth linkups (Google/GitHub), and session triggers without maintaining token servers.
- **Object Storage**: Bucket APIs to host user resources, notes, and avatars with signed-link parameters.
