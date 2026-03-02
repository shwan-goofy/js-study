// 54 마이크로태스크 - node lessons/54-마이크로태스크/examples.js

// 실행 순서: 동기 → 마이크로태스크 → 매크로태스크
console.log("1. 동기 코드 시작");

setTimeout(() => console.log("4. setTimeout (매크로태스크)"), 0);

Promise.resolve()
  .then(() => console.log("2. 프라미스 .then (마이크로태스크)"))
  .then(() => console.log("3. 두 번째 .then (마이크로태스크)"));

console.log("1. 동기 코드 끝");
// 출력 순서: 1시작 → 1끝 → 2 → 3 → 4

// --------------------------------------------------
// 조금 더 복잡한 예
console.log("\n=== 복잡한 순서 예시 ===");
console.log("[1] 시작");

setTimeout(() => {
  console.log("[5] setTimeout 1");
  Promise.resolve().then(() => console.log("[6] setTimeout 안 프라미스"));
}, 0);

Promise.resolve()
  .then(() => {
    console.log("[2] 프라미스 1");
    return Promise.resolve();
  })
  .then(() => console.log("[3] 프라미스 2"));

setTimeout(() => console.log("[7] setTimeout 2"), 0);

console.log("[4] 끝");
// 출력: 1 → 4 → 2 → 3 → 5 → 6 → 7

// --------------------------------------------------
// queueMicrotask
console.log("\n=== queueMicrotask ===");
queueMicrotask(() => console.log("B. queueMicrotask"));
console.log("A. 동기");
// 출력: A → B

// --------------------------------------------------
// 왜 중요한가: 프라미스 핸들러가 동기처럼 보이지만 비동기임을 이해
let value = "초기값";
Promise.resolve().then(() => {
  value = "변경됨";
});
console.log("\n프라미스 후 즉시 읽기:", value); // 초기값 (핸들러가 아직 실행 안 됨)
setTimeout(() => console.log("setTimeout 후 읽기:", value), 0); // 변경됨
