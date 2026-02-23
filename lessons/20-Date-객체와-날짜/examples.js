// 20 Date 객체와 날짜 - node lessons/20-Date-객체와-날짜/examples.js

const now = new Date();
console.log("now:", now);
console.log("getFullYear:", now.getFullYear());
console.log("getMonth (0-based):", now.getMonth());
console.log("getDate:", now.getDate());
console.log("getTime (ms):", typeof now.getTime());

const fixed = new Date(2000, 0, 1, 12, 0, 0);
console.log("fixed:", fixed.toISOString ? fixed.toISOString() : fixed.toString());
console.log("fixed.getFullYear():", fixed.getFullYear());

const ms = Date.now();
console.log("Date.now():", typeof ms);
