# Installation

This guide will help you install MEDHIRA JST Functions.

## Requirements

- **Node.js** 18+ (for Node.js usage)
- **React Native** 0.81+ (for React Native)
- **Expo** SDK 52+ (for Expo)

## Install the Package

```bash
# NPM
npm install medhira-jst-functions

# React Native
npm install --save medhira-jst-functions

# Expo
npx expo install medhira-jst-functions
```

## Verify Installation

Check that the package is installed correctly:

```js
import { getLocaleList } from 'medhira-jst-functions';

const locales = getLocaleList();
console.log(Object.keys(locales).length); // Should show number of locales
```

## Next Steps

- [Quick Start](quick-start.md) - Get up and running
- [API Reference](../api/functions.md) - Available functions