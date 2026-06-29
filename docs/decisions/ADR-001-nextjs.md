# ADR-001: Next.js 15 (App Router)

## Status

Approved

## Context

AcadOS requires a highly performant, SEO-optimized, and type-safe web framework capable of scaling to 100,000+ users. The platform requires a mixture of public pages (search, landing pages, resources index) and secure client dashboards.

## Decision

We chose **Next.js 15** with the **App Router** as the primary web application framework.

## Consequences

- **Hybrid Rendering**: Next.js enables Server Components (RSC) by default, rendering markup on the server to optimize loading metrics (LCP) while using Client Components (`"use client"`) for interactivity.
- **Routing**: Folder-based routing simplifies page declarations.
- **Optimizations**: Automatic image compression, font pre-loading (e.g. Inter), and route pre-fetching are built in.
- **Node/React Compatibility**: Fully compatible with React 19, enabling advanced features like Server Actions and useOptimistic transitions.
