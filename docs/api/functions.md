# Functions

API reference for MEDHIRA JST Functions.

## getLocaleByCode

Get locale information by language code. Input is trimmed and matched case-insensitively.

### Syntax

```js
const locale = getLocaleByCode(code);
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `code` | string | Locale code such as `en-us`, `en-US`, or `aa` |

### Returns

`LocaleInterface | null` — locale object when found, otherwise `null`

### Example

```js
import { getLocaleByCode, isLocale } from 'medhira-jst-functions';

const locale = getLocaleByCode('en-US');

if (isLocale(locale)) {
  console.log(locale);
  // { id: 1033, language: 'English', location: 'United States', tag: 'en-US' }
}

console.log(getLocaleByCode('xxx'));
// null
```

---

## getLocaleList

Get all available locales as a safe copy that cannot mutate internal package data.

### Syntax

```js
const locales = getLocaleList();
```

### Returns

`LocaleKeyInterface` — object with all locale codes as lowercase keys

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
const results = getLocaleByLanguage(word, options);
```

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `word` | string | Language name to search |
| `options.exact` | boolean | When `true`, matches the full language name exactly |

### Returns

`LocaleInterface[]` — array of matching locales

### Example

```js
import { getLocaleByLanguage } from 'medhira-jst-functions';

const english = getLocaleByLanguage('English', { exact: true });
// [
//   { id: 4096, language: 'English', location: 'World', tag: 'en-001' },
//   { id: 9225, language: 'English', location: 'Caribbean', tag: 'en-029' },
//   ...
// ]

const spanish = getLocaleByLanguage('Spanish');
// substring matches such as 'Spanish', 'Spanish (Latin America)', etc.
```

---

## isLocale

Type guard for nullable lookup results.

### Example

```js
import { getLocaleByCode, isLocale } from 'medhira-jst-functions';

const locale = getLocaleByCode('fr-fr');

if (isLocale(locale)) {
  console.log(locale.tag);
}
```

---

## TypeScript Interfaces

See the dedicated [TypeScript guide](./typescript.md).

## Next Section

- [TypeScript Types](./typescript.md)
- [User Language](../use-cases/user-language.md)
