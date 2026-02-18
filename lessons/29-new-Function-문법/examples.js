// 29 new Function 문법 - node lessons/29-new-Function-문법/examples.js

const Sum = new Function("a", "b", "return a + b");
console.log("Sum(1, 2):", Sum(1, 2));

const Mul = new Function("x", "y", "return x * y");
console.log("Mul(3, 4):", Mul(3, 4));

const external = 100;
const TryAccess = new Function("return external");
try {
  console.log("TryAccess():", TryAccess());
} catch (e) {
  console.log("전역 스코프만 봄, external 없음:", e.message);
}

const WithGlobal = new Function("return typeof process");
console.log("process는 전역:", WithGlobal());
