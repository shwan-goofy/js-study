// 47 커스텀 에러와 에러 확장 - node lessons/47-커스텀-에러와-에러-확장/examples.js

// 기본 커스텀 에러 클래스
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError"; // 이름을 명시하지 않으면 "Error"로 표시됨
  }
}

// 더 구체적인 에러 클래스 (에러 계층 구성)
class PropertyRequiredError extends ValidationError {
  constructor(property) {
    super(`필수 프로퍼티 없음: ${property}`);
    this.name = "PropertyRequiredError";
    this.property = property;
  }
}

// 에러 계층 확인
const err = new PropertyRequiredError("email");
console.log("err.name:", err.name);           // PropertyRequiredError
console.log("err.message:", err.message);     // 필수 프로퍼티 없음: email
console.log("err.property:", err.property);   // email
console.log("instanceof PropertyRequiredError:", err instanceof PropertyRequiredError); // true
console.log("instanceof ValidationError:", err instanceof ValidationError);             // true
console.log("instanceof Error:", err instanceof Error);                                 // true

// 검증 함수에서 커스텀 에러 활용
function validateUser(data) {
  if (!data.name) throw new PropertyRequiredError("name");
  if (!data.email) throw new PropertyRequiredError("email");
  if (data.age < 0 || data.age > 150) throw new ValidationError("나이가 유효 범위를 벗어났습니다");
  return true;
}

function processUser(data) {
  try {
    validateUser(data);
    console.log("유효한 사용자 데이터:", data);
  } catch (err) {
    if (err instanceof PropertyRequiredError) {
      console.log(`[필드 오류] 빠진 필드: ${err.property}`);
    } else if (err instanceof ValidationError) {
      console.log(`[검증 오류] ${err.message}`);
    } else {
      throw err; // 알 수 없는 에러는 다시 던짐
    }
  }
}

processUser({ name: "Alice", email: "alice@test.com", age: 25 });
processUser({ name: "Bob", age: 30 }); // email 누락
processUser({ name: "Charlie", email: "charlie@test.com", age: -5 }); // 나이 오류

// 에러 감싸기(wrapping) 패턴: 저수준 에러 → 고수준 에러
class ReadError extends Error {
  constructor(message, cause) {
    super(message);
    this.name = "ReadError";
    this.cause = cause; // 원인 에러 보존
  }
}

function readUserData(json) {
  let data;
  try {
    data = JSON.parse(json);
  } catch (err) {
    // 저수준 SyntaxError를 고수준 ReadError로 감싸기
    throw new ReadError("사용자 데이터를 읽을 수 없습니다", err);
  }
  return data;
}

try {
  readUserData("{broken json}");
} catch (err) {
  if (err instanceof ReadError) {
    console.log("ReadError:", err.message);
    console.log("원인:", err.cause.name); // SyntaxError
  }
}
