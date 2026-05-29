import { LocaleInterface, LocaleKeyInterface } from './interfaces/LocaleInterfaces';
export type { LocaleInterface, LocaleKeyInterface };
export interface LocaleSearchOptions {
    exact?: boolean;
}
declare const isLocale: (value: LocaleInterface | null) => value is LocaleInterface;
declare const getLocaleByCode: (code: string) => LocaleInterface | null;
declare const getLocaleList: () => LocaleKeyInterface;
declare const getLocaleByLanguage: (word: string, options?: LocaleSearchOptions) => LocaleInterface[];
export { getLocaleList, getLocaleByCode, getLocaleByLanguage, isLocale };
