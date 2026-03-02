// 50 프라미스 체이닝 - node lessons/50-프라미스-체이닝/examples.js

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// 1. 체이닝: 순차 비동기 작업을 평탄하게 표현
delay(100, "단계1")
  .then((v) => {
    console.log(v);
    return delay(100, "단계2"); // 새 프라미스 반환 → 완료 후 다음 then
  })
  .then((v) => {
    console.log(v);
    return "단계3 (동기값)"; // 일반 값 반환 → 즉시 다음 then
  })
  .then((v) => {
    console.log(v);
  });

// 2. fetch와 유사한 패턴 시뮬레이션
function fakeFetch(url) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 200,
        json() {
          return Promise.resolve({ url, data: "응답 데이터" });
        },
      });
    }, 200);
  });
}

fakeFetch("/api/users")
  .then((response) => {
    console.log("HTTP 상태:", response.status);
    return response.json(); // 프라미스 반환
  })
  .then((data) => {
    console.log("파싱된 데이터:", data);
  });

// 3. 체인 중간에 에러 발생 → 가장 가까운 .catch로 점프
delay(100, "시작")
  .then((v) => {
    console.log("\n에러 체인 시작:", v);
    throw new Error("중간 에러 발생");
  })
  .then((v) => {
    console.log("이 then은 건너뜀:", v); // 실행되지 않음
  })
  .catch((err) => {
    console.log(".catch에서 처리:", err.message);
    return "복구된 값"; // catch 후 체인 복구 가능
  })
  .then((v) => {
    console.log("복구 후 then:", v);
  });

// 4. 잘못된 체이닝 패턴 (중첩 - 피해야 함)
// delay(100, "A").then(v => {
//   delay(100, "B").then(b => { // 중첩 → 체이닝이 아님
//     console.log(b);
//   });
// });

// 올바른 체이닝
delay(100, "A")
  .then((v) => {
    console.log("\n올바른 체이닝:", v);
    return delay(100, "B");
  })
  .then((v) => console.log("다음 단계:", v));
