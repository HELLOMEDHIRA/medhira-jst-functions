import { LocaleInterface, LocaleKeyInterface } from './interfaces/LocaleInterfaces';
declare const getLocaleByCode: (code: string) => LocaleInterface | string;
declare const getLocaleList: () => LocaleKeyInterface;
declare const getLocaleByLanguage: (word: string) => LocaleInterface[] | [];
export { getLocaleList, getLocaleByCode, getLocaleByLanguage };
