# ADR-005: TanStack Query (React Query)

## Status

Approved

## Context

Client-side views must interact with remote APIs (fetching resources, updating user profiles). Manually tracking request status, retry counts, caching expirations, and loading triggers leads to duplicated logic.

## Decision

We chose **TanStack Query** as our data sync library.

## Consequences

- **Automated Caching**: Fetched assets are cached in memory. Subsequent calls fetch from cache immediately unless data is marked stale.
- **Loading & Error Telemetry**: Tracks requests, returning `isLoading`, `error`, `isFetching` hooks natively.
- **Request Merging**: Multiple component renders targeting the same key execute only a single HTTP request, deduplicating traffic.
- **Refetch Strategies**: Simple toggles for refetch-on-reconnect, custom retry intervals, and mutation triggers.
