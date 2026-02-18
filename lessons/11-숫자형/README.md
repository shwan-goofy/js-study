# 11 숫자형

JavaScript의 숫자는 IEEE 754 배정밀도 64비트다. 정수·실수 구분 없이 number 하나로 다루고, `NaN`, `Infinity`가 있다. BigInt는 정수만 다룬다.

## 핵심 요약

- 정수·소수 모두 number 타입이다. 매우 큰 정수나 정확한 소수 연산이 필요하면 BigInt를 쓴다.
- `NaN`은 계산 실패 결과이고, `isNaN()`, `Number.isNaN()`으로 검사한다. `0.1 + 0.2` 같은 부동소수 오차가 있다.

## 예제 설명

`examples.js`에서는 숫자 리터럴, `NaN`/`Infinity`, `parseInt`/`parseFloat`, `Number` 유틸을 다룬다. 실행하면 변환 결과와 검사 결과가 나온다.

## 실습 안내

`node lessons/11-숫자형/examples.js`로 실행한다.
