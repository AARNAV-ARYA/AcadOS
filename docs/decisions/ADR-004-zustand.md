# ADR-004: Zustand State Management

## Status

Approved

## Context

Multiple application layouts (Navbar, Sidebar, theme triggers) must synchronize interactive view states. Using raw React Context triggers layout re-renders, while Redux adds excessive boilerplate and complexity.

## Decision

We chose **Zustand** as the global client state manager for UI indicators (theme toggling, modal operations, collapse indicators).

## Consequences

- **Minimal Boilerplate**: State stores are defined as hook structures, requiring no providers or wrappers.
- **Selective Re-rendering**: Component selection triggers re-renders only when chosen slices change.
- **Persistence Middleware**: Simple configuration to persist settings (like theme choice) directly in `localStorage`.
- **Decoupled Business Rules**: State values can be modified anywhere, including outside React contexts.
