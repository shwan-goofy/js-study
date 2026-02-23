# 46 try..catch와 에러 핸들링

코드 실행 중 발생하는 에러를 잡아서 처리하는 방법이다. `try..catch`는 런타임 에러(SyntaxError 제외)를 잡을 수 있으며, `finally`로 에러 발생 여부와 관계없이 항상 실행할 코드를 지정할 수 있다.

## 핵심 요약

- `try` 블록 안의 에러가 발생하면 실행이 즉시 중단되고 `catch`로 점프한다.
- `catch(err)`의 `err` 객체에는 `name`, `message`, `stack` 프로퍼티가 있다.
- `finally`는 `try`나 `catch`에서 `return`을 해도 반드시 실행된다.
- `throw`로 직접 에러를 던질 수 있다. 어떤 값이든 던질 수 있지만 `Error` 객체를 사용하는 것이 관례이다.
- 비동기 코드(`setTimeout` 등)에서 발생한 에러는 `try..catch`로 잡히지 않는다.

## CS/런타임 설명

`try..catch`는 JS 엔진의 콜 스택과 연동된다. 에러가 발생하면 현재 실행 컨텍스트에서 가장 가까운 `catch`를 찾아 올라간다. 어디서도 잡히지 않으면 브라우저에서는 `window.onerror`, Node.js에서는 `process.on('uncaughtException')`으로 전달된다. `try..catch`는 파싱이 완료된 런타임 에러만 처리한다. `SyntaxError`처럼 파싱 단계의 에러는 코드 자체가 실행되지 않아 잡을 수 없다.

## FE 연관 개념

에러 핸들링은 프론트엔드 개발에서 두 가지 방식으로 연결된다.

첫째, **비동기 데이터 패칭**: `fetch`나 `axios`로 서버에서 데이터를 가져올 때 네트워크 오류가 발생할 수 있다. `try..catch`와 `async/await`를 함께 사용하면 이 에러를 깔끔하게 처리할 수 있다.

둘째, **React Error Boundary**: React에서 컴포넌트 렌더링 중 발생하는 에러를 잡는 "Error Boundary"라는 개념이 있다. 이것은 `try..catch`의 사고방식("에러가 나도 앱 전체가 멈추지 않도록 특정 범위만 처리한다")을 UI 컴포넌트 트리에 적용한 것이다. JS의 `try..catch` 개념을 먼저 이해해야 Error Boundary의 역할이 납득된다.

## 예제 설명

`examples.js`에서는 `try..catch..finally` 기본 흐름, `throw`로 에러 던지기, JSON 파싱 에러 처리, 비동기 코드에서 `try..catch`가 작동하지 않는 상황을 다룬다.

## 실습 안내

`node lessons/46-try-catch와-에러-핸들링/examples.js`로 실행한다.
