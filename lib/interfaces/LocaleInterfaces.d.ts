interface LocaleInterface {
    id: number;
    language: string;
    location: string | null;
    tag: string;
}
interface LocaleKeyInterface {
    [code: string]: LocaleInterface;
}
export type { LocaleInterface, LocaleKeyInterface };
