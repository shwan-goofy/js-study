// 30 setTimeout과 setInterval - node lessons/30-setTimeout-setInterval/examples.js

console.log("start");
setTimeout(function () {
  console.log("setTimeout 50ms");
}, 50);
setTimeout(function () {
  console.log("setTimeout 0ms");
}, 0);
console.log("end");

let count = 0;
const id = setInterval(function () {
  count++;
  console.log("interval tick", count);
  if (count >= 2) {
    clearInterval(id);
    console.log("interval cleared");
  }
}, 30);

setTimeout(function () {
  console.log("last timeout");
}, 100);
