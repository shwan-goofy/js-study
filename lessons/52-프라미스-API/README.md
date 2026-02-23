# 52 프라미스 API

`Promise` 클래스에는 여러 프라미스를 한꺼번에 다루는 정적 메서드들이 있다. 병렬 처리, 경쟁, 부분 성공 처리 등 다양한 비동기 패턴을 지원한다.

## 핵심 요약

- `Promise.all(iterable)` — 모두 성공하면 결과 배열 반환. 하나라도 실패하면 즉시 reject.
- `Promise.allSettled(iterable)` — 모두 완료될 때까지 기다려 `{ status, value/reason }` 배열 반환.
- `Promise.race(iterable)` — 가장 먼저 settled된 프라미스의 결과 반환.
- `Promise.any(iterable)` — 가장 먼저 fulfilled된 결과 반환. 모두 실패하면 `AggregateError`.
- `Promise.resolve(value)` / `Promise.reject(reason)` — 즉시 결정된 프라미스 생성.

## CS/런타임 설명

`Promise.all`은 인자 배열의 프라미스들을 동시에 시작시키고, 하나가 reject되면 나머지가 완료되어도 결과를 무시한다(이미 진행 중인 작업을 취소하지는 않는다). `Promise.allSettled`는 ES2020에 도입되어 일부 실패가 허용되는 상황에 적합하다. `Promise.any`는 ES2021에 도입되었다.

## FE 연관 개념

여러 API를 동시에 호출해서 모든 결과를 화면에 보여줘야 할 때 `Promise.all`이 유용하다.

```js
// 두 API를 동시에 호출하고 둘 다 완료되면 렌더링
const [user, posts] = await Promise.all([
  fetch('/api/user').then(r => r.json()),
  fetch('/api/posts').then(r => r.json()),
]);
```

`Promise.allSettled`는 일부 요청이 실패해도 성공한 것만 보여주고 싶을 때 쓴다. React Query의 `useQueries`가 내부적으로 이와 유사한 패턴을 사용한다.

## 예제 설명

`examples.js`에서는 `Promise.all`, `Promise.allSettled`, `Promise.race`, `Promise.any`를 각각 실행하고 결과를 비교한다.

## 실습 안내

`node lessons/52-프라미스-API/examples.js`로 실행한다.
