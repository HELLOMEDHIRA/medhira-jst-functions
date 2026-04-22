---
title: MEDHIRA JST Functions
---

<p align="center">
  <img src="https://raw.githubusercontent.com/HELLOMEDHIRA/medhira/main/assets/medhira-logo.png" alt="MEDHIRA Logo" width="150"/>
</p>

<p align="center">
  <strong>Engineering Intelligence Across Everything</strong>
</p>

---

MEDHIRA JST Functions is a JavaScript/TypeScript utility package for locale and language handling.

!!! note
    This package works with Node.js, React Native, and Expo.

## Why MEDHIRA?

In modern applications, internationalization is key. **MEDHIRA JST Functions** provides:

- **Locale Lookup** - Find locale by language code
- **Language Search** - Search locales by language name
- **Complete List** - Access all available locales
- **TypeScript Support** - Full type definitions

## Key Features

- :material-translate: **Locale Lookup** - Get locale by code
- :material-magnify: **Language Search** - Search by name
- :material-format-list-bulleted: **Full List** - All locales
- :material-language-typescript: **TypeScript Ready**

## Quick Example

```js
import { getLocaleByCode } from 'medhira-jst-functions';

console.log(getLocaleByCode('aa'));
// { id: 4096, language: 'Afar', location: null, tag: 'aa' }
```

## Functions

- `getLocaleByCode(code)` - Get locale by language code
- `getLocaleList()` - Get all available locales
- `getLocaleByLanguage(word)` - Search by language name

## Sponsor & Support

To keep this library maintained and up-to-date, please consider sponsoring it on GitHub.

Or, if you're looking for private support or help in customizing the experience, reach out to us at **hello.medhira@gmail.com**

---

**MEDHIRA** - Engineering Intelligence Across Everything