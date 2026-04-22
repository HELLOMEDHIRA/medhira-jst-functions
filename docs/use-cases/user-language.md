# User Language Selection

Get user's preferred language and display localized content.

## Basic Example

```js
import { getLocaleByCode } from 'medhira-jst-functions';

// User's language from browser or device
const userLanguage = 'en-US';

function getUserLanguageInfo(code) {
  const locale = getLocaleByCode(code);

  if (typeof locale === 'string') {
    return { error: locale };
  }

  return {
    language: locale.language,
    location: locale.location,
    tag: locale.tag
  };
}

const userInfo = getUserLanguageInfo(userLanguage);
console.log(userInfo);
// { language: 'English', location: 'United states', tag: 'en-US' }
```

## With Fallback

```js
import { getLocaleByCode } from 'medhira-jst-functions';

function getLocalizedContent(userLocale) {
  const locale = getLocaleByCode(userLocale);

  // Fallback to English if invalid
  if (typeof locale === 'string') {
    return getLocaleByCode('en');
  }

  return locale;
}

const content = getLocalizedContent('fr-FR');
console.log(content.language); // French
```

## Language Display

```js
import { getLocaleByCode } from 'medhira-jst-functions';

function formatLanguageDisplay(code) {
  const locale = getLocaleByCode(code);

  if (typeof locale === 'string') {
    return 'Unknown';
  }

  if (locale.location) {
    return `${locale.language} (${locale.location})`;
  }

  return locale.language;
}

console.log(formatLanguageDisplay('en-US'));
// English (United States)

console.log(formatLanguageDisplay('ja'));
// Japanese
```

## Next Section

- [Language Dropdown](./language-dropdown.md)