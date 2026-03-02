// 46 try..catch와 에러 핸들링 - node lessons/46-try-catch와-에러-핸들링/examples.js

// 기본 try..catch
try {
  const result = JSON.parse("잘못된 JSON");
  console.log(result);
} catch (err) {
  console.log("에러 이름:", err.name);       // SyntaxError
  console.log("에러 메시지:", err.message);
}

// finally - return이 있어도 반드시 실행
function readFile(name) {
  try {
    if (!name) throw new Error("파일명이 없습니다");
    console.log(`${name} 읽기 시작`);
    return "파일 내용";
  } catch (err) {
    console.log("catch:", err.message);
    return "기본값";
  } finally {
    console.log("finally: 자원 정리 (항상 실행)");
  }
}
console.log("결과:", readFile("data.txt"));
console.log("결과:", readFile(null));

// throw로 직접 에러 던지기
function divide(a, b) {
  if (b === 0) throw new Error("0으로 나눌 수 없습니다");
  return a / b;
}

try {
  console.log("10 / 2 =", divide(10, 2));
  console.log("10 / 0 =", divide(10, 0));
} catch (err) {
  console.log("divide 에러:", err.message);
}

// 에러 객체의 stack 프로퍼티
function inner() {
  throw new Error("내부 함수 에러");
}
function outer() {
  inner();
}
try {
  outer();
} catch (err) {
  const firstLine = err.stack.split("\n")[0];
  console.log("stack 첫 줄:", firstLine);
}

// 비동기 코드에서 try..catch는 작동하지 않음
try {
  setTimeout(() => {
    // throw new Error("비동기 에러"); // 이 에러는 try..catch로 잡히지 않음
  }, 0);
} catch (err) {
  console.log("이 catch는 실행되지 않음");
}
console.log("비동기 에러는 try..catch 밖에서 처리해야 함");
