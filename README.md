<p align="center">
  <img src="https://raw.githubusercontent.com/HELLOMEDHIRA/medhira/main/assets/medhira-logo.png" alt="MEDHIRA Logo" width="180"/>
</p>

<h1 align="center">medhira-jst-functions</h1>

<p align="center">
  <strong>Zero-dependency locale utilities for JavaScript and TypeScript</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/medhira-jst-functions"><img src="https://img.shields.io/npm/v/medhira-jst-functions.svg?style=flat-square" alt="npm version"/></a>
  <a href="https://www.npmjs.com/package/medhira-jst-functions"><img src="https://img.shields.io/npm/l/medhira-jst-functions.svg?style=flat-square" alt="License"/></a>
  <a href="https://medhira-jst-functions.readthedocs.io"><img src="https://img.shields.io/badge/docs-readthedocs-blue?style=flat-square" alt="Documentation"/></a>
  <a href="https://github.com/HELLOMEDHIRA/medhira-jst-functions"><img src="https://img.shields.io/github/stars/HELLOMEDHIRA/medhira-jst-functions?style=flat-square" alt="GitHub stars"/></a>
</p>

<p align="center">
  Lookup, list, and search 800+ locale entries with full TypeScript support.<br/>
  Works in Node.js, React Native, and Expo.
</p>

---

## Features

| | |
|---|---|
| **Locale lookup** | Resolve BCP-47 style codes such as `en-us` or `en-US` |
| **Language search** | Find locales by language name with substring or exact matching |
| **Complete dataset** | 828 locale entries with language, location, tag, and LCID id |
| **TypeScript ready** | Exported types and `isLocale()` type guard |
| **Zero dependencies** | Lightweight runtime with no external packages |
| **Immutable API** | Public helpers never expose mutable internal state |

## Architecture

```mermaid
flowchart LR
    A[Your App] --> B[getLocaleByCode]
    A --> C[getLocaleList]
    A --> D[getLocaleByLanguage]
    B --> E[(Locale Dataset)]
    C --> E
    D --> E
    B --> F[LocaleInterface | null]
    C --> G[LocaleKeyInterface copy]
    D --> H[LocaleInterface array]
```

## Installation

```bash
npm install medhira-jst-functions
```

```bash
yarn add medhira-jst-functions
```

```bash
pnpm add medhira-jst-functions
```

```bash
npx expo install medhira-jst-functions
```

## Quick Start

```js
import {
  getLocaleByCode,
  getLocaleList,
  getLocaleByLanguage,
  isLocale,
} from 'medhira-jst-functions';

const locale = getLocaleByCode('en-US');

if (isLocale(locale)) {
  console.log(`${locale.language} (${locale.location})`);
  // English (United States)
}

console.log(Object.keys(getLocaleList()).length);
// 828

console.log(getLocaleByLanguage('Spanish', { exact: true }).length);
// 28
```

## API

| Function | Description | Returns |
|---|---|---|
| `getLocaleByCode(code)` | Lookup by locale code, case-insensitive | `LocaleInterface \| null` |
| `getLocaleList()` | Get all locales as a safe copy | `LocaleKeyInterface` |
| `getLocaleByLanguage(word, options?)` | Search by language name | `LocaleInterface[]` |
| `isLocale(value)` | Type guard for nullable lookup results | `boolean` |

Full reference: [Documentation](https://medhira-jst-functions.readthedocs.io)

## Use Cases

### User language selection

```js
import { getLocaleByCode, isLocale } from 'medhira-jst-functions';

const userLang = navigator.language ?? 'en-US';
const locale = getLocaleByCode(userLang);

if (isLocale(locale)) {
  console.log(`Selected: ${locale.language} (${locale.location})`);
}
```

### Language dropdown

```js
import { getLocaleList } from 'medhira-jst-functions';

const options = Object.entries(getLocaleList()).map(([code, info]) => ({
  value: code,
  label: info.location ? `${info.language} (${info.location})` : info.language,
}));
```

## Documentation

- [Installation](https://medhira-jst-functions.readthedocs.io/en/latest/getting-started/installation/)
- [Quick Start](https://medhira-jst-functions.readthedocs.io/en/latest/getting-started/quick-start/)
- [API Reference](https://medhira-jst-functions.readthedocs.io/en/latest/api/functions/)
- [Architecture](https://medhira-jst-functions.readthedocs.io/en/latest/architecture/)
- [Contributing](https://medhira-jst-functions.readthedocs.io/en/latest/about/contributing/)

## Development

```bash
npm install
npm test
npm run lint
npm run build
npm run validate:locales
```

## Contributing

Contributions are welcome. Please open an issue or pull request on GitHub.

## Sponsor & Support

To keep this library maintained and up-to-date, please consider sponsoring it on GitHub.

For private support or customization help, contact **hello.medhira@gmail.com**.

## About MEDHIRA

**MEDHIRA** — Engineering Intelligence Across Everything

- Website: [medhira.readthedocs.io](https://medhira.readthedocs.io/en/latest/)
- GitHub: [HELLOMEDHIRA](https://github.com/HELLOMEDHIRA)
- Email: hello.medhira@gmail.com

## License

Apache-2.0 — see [LICENSE](LICENSE).

---

Made with passion by MEDHIRA
