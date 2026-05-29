# User Language Selection

Get a user's preferred language and display localized content.

## Basic Example

```js
import { getLocaleByCode, isLocale } from 'medhira-jst-functions';

const userLanguage = 'en-US';

function getUserLanguageInfo(code) {
  const locale = getLocaleByCode(code);

  if (!isLocale(locale)) {
    return { error: 'Unknown locale' };
  }

  return {
    language: locale.language,
    location: locale.location,
    tag: locale.tag,
  };
}

const userInfo = getUserLanguageInfo(userLanguage);
console.log(userInfo);
// { language: 'English', location: 'United States', tag: 'en-US' }
```

## With Fallback

```js
import { getLocaleByCode, isLocale } from 'medhira-jst-functions';

function getLocalizedContent(userLocale) {
  const locale = getLocaleByCode(userLocale);

  if (!isLocale(locale)) {
    return getLocaleByCode('en-us');
  }

  return locale;
}

const content = getLocalizedContent('fr-fr');

if (isLocale(content)) {
  console.log(content.language); // French
}
```

## Language Display

```js
import { getLocaleByCode, isLocale } from 'medhira-jst-functions';

function formatLanguageDisplay(code) {
  const locale = getLocaleByCode(code);

  if (!isLocale(locale)) {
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
