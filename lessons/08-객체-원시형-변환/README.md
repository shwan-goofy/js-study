# 08 객체를 원시형으로 변환하기

객체가 문자열·숫자 등으로 쓰일 때 `toString`, `valueOf` 같은 변환 메서드가 호출된다. 이 동작을 커스터마이즈할 수 있다.

## 핵심 요약

- `obj + 1`, `String(obj)` 같은 상황에서 hint("string" / "number" / "default")에 따라 `toString`, `valueOf`가 호출된다.
- `[Symbol.toPrimitive](hint)`를 정의하면 한 곳에서 모든 원시 변환을 제어할 수 있다.

## 예제 설명

`examples.js`에서는 기본 `toString`/`valueOf` 동작과 `Symbol.toPrimitive`를 넣은 객체의 변환 결과를 다룬다. 실행하면 문자열·숫자·default 힌트별 출력이 나온다.

## 실습 안내

`node lessons/08-객체-원시형-변환/examples.js`로 실행한다.
