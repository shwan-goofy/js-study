// 49 프라미스 - node lessons/49-프라미스/examples.js

// 1. 프라미스 생성: executor는 즉시 실행됨
const p1 = new Promise((resolve, reject) => {
  console.log("executor 실행 (동기)");
  setTimeout(() => {
    resolve("성공 결과");
  }, 500);
});
console.log("new Promise 이후 (동기 코드)");

p1.then((value) => {
  console.log(".then:", value);
}).catch((err) => {
  console.log(".catch:", err);
}).finally(() => {
  console.log(".finally: 항상 실행");
});

// 2. 실패(reject) 처리
const p2 = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("서버 응답 없음")), 600);
});

p2.catch((err) => console.log("p2 에러:", err.message));

// 3. 상태는 한 번만 결정됨
const p3 = new Promise((resolve, reject) => {
  resolve("첫 번째");
  resolve("두 번째"); // 무시됨
  reject(new Error("에러")); // 무시됨
});
p3.then((v) => console.log("p3:", v)); // 첫 번째만

// 4. 프라미스로 감싼 비동기 작업
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: `User${id}`, email: `user${id}@test.com` });
      } else {
        reject(new Error("유효하지 않은 id"));
      }
    }, 300);
  });
}

fetchUser(1).then((user) => console.log("fetchUser 성공:", user));
fetchUser(-1).catch((err) => console.log("fetchUser 실패:", err.message));

// 5. then은 새 프라미스를 반환 (체이닝의 기초)
const doubled = fetchUser(2).then((user) => {
  console.log("중간 처리:", user.name);
  return user.id * 10; // 이 값이 다음 .then으로 전달됨
});
doubled.then((value) => console.log("변환된 값:", value)); // 20
