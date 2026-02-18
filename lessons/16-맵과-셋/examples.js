// 16 맵과 셋 - node lessons/16-맵과-셋/examples.js

const map = new Map();
map.set("a", 1);
map.set("b", 2);
map.set("a", 10);
console.log("map.get('a'):", map.get("a"));
console.log("map.size:", map.size);
console.log("map.has('b'):", map.has("b"));
console.log("Map entries:", [...map.entries()]);

const set = new Set([1, 2, 2, 3, 3, 3]);
console.log("Set 중복 제거:", [...set]);
set.add(4);
set.add(2);
console.log("set.size:", set.size);
console.log("set.has(3):", set.has(3));

const objKey = { id: 1 };
map.set(objKey, "object as key");
console.log("map.get(objKey):", map.get(objKey));
