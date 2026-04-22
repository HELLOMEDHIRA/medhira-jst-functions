# Quick Start

Get started with MEDHIRA JST Functions in 5 minutes.

## Basic Usage

### Get Locale By Code

```js
import { getLocaleByCode } from 'medhira-jst-functions';

const locale = getLocaleByCode('en-US');
console.log(locale);
```

### Get All Locales

```js
import { getLocaleList } from 'medhira-jst-functions';

const locales = getLocaleList();
console.log(locales);
```

### Search By Language

```js
import { getLocaleByLanguage } from 'medhira-jst-functions';

const englishLocales = getLocaleByLanguage('English');
console.log(englishLocales);
```

## Complete Example

```js
import { getLocaleByCode, getLocaleList, getLocaleByLanguage } from 'medhira-jst-functions';

// Get user's language
const userLocale = getLocaleByCode('es-MX');
console.log(`Language: ${userLocale.language}, Location: ${userLocale.location}`);

// List all languages containing 'Spanish'
const spanish = getLocaleByLanguage('Spanish');
spanish.forEach(s => console.log(`${s.tag}: ${s.language} (${s.location})`));
```

## Next Section

- [API Reference](../api/functions.md)