// 53 프라미스화 - node lessons/53-프라미스화/examples.js

const { promisify } = require("util");

// 1. 에러 우선 콜백 기반 함수
function loadUser(id, callback) {
  setTimeout(() => {
    if (id <= 0) {
      callback(new Error("유효하지 않은 id"), null);
    } else {
      callback(null, { id, name: `User${id}` });
    }
  }, 100);
}

// 2. 직접 만드는 promisify
function myPromisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}

const loadUserAsync = myPromisify(loadUser);

loadUserAsync(1)
  .then((user) => console.log("loadUser 성공:", user))
  .catch((err) => console.log("loadUser 실패:", err.message));

loadUserAsync(-1)
  .then((user) => console.log("성공:", user))
  .catch((err) => console.log("실패:", err.message));

// 3. Node.js util.promisify 사용
const fs = require("fs");
const readFileAsync = promisify(fs.readFile);

readFileAsync(__filename, "utf8")
  .then((content) => {
    const lineCount = content.split("\n").length;
    console.log(`\n현재 파일(${__filename.split("/").pop()}) 줄 수: ${lineCount}`);
  })
  .catch((err) => console.log("파일 읽기 실패:", err.message));

// 4. async/await와 함께 사용 (더 가독성 좋음)
async function main() {
  try {
    const user = await loadUserAsync(2);
    console.log("\nasync/await로 호출:", user);
  } catch (err) {
    console.log("에러:", err.message);
  }
}
main();

// 5. 한계: 다중 결과 콜백은 프라미스화에 적합하지 않음
// 예: callback(null, result1, result2) → result1만 resolve됨
function multiResult(callback) {
  setTimeout(() => callback(null, "결과1", "결과2"), 50);
}
const multiAsync = myPromisify(multiResult);
multiAsync().then((v) => console.log("첫 번째 결과만:", v)); // 결과1만
