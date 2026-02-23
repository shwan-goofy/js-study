// 57 async 이터레이터와 제너레이터 - node lessons/57-async-이터레이터와-제너레이터/examples.js

// 1. Symbol.asyncIterator로 비동기 이터러블 직접 구현
const asyncRange = {
  from: 1,
  to: 3,
  [Symbol.asyncIterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next() {
        return new Promise((resolve) => {
          setTimeout(() => {
            if (current <= last) {
              resolve({ value: current++, done: false });
            } else {
              resolve({ value: undefined, done: true });
            }
          }, 100);
        });
      },
    };
  },
};

async function runAsyncIterator() {
  console.log("=== 비동기 이터러블 순회 ===");
  for await (const value of asyncRange) {
    console.log("값:", value);
  }
}
runAsyncIterator();

// 2. async function*: 비동기 제너레이터
async function* fetchPages(totalPages) {
  for (let page = 1; page <= totalPages; page++) {
    // 실제로는 fetch('/api/items?page='+page)
    const data = await new Promise((resolve) =>
      setTimeout(() => resolve({ page, items: [`item${page}A`, `item${page}B`] }), 100)
    );
    yield data;
  }
}

async function loadAllPages() {
  console.log("\n=== 페이지네이션 비동기 제너레이터 ===");
  for await (const pageData of fetchPages(3)) {
    console.log(`페이지 ${pageData.page}:`, pageData.items);
  }
}
loadAllPages();

// 3. AI 스트리밍 응답 시뮬레이션
async function* streamResponse(text) {
  const words = text.split(" ");
  for (const word of words) {
    await new Promise((resolve) => setTimeout(resolve, 80));
    yield word + " ";
  }
}

async function printStream() {
  console.log("\n=== 스트리밍 응답 시뮬레이션 ===");
  process.stdout.write("응답: ");
  for await (const chunk of streamResponse("안녕하세요 반갑습니다 오늘도 좋은 하루 되세요")) {
    process.stdout.write(chunk);
  }
  console.log("\n스트리밍 완료");
}
printStream();

// 4. async 제너레이터의 next()는 프라미스를 반환
async function* simpleAsync() {
  yield 1;
  await new Promise((r) => setTimeout(r, 50));
  yield 2;
}

async function manualNext() {
  const gen = simpleAsync();
  const r1 = await gen.next(); // 프라미스 반환 → await으로 기다림
  const r2 = await gen.next();
  const r3 = await gen.next();
  console.log("\n=== 수동 next() ===", r1, r2, r3);
}
manualNext();
