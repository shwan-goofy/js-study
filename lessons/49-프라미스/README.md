# 49 프라미스

프라미스(Promise)는 비동기 작업의 최종 완료 또는 실패를 나타내는 객체이다. 콜백 지옥을 해결하고 비동기 코드를 더 읽기 쉽게 만들기 위해 도입되었다.

## 핵심 요약

- `new Promise(executor)` — `executor`는 `(resolve, reject)` 인자를 받는 함수이다.
- 프라미스는 세 가지 상태를 가진다: `pending`(대기) → `fulfilled`(성공) 또는 `rejected`(실패).
- 상태가 한 번 결정(settled)되면 변경되지 않는다.
- `.then(onFulfilled, onRejected)`, `.catch(onRejected)`, `.finally(onFinally)`로 결과를 처리한다.
- `.then`은 새로운 프라미스를 반환한다.

## CS/런타임 설명

`executor` 함수는 `new Promise`를 호출하는 순간 동기적으로 즉시 실행된다. `resolve`나 `reject`를 호출하면 상태가 결정되고, 이후 `.then`/`.catch` 핸들러가 마이크로태스크 큐에 등록되어 현재 콜 스택이 비었을 때 실행된다. 프라미스는 단 한 번만 결정되므로, `resolve`를 두 번 호출해도 첫 번째만 유효하다.

## FE 연관 개념

브라우저 내장 `fetch()` API는 프라미스를 반환한다. `fetch('https://api.example.com/data').then(res => res.json()).then(data => ...)` 패턴은 React 컴포넌트에서 데이터를 가져오는 가장 기본적인 방식이다. `axios` 같은 라이브러리도 내부적으로 프라미스를 반환한다. 프라미스를 이해해야 데이터 패칭 코드를 작성하고 읽을 수 있다.

## 예제 설명

`examples.js`에서는 프라미스 생성, 성공/실패 처리, `.then`/`.catch`/`.finally` 사용법, 그리고 프라미스 상태가 한 번만 결정됨을 확인한다.

## 실습 안내

`node lessons/49-프라미스/examples.js`로 실행한다.
