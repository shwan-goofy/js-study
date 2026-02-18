// 15 iterable 객체 - node lessons/15-iterable-객체/examples.js

const arr = [1, 2, 3];
process.stdout.write("for...of arr: ");
for (const x of arr) process.stdout.write(x + " ");
console.log("");

const str = "hi";
process.stdout.write("for...of str: ");
for (const ch of str) process.stdout.write(ch + " ");
console.log("");

const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let cur = this.from;
    const to = this.to;
    return {
      next() {
        if (cur <= to) return { value: cur++, done: false };
        return { done: true };
      },
    };
  },
};
process.stdout.write("custom range: ");
for (const n of range) process.stdout.write(n + " ");
console.log("");
console.log("spread range:", [...range]);
