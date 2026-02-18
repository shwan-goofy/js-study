// 14 배열과 메서드 - node lessons/14-배열과-메서드/examples.js

const a = [1, 2, 3];
a.push(4);
console.log("push 후:", a);
console.log("pop():", a.pop());
console.log("pop 후:", a);

const b = [10, 20, 30, 40];
console.log("slice(1,3):", b.slice(1, 3));
const c = [1, 2, 3];
c.splice(1, 1, 99);
console.log("splice(1,1,99) 후:", c);

const nums = [1, 2, 3, 4, 5];
console.log("map x*2:", nums.map((x) => x * 2));
console.log("filter x>2:", nums.filter((x) => x > 2));
console.log("reduce sum:", nums.reduce((acc, x) => acc + x, 0));
console.log("find x>3:", nums.find((x) => x > 3));
