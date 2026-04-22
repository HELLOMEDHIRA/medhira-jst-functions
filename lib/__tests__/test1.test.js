"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../index");
test('test 1 - getLocaleByCode', () => {
    expect((0, index_1.getLocaleByCode)('zu-za')).toStrictEqual({
        id: 1077,
        location: 'South Africa',
        language: 'Zulu',
        tag: 'zu-ZA',
    });
});
