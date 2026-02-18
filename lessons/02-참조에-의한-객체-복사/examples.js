// 02 참조에 의한 객체 복사 - node lessons/02-참조에-의한-객체-복사/examples.js

const a = { x: 1 };
const b = a;
b.x = 2;
console.log("참조 복사 - a.x:", a.x, "b.x:", b.x);

const orig = { p: 1, q: 2 };
const shallow = Object.assign({}, orig);
shallow.p = 99;
console.log("얕은 복사 - orig.p:", orig.p, "shallow.p:", shallow.p);

const nested = { a: 1, inner: { b: 2 } };
const shallowNested = { ...nested };
shallowNested.inner.b = 99;
console.log("얕은 복사 중첩 - nested.inner.b:", nested.inner.b);

const deep = JSON.parse(JSON.stringify(nested));
deep.inner.b = 100;
console.log("깊은 복사 후 - nested.inner.b:", nested.inner.b, "deep.inner.b:", deep.inner.b);
