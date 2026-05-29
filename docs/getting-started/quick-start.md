# Quick Start

Get started with MEDHIRA JST Functions in a few minutes.

## Basic Usage

### Get Locale By Code

```js
import { getLocaleByCode, isLocale } from 'medhira-jst-functions';

const locale = getLocaleByCode('en-US');

if (isLocale(locale)) {
  console.log(locale);
}
```

### Get All Locales

```js
import { getLocaleList } from 'medhira-jst-functions';

const locales = getLocaleList();
console.log(Object.keys(locales).length);
```

### Search By Language

```js
import { getLocaleByLanguage } from 'medhira-jst-functions';

const englishLocales = getLocaleByLanguage('English', { exact: true });
console.log(englishLocales.length);
```

## Complete Example

```js
import {
  getLocaleByCode,
  getLocaleByLanguage,
  isLocale,
} from 'medhira-jst-functions';

const userLocale = getLocaleByCode('es-mx');

if (isLocale(userLocale)) {
  console.log(`Language: ${userLocale.language}, Location: ${userLocale.location}`);
}

getLocaleByLanguage('Spanish', { exact: true }).forEach((locale) => {
  console.log(`${locale.tag}: ${locale.language} (${locale.location})`);
});
```

## Next Section

- [API Reference](../api/functions.md)
