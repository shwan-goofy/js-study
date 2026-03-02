// 34 프로퍼티 플래그와 설명자 - node lessons/34-프로퍼티-플래그와-설명자/examples.js

const user = { name: "Kim", age: 30 };

// 설명자 읽기
const descriptor = Object.getOwnPropertyDescriptor(user, "name");
console.log("name 설명자:", descriptor);
// { value: 'Kim', writable: true, enumerable: true, configurable: true }

// writable: false - 값 변경 금지
Object.defineProperty(user, "id", {
  value: 1,
  writable: false,
  enumerable: true,
  configurable: false,
});
console.log("user.id:", user.id);
user.id = 999; // strict mode에서는 TypeError, 일반 모드에서는 조용히 무시
console.log("변경 시도 후 user.id:", user.id); // 여전히 1

// enumerable: false - for..in, Object.keys에서 제외
Object.defineProperty(user, "secret", {
  value: "hidden",
  writable: true,
  enumerable: false,
  configurable: true,
});
console.log("Object.keys(user):", Object.keys(user)); // secret 없음
console.log("user.secret 직접 접근:", user.secret); // 직접 접근은 가능

// 모든 프로퍼티 설명자 한 번에 읽기
const allDesc = Object.getOwnPropertyDescriptors(user);
console.log("전체 설명자 키:", Object.keys(allDesc));

// Object.freeze - 얕은 동결
const config = { host: "localhost", db: { port: 5432 } };
Object.freeze(config);
config.host = "changed"; // 무시됨
config.db.port = 9999;   // 중첩 객체는 동결 안 됨
console.log("config.host:", config.host);    // localhost
console.log("config.db.port:", config.db.port); // 9999 (변경됨)
