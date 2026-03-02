// 51 프라미스와 에러 핸들링 - node lessons/51-프라미스와-에러-핸들링/examples.js

// 1. 에러는 가장 가까운 .catch로 전달됨
Promise.resolve("시작")
  .then((v) => {
    console.log("then1:", v);
    throw new Error("then1에서 에러");
  })
  .then((v) => {
    console.log("then2 (건너뜀):", v); // 실행 안 됨
  })
  .catch((err) => {
    console.log("catch:", err.message);
  })
  .then(() => {
    console.log("catch 이후 then (정상 실행)"); // 복구 후 계속
  });

// 2. .catch에서 값 반환 → 정상 흐름으로 복구
Promise.reject(new Error("최초 실패"))
  .catch((err) => {
    console.log("\n에러 처리:", err.message);
    return "기본값으로 복구";
  })
  .then((v) => console.log("복구된 값:", v));

// 3. .catch에서 에러 재throw → 다음 .catch로 전달
Promise.reject(new Error("원본 에러"))
  .catch((err) => {
    console.log("\n첫 번째 catch:", err.message);
    throw new Error("변환된 에러"); // 재throw
  })
  .catch((err) => {
    console.log("두 번째 catch:", err.message);
  });

// 4. 암묵적 에러 (throw 없이도 rejected 상태 전파)
Promise.resolve("{invalid json}")
  .then((str) => JSON.parse(str)) // SyntaxError 발생 → 자동으로 rejected
  .then((data) => console.log("파싱 성공:", data))
  .catch((err) => console.log("\nJSON 파싱 에러:", err.message));

// 5. unhandledRejection 감지 (Node.js)
process.on("unhandledRejection", (reason) => {
  console.log("\nunhandledRejection 감지:", reason.message);
});

// 아래 주석을 해제하면 unhandledRejection 이벤트 발생
// Promise.reject(new Error("처리되지 않은 rejection"));

console.log("에러 핸들링 예제 실행 완료");
