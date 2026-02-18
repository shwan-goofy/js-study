// 17 위크맵과 위크셋 - node lessons/17-위크맵과-위크셋/examples.js

const wm = new WeakMap();
let obj = { name: "temp" };
wm.set(obj, "metadata");
console.log("WeakMap get:", wm.get(obj));
obj = null;

const ws = new WeakSet();
const o1 = {};
const o2 = {};
ws.add(o1);
ws.add(o2);
console.log("WeakSet has o1:", ws.has(o1));
console.log("WeakSet has o2:", ws.has(o2));
console.log("WeakSet has {}:", ws.has({}));

const holder = { ref: { data: 1 } };
wm.set(holder.ref, "attached");
console.log("holder.ref 메타데이터:", wm.get(holder.ref));
