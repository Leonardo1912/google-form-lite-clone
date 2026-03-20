# Google Forms Lite Clone

Production-minded monorepo solution for the Front-End Developer test task.

## Stack

- **Monorepo:** npm workspaces
- **Client:** React, TypeScript, Redux Toolkit, RTK Query, React Router, Tailwind CSS, Vite
- **Server:** Node.js, GraphQL Yoga, TypeScript, in-memory store
- **Codegen:** GraphQL Code Generator + RTK Query plugin

## Repository Structure

```text
.
├── client
│   ├── src
│   │   ├── app
│   │   ├── features
│   │   ├── pages
│   │   └── shared
│   └── codegen.ts
├── server
│   └── src
│       ├── modules
│       ├── schema
│       ├── store
│       └── utils
├── package.json
└── tsconfig.base.json
```

## Architecture Notes

### Front-end
- **RTK Query** is used for all server communication.
- **GraphQL code generation** is configured so form/query/mutation typings and hooks stay aligned with the schema.
- UI components are intentionally thin; business logic lives in:
  - `features/**/hooks`
  - `features/**/lib`
  - `features/**/model`
  - `shared/api`

### Back-end
- A **simple in-memory store** is used to satisfy the task requirements.
- GraphQL schema supports:
  - `Form`
  - `Question`
  - `Response`
  - `Answer`
- Service layer encapsulates creation, lookup, and submission logic.
- Validation protects against malformed answers and invalid question references.

## Getting Started

### Prerequisites
- Node.js **20+**
- npm **10+**

### Install dependencies

From the repository root:

```bash
npm install
```

### Run the project in development mode

```bash
npm run dev
```

This starts:
- **server** at `http://localhost:4000/graphql`
- **client** at `http://localhost:5173`

### Run only one workspace

```bash
npm run dev:server
npm run dev:client
```

### Build

```bash
npm run build
```

### Tests

```bash
npm run test
```

### Regenerate GraphQL typings / endpoints

```bash
npm run codegen
```

## Implemented Features

### Home page `/`
- list all forms
- navigate to fill a form
- navigate to responses
- create a new form

### Form builder `/forms/new`
- create form title / description
- add questions of type:
  - `TEXT`
  - `MULTIPLE_CHOICE`
  - `CHECKBOX`
  - `DATE`
- add / remove options for choice-based questions
- mark questions as required
- save form via GraphQL mutation

### Form filler `/forms/:id/fill`
- render fields by question type
- client-side validation for required questions
- submit answers via GraphQL mutation
- success / error feedback

### Responses `/forms/:id/responses`
- view all submissions
- map answers back to original questions
- render answers in a readable layout

## Important Trade-offs

- The server uses **in-memory storage**, so data resets when the server restarts.
- Reordering questions is represented as a visually arranged list; drag-and-drop was intentionally not added to keep scope focused.
- Generated GraphQL file is committed so the reviewer can inspect the final typed API layer without running codegen first.
- Canonical SDL is also committed in `server/src/schema/schema.graphql` to keep codegen deterministic.

## Suggested Review Path

1. `server/src/modules/forms/form.service.ts`
2. `server/src/schema/typeDefs.ts`
3. `client/src/shared/api/graphql.generated.ts`
4. `client/src/features/form-builder/model/builder.slice.ts`
5. `client/src/features/form-builder/hooks/useFormBuilder.ts`
6. `client/src/features/form-fill/hooks/useFormSubmission.ts`

## Example Workflow

1. Open the home page.
2. Create a new form with several question types.
3. Open the form fill page and submit answers.
4. Open the responses page to inspect submissions.

## Bonus Items Included

- client-side required-field validation
- lightweight tests for critical business logic

## Future Improvements

- persistent database
- drag-and-drop reordering
- richer analytics for responses
- edit existing forms
- response pagination / filtering

## Additional Documentation

- `docs/ARCHITECTURE.md` — design rationale, data flow, and key trade-offs
