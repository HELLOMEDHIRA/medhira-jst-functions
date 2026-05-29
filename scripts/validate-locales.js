'use strict';

const locales = require('../lib/constants/LocaleCodes.js').default;

const errors = [];
const keys = Object.keys(locales);

if (keys.length === 0) {
  console.error('Locale dataset is empty.');
  process.exit(1);
}

for (const key of keys) {
  const locale = locales[key];

  if (key !== key.toLowerCase()) {
    errors.push(`Key "${key}" must be lowercase.`);
  }

  if (key.endsWith('-')) {
    errors.push(`Key "${key}" must not end with a trailing hyphen.`);
  }

  if (!locale.tag || typeof locale.tag !== 'string') {
    errors.push(`Key "${key}" is missing a valid tag.`);
  }

  if (!locale.language || typeof locale.language !== 'string') {
    errors.push(`Key "${key}" is missing a valid language name.`);
  }

  if (typeof locale.id !== 'number') {
    errors.push(`Key "${key}" is missing a numeric id.`);
  }

  if (locale.location !== null && typeof locale.location !== 'string') {
    errors.push(`Key "${key}" has an invalid location value.`);
  }
}

if (errors.length > 0) {
  console.error('Locale validation failed:\n');
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Validated ${keys.length} locale entries successfully.`);
