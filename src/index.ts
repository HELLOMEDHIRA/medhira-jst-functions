import LocaleCodesList from './constants/LocaleCodes';
import { LocaleInterface, LocaleKeyInterface } from './interfaces/LocaleInterfaces';

export type { LocaleInterface, LocaleKeyInterface };

export interface LocaleSearchOptions {
  exact?: boolean;
}

const isLocale = (value: LocaleInterface | null): value is LocaleInterface =>
  value !== null;

const normalizeCode = (code: string): string => code.trim().toLowerCase();

const getLocaleByCode = (code: string): LocaleInterface | null => {
  if (!code.trim()) {
    return null;
  }

  return LocaleCodesList[normalizeCode(code)] ?? null;
};

const getLocaleList = (): LocaleKeyInterface => {
  const copy: LocaleKeyInterface = {};

  for (const key in LocaleCodesList) {
    copy[key] = { ...LocaleCodesList[key] };
  }

  return copy;
};

const getLocaleByLanguage = (
  word: string,
  options: LocaleSearchOptions = {},
): LocaleInterface[] => {
  const query = word.trim().toLowerCase();
  if (!query) {
    return [];
  }

  const result: LocaleInterface[] = [];

  for (const key in LocaleCodesList) {
    const language = LocaleCodesList[key].language?.toLowerCase();
    if (!language) {
      continue;
    }

    const matches = options.exact ? language === query : language.includes(query);
    if (matches) {
      result.push(LocaleCodesList[key]);
    }
  }

  return result;
};

export { getLocaleList, getLocaleByCode, getLocaleByLanguage, isLocale };
