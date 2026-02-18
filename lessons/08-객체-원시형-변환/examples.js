// 08 객체를 원시형으로 변환 - node lessons/08-객체-원시형-변환/examples.js

const plain = { a: 1 };
console.log("String(plain):", String(plain));
console.log("plain + 1:", plain + 1);

const withPrimitive = {
  value: 42,
  [Symbol.toPrimitive](hint) {
    if (hint === "number") return this.value;
    if (hint === "string") return "value:" + this.value;
    return this.value;
  },
};
console.log("+withPrimitive:", +withPrimitive);
console.log("String(withPrimitive):", String(withPrimitive));
console.log("withPrimitive + 10:", withPrimitive + 10);
