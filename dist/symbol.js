"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var sym1 = Symbol();
var sym3 = Symbol();
console.log(sym1 === sym3);
var sym4 = Symbol("key1");
var sym5 = Symbol("key2");
console.log(sym4 === sym5);
var id = Symbol("id");
var user = {
    id: 1,
    name: "khushi",
};
console.log(user.id);
var did = Symbol("id");
const obj = {
    [did]: 123,
    name: "disha",
};
console.log(obj[did]);
//# sourceMappingURL=symbol.js.map