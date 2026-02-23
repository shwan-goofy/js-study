// 48 콜백 - node lessons/48-콜백/examples.js

// 1. 콜백의 기본 형태
function greet(name, callback) {
  console.log(`안녕하세요, ${name}님!`);
  callback(name);
}

greet("Alice", function (name) {
  console.log(`${name}님 환영합니다.`);
});

// 2. 비동기 콜백: 나중에 실행됨
console.log("작업 시작");
setTimeout(function () {
  console.log("1초 후 실행되는 콜백");
}, 1000);
console.log("작업 등록 완료 (setTimeout 콜백은 아직 실행 안 됨)");

// 3. 에러 우선 콜백 패턴 (Node.js 관례)
function readData(id, callback) {
  if (id <= 0) {
    callback(new Error("유효하지 않은 id"), null);
    return;
  }
  const data = { id, name: `User${id}` };
  callback(null, data); // 에러 없음, 결과 전달
}

readData(1, function (err, data) {
  if (err) {
    console.log("에러:", err.message);
    return;
  }
  console.log("데이터:", data);
});

readData(-1, function (err, data) {
  if (err) {
    console.log("에러:", err.message);
    return;
  }
  console.log("데이터:", data);
});

// 4. 콜백 지옥: 순차 비동기 작업이 중첩되는 구조
// (실제로는 setTimeout을 파일 읽기/DB 쿼리로 상상할 것)
function step(name, delay, callback) {
  setTimeout(() => {
    console.log(`[${name}] 완료`);
    callback();
  }, delay);
}

console.log("\n콜백 지옥 예시 시작:");
step("로그인", 100, function () {
  step("사용자 정보 조회", 100, function () {
    step("권한 확인", 100, function () {
      step("데이터 로드", 100, function () {
        console.log("모든 단계 완료 - 중첩이 깊어질수록 읽기 어려움");
        // → 프라미스로 해결
      });
    });
  });
});
