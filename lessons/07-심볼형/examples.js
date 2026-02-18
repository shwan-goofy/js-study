// 07 심볼형 - node lessons/07-심볼형/examples.js

const s1 = Symbol("id");
const s2 = Symbol("id");
console.log("s1 === s2:", s1 === s2);

const symKey = Symbol("secret");
const o = { name: "public", [symKey]: "hidden" };
console.log("o.name:", o.name);
console.log("o[symKey]:", o[symKey]);

process.stdout.write("for...in: ");
for (const k in o) process.stdout.write(k + " ");
console.log("");
console.log("getOwnPropertySymbols:", Object.getOwnPropertySymbols(o).length);

const globalSym = Symbol.for("shared");
const same = Symbol.for("shared");
console.log("Symbol.for 동일:", globalSym === same);
