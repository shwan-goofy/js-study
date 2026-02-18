// 13 배열 - node lessons/13-배열/examples.js

const arr = [1, 2, "three", { id: 4 }];
console.log("arr[0]:", arr[0]);
console.log("arr.length:", arr.length);
arr.length = 2;
console.log("length=2 후:", arr);

const empty = new Array(3);
console.log("new Array(3):", empty);
const from = Array.from({ length: 3 }, (_, i) => i + 1);
console.log("Array.from:", from);
console.log("Array.isArray(arr):", Array.isArray(arr));
console.log("Array.isArray({}):", Array.isArray({}));
