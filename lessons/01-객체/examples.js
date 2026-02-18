// 01 객체 - node lessons/01-객체/examples.js

const user = {};
user.name = "Kim";
user.age = 30;
console.log("프로퍼티 추가:", user);

console.log("점 표기:", user.name);
console.log("대괄호 표기:", user["age"]);

const key = "name";
console.log("동적 키 접근:", user[key]);

delete user.age;
console.log("삭제 후:", user);

console.log("'name' in user:", "name" in user);
console.log("'age' in user:", "age" in user);

const obj = { 
  a: 1,
  b: 2,
  c: 3 
};
process.stdout.write("for...in: ");
for (const k in obj) { // iteration 
  process.stdout.write(k + "=" + obj[k] + " ");
}
console.log("");
