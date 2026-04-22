"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLocaleByLanguage = exports.getLocaleByCode = exports.getLocaleList = void 0;
const LocaleCodes_1 = __importDefault(require("./constants/LocaleCodes"));
const getLocaleByCode = (code) => {
    for (const key in LocaleCodes_1.default) {
        if (key === code) {
            return LocaleCodes_1.default[key];
        }
    }
    return 'Code is invalid !!!';
};
exports.getLocaleByCode = getLocaleByCode;
const getLocaleList = () => {
    return LocaleCodes_1.default;
};
exports.getLocaleList = getLocaleList;
const getLocaleByLanguage = (word) => {
    var _a;
    const result = [];
    for (const key in LocaleCodes_1.default) {
        const matchString = (_a = LocaleCodes_1.default[key].language) === null || _a === void 0 ? void 0 : _a.toLowerCase();
        if (matchString && matchString.match(word.toLowerCase())) {
            result.push(LocaleCodes_1.default[key]);
        }
    }
    return result;
};
exports.getLocaleByLanguage = getLocaleByLanguage;
