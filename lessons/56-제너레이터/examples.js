// 56 제너레이터 - node lessons/56-제너레이터/examples.js

// 1. 기본 제너레이터
function* counter() {
  console.log("시작");
  yield 1;
  console.log("재개 1");
  yield 2;
  console.log("재개 2");
  yield 3;
  console.log("종료");
}

const gen = counter();
console.log("=== next() 수동 호출 ===");
console.log(gen.next()); // 시작, { value: 1, done: false }
console.log(gen.next()); // 재개 1, { value: 2, done: false }
console.log(gen.next()); // 재개 2, { value: 3, done: false }
console.log(gen.next()); // 종료, { value: undefined, done: true }

// 2. 이터러블이므로 for..of와 전개 구문 사용 가능
function* range(start, end) {
  for (let i = start; i <= end; i++) {
    yield i;
  }
}

console.log("\n=== for..of 순회 ===");
for (const n of range(1, 5)) {
  process.stdout.write(n + " ");
}
console.log();

console.log("전개 구문:", [...range(1, 5)]);
const [first, second, ...rest] = range(1, 6);
console.log("구조 분해:", first, second, rest);

// 3. 무한 시퀀스 - 필요할 때만 값 생성 (지연 평가)
function* idGenerator(start = 1) {
  while (true) {
    yield start++;
  }
}

const nextId = idGenerator(100);
console.log("\n=== 무한 시퀀스 ===");
console.log("ID:", nextId.next().value); // 100
console.log("ID:", nextId.next().value); // 101
console.log("ID:", nextId.next().value); // 102

// 4. next(value)로 제너레이터에 값 주입
function* calculator() {
  let result = 0;
  while (true) {
    const input = yield result; // yield의 결과가 next()로 전달된 값
    if (input === null) break;
    result += input;
  }
  return result;
}

const calc = calculator();
console.log("\n=== 값 주입 ===");
console.log(calc.next().value);   // 0 (초기화)
console.log(calc.next(10).value); // 10
console.log(calc.next(20).value); // 30
console.log(calc.next(5).value);  // 35
console.log(calc.next(null));     // { value: 35, done: true }

// 5. yield* 컴포지션
function* inner() {
  yield "A";
  yield "B";
}

function* outer() {
  yield 1;
  yield* inner(); // inner의 모든 값을 위임
  yield* [2, 3];  // 이터러블도 위임 가능
  yield 4;
}

console.log("\n=== yield* 컴포지션 ===");
console.log([...outer()]); // [1, 'A', 'B', 2, 3, 4]
