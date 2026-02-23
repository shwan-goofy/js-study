// 26 오래된 var - node lessons/26-오래된-var/examples.js

function testVar() {
  console.log("before:", x);
  var x = 10;
  console.log("after:", x);
}
testVar();

if (true) {
  var inBlock = 1;
}
console.log("var in block, outside:", inBlock);

function redeclare() {
  var a = 1;
  var a = 2;
  console.log("var redeclare a:", a);
}
redeclare();

function compare() {
  let y = 2;
  console.log("let after:", y);
}
compare();
console.log("let은 블록/함수 스코프, 호이스팅 후에도 선언 전 접근 불가(TDZ)");
