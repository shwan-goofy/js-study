// 27 전역 객체 - node lessons/27-전역-객체/examples.js

console.log("globalThis === global:", globalThis === global);

globalThis.myGlobal = 42;
console.log("global.myGlobal:", global.myGlobal);

var legacyGlobal = 100;
console.log("var 전역 legacyGlobal:", typeof global.legacyGlobal !== "undefined" ? global.legacyGlobal : "not on global in strict/module");

const notOnGlobal = 200;
console.log("const 전역 notOnGlobal:", notOnGlobal);
console.log("global.notOnGlobal:", global.notOnGlobal);

console.log("process:", typeof process);
console.log("Buffer:", typeof Buffer);
