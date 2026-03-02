// 52 프라미스 API - node lessons/52-프라미스-API/examples.js

function delay(ms, value, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error(`${value} 실패`));
      else resolve(value);
    }, ms);
  });
}

// 1. Promise.all - 모두 성공해야 결과 반환
console.log("=== Promise.all ===");
Promise.all([
  delay(100, "A"),
  delay(200, "B"),
  delay(150, "C"),
]).then((results) => console.log("all 성공:", results)); // ['A', 'B', 'C']

Promise.all([
  delay(100, "X"),
  delay(50, "Y", true), // Y가 실패
  delay(200, "Z"),
]).catch((err) => console.log("all 실패:", err.message)); // Y 실패

// 2. Promise.allSettled - 일부 실패해도 모두 기다림
console.log("\n=== Promise.allSettled ===");
Promise.allSettled([
  delay(100, "A"),
  delay(50, "B", true),  // 실패
  delay(150, "C"),
]).then((results) => {
  results.forEach((r, i) => {
    if (r.status === "fulfilled") console.log(`  [${i}] 성공:`, r.value);
    else console.log(`  [${i}] 실패:`, r.reason.message);
  });
});

// 3. Promise.race - 가장 먼저 settled된 결과
console.log("\n=== Promise.race ===");
Promise.race([
  delay(300, "느린것"),
  delay(100, "빠른것"),
  delay(200, "중간것"),
]).then((v) => console.log("race 결과:", v)); // 빠른것

// 4. Promise.any - 가장 먼저 fulfilled된 결과 (실패는 무시)
console.log("\n=== Promise.any ===");
Promise.any([
  delay(100, "A", true), // 실패
  delay(200, "B"),       // 성공
  delay(300, "C"),
]).then((v) => console.log("any 결과:", v)); // B

// 모두 실패 시 AggregateError
Promise.any([
  delay(50, "X", true),
  delay(100, "Y", true),
]).catch((err) => console.log("any 모두 실패:", err.constructor.name));

// 5. Promise.resolve / Promise.reject
const immediate = Promise.resolve(42);
immediate.then((v) => console.log("\nPromise.resolve:", v));

Promise.reject(new Error("즉시 실패"))
  .catch((err) => console.log("Promise.reject:", err.message));
