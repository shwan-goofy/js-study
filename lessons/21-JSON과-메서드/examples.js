// 21 JSON과 메서드 - node lessons/21-JSON과-메서드/examples.js

const obj = { name: "Kim", age: 30, active: true };
const str = JSON.stringify(obj);
console.log("stringify:", str);

const back = JSON.parse(str);
console.log("parse:", back);
console.log("back.name:", back.name);

const withSkip = { a: 1, b: undefined, c: 2 };
console.log("undefined 제외:", JSON.stringify(withSkip));

function replacer(key, value) {
  if (typeof value === "number") return value * 10;
  return value;
}
console.log("replacer:", JSON.stringify({ x: 1, y: 2 }, replacer));

const parsed = JSON.parse('{"date":"2020-01-01"}', function (k, v) {
  if (k === "date") return new Date(v);
  return v;
});
console.log("reviver date:", parsed.date instanceof Date);
