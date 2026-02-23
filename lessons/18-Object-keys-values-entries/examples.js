// 18 Object.keys, values, entries - node lessons/18-Object-keys-values-entries/examples.js

const obj = { a: 1, b: 2, c: 3 };
console.log("Object.keys(obj):", Object.keys(obj));
console.log("Object.values(obj):", Object.values(obj));
console.log("Object.entries(obj):", Object.entries(obj));

const entries = [
  ["name", "Kim"],
  ["age", 30],
];
console.log("Object.fromEntries(entries):", Object.fromEntries(entries));

const withSymbol = { x: 1, [Symbol("s")]: 2 };
console.log("keys (심볼 제외):", Object.keys(withSymbol));
console.log("getOwnPropertySymbols:", Object.getOwnPropertySymbols(withSymbol).length);
