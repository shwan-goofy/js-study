# 07 심볼형

심볼은 유일한 식별자를 만드는 원시 타입이다. `Symbol()`로 생성하고, 같은 설명을 넘겨도 서로 다른 값이다. 객체 프로퍼티 키로 쓰면 숨김 프로퍼티처럼 쓸 수 있다.

## 핵심 요약

- `Symbol("desc")`로 만들고, `Symbol.for("key")`로 전역 레지스트리에서 재사용할 수 있다.
- 객체 키로 쓸 때는 일반 `for...in`, `Object.keys`에 안 나온다. `Object.getOwnPropertySymbols`로 열 수 있다.

## 예제 설명

`examples.js`에서는 심볼 생성, 심볼을 키로 한 프로퍼티, `for...in`과 `getOwnPropertySymbols` 차이를 다룬다. 실행하면 심볼 키 프로퍼티가 일반 순회에 안 나오는 것이 확인된다.

## 실습 안내

`node lessons/07-심볼형/examples.js`로 실행한다.
