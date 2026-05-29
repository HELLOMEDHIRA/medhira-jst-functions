# TypeScript Types

MEDHIRA JST Functions ships first-class TypeScript definitions.

## Exported Types

```ts
interface LocaleInterface {
  id: number;
  language: string;
  location: string | null;
  tag: string;
}

interface LocaleKeyInterface {
  [code: string]: LocaleInterface;
}

interface LocaleSearchOptions {
  exact?: boolean;
}
```

## Importing Types

```ts
import type {
  LocaleInterface,
  LocaleKeyInterface,
  LocaleSearchOptions,
} from 'medhira-jst-functions';

import {
  getLocaleByCode,
  getLocaleByLanguage,
  getLocaleList,
  isLocale,
} from 'medhira-jst-functions';
```

## Safe Lookup Pattern

```ts
import { getLocaleByCode, isLocale } from 'medhira-jst-functions';

function formatLocale(code: string): string {
  const locale = getLocaleByCode(code);

  if (!isLocale(locale)) {
    return 'Unknown locale';
  }

  return locale.location
    ? `${locale.language} (${locale.location})`
    : locale.language;
}
```

## Exact Language Search

```ts
import { getLocaleByLanguage } from 'medhira-jst-functions';

const englishOnly = getLocaleByLanguage('English', { exact: true });
```

## Next Section

- [Functions](./functions.md)
- [Architecture](../architecture.md)
