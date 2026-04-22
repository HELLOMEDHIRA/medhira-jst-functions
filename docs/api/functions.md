# Functions

API reference for MEDHIRA JST Functions.

## getLocaleByCode

Get locale information by language code.

### Syntax

```js
const locale = getLocaleByCode(code);
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `code` | string | Language code (e.g., 'en', 'en-US', 'aa') |

### Returns

`LocaleInterface | string` - Locale object or error string

### Example

```js
import { getLocaleByCode } from 'medhira-jst-functions';

const locale = getLocaleByCode('aa');
// { id: 4096, language: 'Afar', location: null, tag: 'aa' }

const invalid = getLocaleByCode('xxx');
// 'Code is invalid !!!'
```

---

## getLocaleList

Get all available locales.

### Syntax

```js
const locales = getLocaleList();
```

### Returns

`LocaleKeyInterface` - Object with all locale codes as keys

### Example

```js
import { getLocaleList } from 'medhira-jst-functions';

const locales = getLocaleList();
// {
//   aa: { id: 4096, language: 'Afar', location: null, tag: 'aa' },
//   'aa-dj': { id: 4096, language: 'Afar', location: 'Djibouti', tag: 'aa-DJ' },
//   ...
// }
```

---

## getLocaleByLanguage

Search locales by language name.

### Syntax

```js
const results = getLocaleByLanguage(word);
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `word` | string | Language name to search (case-insensitive) |

### Returns

`LocaleInterface[] | []` - Array of matching locales

### Example

```js
import { getLocaleByLanguage } from 'medhira-jst-functions';

const english = getLocaleByLanguage('en');
// [
//   { id: 4096, language: 'English', location: 'World', tag: 'en-001' },
//   { id: 9225, language: 'English', location: 'Caribbean', tag: 'en-029' },
//   ...
// ]

const spanish = getLocaleByLanguage('Spanish');
// [
//   { id: 9226, language: 'Spanish', location: 'World', tag: 'es-419' },
//   { id: 8204, language: 'Spanish', location: 'Argentina', tag: 'es-AR' },
//   ...
// ]
```

---

## TypeScript Interfaces

```ts
interface LocaleInterface {
  id: number;
  language: string;
  location: string | null;
  tag: string;
}

interface LocaleKeyInterface {
  [key: string]: LocaleInterface;
}
```

## Next Section

- [User Language](../use-cases/user-language.md)