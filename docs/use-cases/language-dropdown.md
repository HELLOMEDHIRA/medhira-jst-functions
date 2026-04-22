# Language Dropdown

Populate a language selection dropdown with all available locales.

## Populate Dropdown

```js
import { getLocaleList } from 'medhira-jst-functions';

function getLanguageOptions() {
  const locales = getLocaleList();
  const options = [];

  for (const code in locales) {
    const locale = locales[code];
    const label = locale.location
      ? `${locale.language} (${locale.location})`
      : locale.language;

    options.push({
      value: code,
      label: label
    });
  }

  return options;
}

const options = getLanguageOptions();
console.log(options.slice(0, 5));
// [
//   { value: 'aa', label: 'Afar' },
//   { value: 'aa-DJ', label: 'Afar (Djibouti)' },
//   { value: 'aa-ER', label: 'Afar (Eritrea)' },
//   { value: 'aa-ET', label: 'Afar (Ethiopia)' },
//   { value: 'aaa', label: 'Afar' }
// ]
```

## Grouped by Language

```js
import { getLocaleList, getLocaleByLanguage } from 'medhira-jst-functions';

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
      label: locale.location || 'World'
    });
  }

  return groups;
}

const grouped = getGroupedLanguages();
console.log(Object.keys(grouped).slice(0, 3));
// ['Afar', 'Abkhaz', 'Avaric']
```

## Searchable Dropdown

```js
import { getLocaleByLanguage } from 'medhira-jst-functions';

function searchLanguages(query) {
  if (!query) return [];

  return getLocaleByLanguage(query).slice(0, 10);
}

const results = searchLanguages('English');
console.log(results.map(r => r.tag));
// ['en-001', 'en-029', 'en-150', 'en-AE', 'en-AG', 'en-AI', 'en-AU', 'en-BB', 'en-BE', 'en-BM']
```

## Next Section

- [License](../about/license.md)