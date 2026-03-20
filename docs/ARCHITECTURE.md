# Architecture Decisions

## Why npm workspaces
The task explicitly asks for a monorepo, but not for Turborepo/Nx.  
For a test task, `npm workspaces` gives the cleanest setup with minimum infrastructure overhead and zero reviewer friction.

## Why GraphQL Yoga
GraphQL Yoga is a lightweight way to expose a typed GraphQL API without introducing unnecessary transport boilerplate.
It keeps the server readable and focused on:
- schema
- resolvers
- service layer
- in-memory store

## Why RTK Query for GraphQL
The task explicitly requests Redux Toolkit and asks to consider code generation.
RTK Query provides:
- caching
- loading/error state
- invalidation
- generated typed endpoints

This lets the UI stay declarative while avoiding custom request orchestration.

## Separation of Concerns

### Client
- `pages/` — route-level composition only
- `features/**/components` — presentation
- `features/**/hooks` — orchestration and mutation flows
- `features/**/model` — Redux state and selectors
- `features/**/lib` — pure functions, mappers, validators
- `shared/api` — GraphQL transport + generated endpoints
- `shared/ui` — reusable primitives

### Server
- `schema/` — SDL + resolvers
- `modules/forms/` — domain logic for forms and responses
- `store/` — in-memory persistence
- `utils/` — technical helpers

## Validation Strategy
Validation exists on both sides:

### Client-side
- form builder checks for title / question title / missing options
- form filler checks required answers before submission

### Server-side
- validates unknown question IDs
- validates required answers
- validates allowed options for multiple choice / checkbox
- validates date format for date answers

This keeps UX smooth while still protecting server integrity.

## Data Flow
1. User creates a form in the builder.
2. Builder state lives in Redux slice.
3. Hook maps builder state into GraphQL mutation input.
4. Server normalizes and stores the form in memory.
5. Home page fetches forms through RTK Query cache.
6. Form filler fetches the form and submits typed answers.
7. Responses page fetches both form and responses and joins them in UI.

## Trade-offs
- Data is intentionally ephemeral because the task explicitly requests in-memory storage.
- No authentication because the task explicitly excludes it.
- No drag-and-drop question sorting to keep scope focused on required functionality.
- Generated GraphQL file is committed to keep the review deterministic.

## Easy Extension Points
- persistent database
- edit existing forms
- delete forms
- analytics view
- drag-and-drop ordering
- schema-level validation directives
- server-side tests for GraphQL HTTP layer
