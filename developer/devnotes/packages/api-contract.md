---
title: "@platform/api-contract"
section: "Packages"
order: 7
---

# @platform/api-contract

Typed API route contract for type-safe client-server communication.

**Location:** `packages/api-contract/src/`
**Import:** `@platform/api-contract`

## Exports

| Export | Purpose |
|--------|---------|
| `api` | Typed route definitions object |
| `errorSchemas` | Standard error response types |
| `buildUrl()` | URL builder utility for constructing API paths |

## Key File

- `routes.ts` — Defines the contract for all API routes with request/response types

## Usage

Apps consume the contract in their API route handlers to ensure request/response type safety across the monorepo.
