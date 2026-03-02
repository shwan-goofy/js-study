// 55 async와 await - node lessons/55-async와-await/examples.js

// 1. async 함수는 항상 프라미스를 반환
async function hello() {
  return "안녕하세요";
}
const result = hello();
console.log("async 반환:", result); // Promise { '안녕하세요' }
result.then((v) => console.log(".then 결과:", v));

// 2. await으로 프라미스 기다리기
function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function sequential() {
  console.log("\n=== 순차 실행 ===");
  const a = await delay(100, "A");
  console.log("a:", a);
  const b = await delay(100, "B");
  console.log("b:", b);
  const c = await delay(100, "C");
  console.log("c:", c);
  return [a, b, c];
}

sequential().then((arr) => console.log("결과:", arr));

// 3. try..catch로 에러 처리
function failAfter(ms) {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error("비동기 에러")), ms)
  );
}

async function withErrorHandling() {
  try {
    const value = await delay(50, "정상");
    console.log("\n정상 값:", value);
    await failAfter(50);
    console.log("이 줄은 실행 안 됨");
  } catch (err) {
    console.log("catch:", err.message);
  } finally {
    console.log("finally 실행");
  }
}
withErrorHandling();

// 4. await Promise.all로 병렬 처리 (순차보다 빠름)
async function parallel() {
  console.log("\n=== 병렬 실행 ===");
  const start = Date.now();
  const [x, y, z] = await Promise.all([
    delay(200, "X"),
    delay(200, "Y"),
    delay(200, "Z"),
  ]);
  console.log("결과:", x, y, z);
  console.log("경과 시간:", Date.now() - start, "ms (약 200ms, 600ms 아님)");
}
parallel();

// 5. 잘못된 패턴: 루프 안에서 await
async function loopExample() {
  const ids = [1, 2, 3];

  // 순차 처리 (각각 기다림 - 느림)
  for (const id of ids) {
    const user = await delay(50, { id });
    // 필요 시 사용
  }

  // 병렬 처리 (동시 시작 - 빠름)
  const users = await Promise.all(ids.map((id) => delay(50, { id })));
  console.log("\n병렬 루프 결과:", users);
}
loopExample();
