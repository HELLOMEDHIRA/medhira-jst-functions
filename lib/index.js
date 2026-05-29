"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isLocale = exports.getLocaleByLanguage = exports.getLocaleByCode = exports.getLocaleList = void 0;
const LocaleCodes_1 = __importDefault(require("./constants/LocaleCodes"));
const isLocale = (value) => value !== null;
exports.isLocale = isLocale;
const normalizeCode = (code) => code.trim().toLowerCase();
const getLocaleByCode = (code) => {
    var _a;
    if (!code.trim()) {
        return null;
    }
    return (_a = LocaleCodes_1.default[normalizeCode(code)]) !== null && _a !== void 0 ? _a : null;
};
exports.getLocaleByCode = getLocaleByCode;
const getLocaleList = () => {
    const copy = {};
    for (const key in LocaleCodes_1.default) {
        copy[key] = Object.assign({}, LocaleCodes_1.default[key]);
    }
    return copy;
};
exports.getLocaleList = getLocaleList;
const getLocaleByLanguage = (word, options = {}) => {
    var _a;
    const query = word.trim().toLowerCase();
    if (!query) {
        return [];
    }
    const result = [];
    for (const key in LocaleCodes_1.default) {
        const language = (_a = LocaleCodes_1.default[key].language) === null || _a === void 0 ? void 0 : _a.toLowerCase();
        if (!language) {
            continue;
        }
        const matches = options.exact ? language === query : language.includes(query);
        if (matches) {
            result.push(LocaleCodes_1.default[key]);
        }
    }
    return result;
};
exports.getLocaleByLanguage = getLocaleByLanguage;
