# 09 자료구조와 자료형

JavaScript의 자료형은 원시형과 객체로 나뉜다. 원시형은 불변 값이고, 객체는 참조 타입이다. 타입을 확인할 때 `typeof`, `instanceof`를 쓴다.

## 핵심 요약

- 원시형: number, string, boolean, null, undefined, symbol, bigint. 객체형: object(함수, 배열 등도 객체).
- `typeof null`은 `"object"`라서 null만 따로 검사해야 한다.

## 예제 설명

`examples.js`에서는 `typeof`로 여러 값의 타입을 찍고, `typeof null`, `instanceof` 사용 예를 다룬다. 실행하면 각 표현식의 결과가 나온다.

## 실습 안내

`node lessons/09-자료구조와-자료형/examples.js`로 실행한다.
