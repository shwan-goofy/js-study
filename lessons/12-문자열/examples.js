// 12 문자열 - node lessons/12-문자열/examples.js

const str = "Hello, World";
console.log("str[0]:", str[0]);
console.log("str.slice(0, 5):", str.slice(0, 5));
console.log("str.indexOf('World'):", str.indexOf("World"));
console.log("str.includes('Hello'):", str.includes("Hello"));

const changed = str.replace("World", "JS");
console.log("replace 후 str:", str);
console.log("changed:", changed);

const name = "Kim";
const greeting = `Hello, ${name}`;
console.log("템플릿 리터럴:", greeting);
console.log("여러 줄:", `line1\nline2`);
