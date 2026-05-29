import {
  getLocaleByCode,
  getLocaleByLanguage,
  getLocaleList,
  isLocale,
} from '../index';

describe('getLocaleByCode', () => {
  it('returns locale for lowercase code', () => {
    expect(getLocaleByCode('zu-za')).toStrictEqual({
      id: 1077,
      location: 'South Africa',
      language: 'Zulu',
      tag: 'zu-ZA',
    });
  });

  it('normalizes case and whitespace', () => {
    expect(getLocaleByCode('  en-US  ')).toStrictEqual({
      id: 1033,
      language: 'English',
      location: 'United States',
      tag: 'en-US',
    });
  });

  it('returns null for invalid codes', () => {
    expect(getLocaleByCode('xxx')).toBeNull();
    expect(getLocaleByCode('')).toBeNull();
    expect(getLocaleByCode('   ')).toBeNull();
  });
});

describe('getLocaleList', () => {
  it('returns all locales without exposing mutable internal state', () => {
    const locales = getLocaleList();
    expect(Object.keys(locales).length).toBeGreaterThan(800);
    locales.aa.language = 'Mutated';
    expect(getLocaleByCode('aa')?.language).toBe('Afar');
  });
});

describe('getLocaleByLanguage', () => {
  it('finds locales by language substring', () => {
    const spanish = getLocaleByLanguage('Spanish');
    expect(spanish.length).toBeGreaterThan(0);
    expect(spanish.every((locale) => locale.language.toLowerCase().includes('spanish'))).toBe(
      true,
    );
  });

  it('supports exact language matching', () => {
    const english = getLocaleByLanguage('English', { exact: true });
    expect(english.length).toBeGreaterThan(0);
    expect(english.every((locale) => locale.language === 'English')).toBe(true);
  });

  it('does not treat search input as regex', () => {
    expect(getLocaleByLanguage('^English')).toEqual([]);
    expect(getLocaleByLanguage('ZzZzNoMatch')).toEqual([]);
  });

  it('returns empty array for blank search', () => {
    expect(getLocaleByLanguage('')).toEqual([]);
    expect(getLocaleByLanguage('   ')).toEqual([]);
  });
});

describe('isLocale', () => {
  it('narrows nullable locale results', () => {
    const locale = getLocaleByCode('en-us');
    expect(isLocale(locale)).toBe(true);
    if (isLocale(locale)) {
      expect(locale.tag).toBe('en-US');
    }
    expect(isLocale(getLocaleByCode('invalid'))).toBe(false);
  });
});
