// 10 원시값의 메서드 - node lessons/10-원시값의-메서드/examples.js

const s = "hello";
console.log("s.toUpperCase():", s.toUpperCase());
console.log("s.length:", s.length);

const n = 3.14159;
console.log("n.toFixed(2):", n.toFixed(2));
console.log("(5).toFixed(1):", (5).toFixed(1));

const prim = "abc";
prim.custom = 1;
console.log("원시값에 프로퍼티 후 prim.custom:", prim.custom);

const boxed = new String("box");
boxed.extra = true;
console.log("래퍼 객체는 프로퍼티 유지:", boxed.extra);
