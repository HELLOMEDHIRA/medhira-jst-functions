# Language Dropdown

Populate a language selection dropdown with all available locales.

## Populate Dropdown

```js
import { getLocaleList } from 'medhira-jst-functions';

function getLanguageOptions() {
  const locales = getLocaleList();

  return Object.entries(locales).map(([code, locale]) => ({
    value: code,
    label: locale.location
      ? `${locale.language} (${locale.location})`
      : locale.language,
  }));
}

const options = getLanguageOptions();
console.log(options.slice(0, 4));
// [
//   { value: 'aa', label: 'Afar' },
//   { value: 'aa-dj', label: 'Afar (Djibouti)' },
//   { value: 'aa-er', label: 'Afar (Eritrea)' },
//   { value: 'aa-et', label: 'Afar (Ethiopia)' }
// ]
```

## Grouped by Language

```js
import { getLocaleList } from 'medhira-jst-functions';

function getGroupedLanguages() {
  const locales = getLocaleList();
  const groups = {};

  for (const code in locales) {
    const locale = locales[code];
    const lang = locale.language;

    if (!groups[lang]) {
      groups[lang] = [];
    }

    groups[lang].push({
      value: code,
      label: locale.location || 'World',
    });
  }

  return groups;
}

const grouped = getGroupedLanguages();
console.log(Object.keys(grouped).slice(0, 3));
// ['Afar', 'Afrikaans', 'Aghem']
```

## Searchable Dropdown

```js
import { getLocaleByLanguage } from 'medhira-jst-functions';

function searchLanguages(query) {
  if (!query) return [];

  return getLocaleByLanguage(query, { exact: true }).slice(0, 10);
}

const results = searchLanguages('English');
console.log(results.map((locale) => locale.tag));
// ['en-001', 'en-029', 'en-150', 'en-AE', 'en-AG', 'en-AI', 'en-AS', 'en-AT', 'en-AU', 'en-BB']
```

## Next Section

- [License](../about/license.md)
