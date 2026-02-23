# 51 프라미스와 에러 핸들링

프라미스 체인에서 에러가 발생하면 가장 가까운 `.catch()`로 자동으로 전달된다. `try..catch`처럼 에러를 한 곳에서 처리할 수 있어 편리하다.

## 핵심 요약

- 체인 어디서든 에러가 발생하면 이후 `.then`들을 모두 건너뛰고 `.catch`로 점프한다.
- `.catch` 이후에 `.then`을 연결하면 에러를 처리하고 체인을 이어갈 수 있다.
- `.catch`에서 에러를 다시 `throw`하면 다음 `.catch`로 전달된다.
- 처리되지 않은 프라미스 거부(`unhandledRejection`)는 Node.js에서 프로세스를 종료시킨다.

## CS/런타임 설명

`.then(null, onRejected)`와 `.catch(onRejected)`는 동일하다. `.catch`는 문법적 편의를 위한 단축 표기이다. 암묵적 에러도 잡힌다. `.then` 핸들러 내부에서 `throw`를 하면 반환된 프라미스가 `rejected` 상태가 되어 다음 `.catch`로 전달된다. 처리되지 않은 rejection은 마이크로태스크 큐가 모두 처리된 후 `unhandledRejection` 이벤트로 감지된다.

## 예제 설명

`examples.js`에서는 체인 중간 에러의 전파, `.catch` 이후 복구, `.catch`에서 에러 재throw, `unhandledRejection` 감지를 다룬다.

## 실습 안내

`node lessons/51-프라미스와-에러-핸들링/examples.js`로 실행한다.
