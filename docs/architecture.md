# Architecture

Overview of how MEDHIRA JST Functions is structured and how lookups flow through the package.

## Package Layout

```mermaid
flowchart TB
    subgraph Public["Public Entry Point"]
        I[index.ts]
    end

    subgraph Internal["Internal Modules"]
        C[constants/LocaleCodes.ts]
        T[interfaces/LocaleInterfaces.ts]
    end

    subgraph Published["Published to npm"]
        L[lib/index.js]
        LC[lib/constants/LocaleCodes.js]
        LI[lib/interfaces/LocaleInterfaces.js]
    end

    I --> C
    I --> T
    I --> L
    C --> LC
    T --> LI
```

Only compiled files under `lib/` are published. Source files, tests, and documentation build artifacts stay out of the npm package.

## Lookup Flow

```mermaid
sequenceDiagram
    participant App
    participant API as getLocaleByCode
    participant Data as LocaleCodesList

    App->>API: getLocaleByCode("en-US")
    API->>API: trim + lowercase
    API->>Data: lookup "en-us"
    alt Found
        Data-->>API: LocaleInterface
        API-->>App: locale object
    else Missing
        API-->>App: null
    end
```

## Data Model

Each locale entry contains:

| Field | Type | Description |
|---|---|---|
| `id` | number | Windows LCID identifier |
| `language` | string | Human-readable language name |
| `location` | string \| null | Region or country when available |
| `tag` | string | Canonical BCP-47 style locale tag |

Lookup keys in the dataset are lowercase, such as `en-us`, while the `tag` field preserves canonical casing like `en-US`.

## Immutability

`getLocaleList()` returns a shallow copy of the dataset so application code cannot mutate internal package state. Lookup helpers read from the internal dataset directly but never expose it by reference.

## Data Source

The locale dataset is derived from Windows LCID / locale identifier mappings and normalized for JavaScript consumption. Run the validation script locally to verify dataset integrity:

```bash
npm run validate:locales
```

## Runtime Targets

- Node.js 18+
- React Native 0.81+
- Expo SDK 52+
- Any bundler or runtime that supports CommonJS imports

## Next Section

- [Functions](./api/functions.md)
- [Installation](./getting-started/installation.md)
