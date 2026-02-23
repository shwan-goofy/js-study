# 47 커스텀 에러와 에러 확장

`Error` 클래스를 상속해서 도메인에 특화된 에러 클래스를 만들 수 있다. 에러의 종류를 `instanceof`로 구분하면 상황에 맞는 처리를 작성하기 쉬워진다.

## 핵심 요약

- `class ValidationError extends Error`처럼 내장 `Error` 클래스를 상속한다.
- 생성자에서 `super(message)`를 호출하고 `this.name`을 설정해야 에러 이름이 올바르게 표시된다.
- 에러 계층을 만들면 `instanceof ValidationError`처럼 구체적인 에러 종류를 확인할 수 있다.
- 에러 감싸기(wrapping): 저수준 에러를 잡아 더 의미 있는 고수준 에러로 변환하여 다시 던지는 패턴이다.

## CS/런타임 설명

Node.js나 브라우저 내장 API도 `TypeError`, `RangeError`, `ReferenceError` 등 `Error`의 서브클래스를 사용한다. 커스텀 에러 클래스도 동일한 방식으로 만들 수 있다. 에러 감싸기 패턴은 구현 세부사항(예: JSON 파싱 에러, DB 에러)을 외부에 노출하지 않고, 호출자가 이해할 수 있는 수준의 에러(`ReadError`, `NetworkError` 등)로 추상화할 때 사용한다.

## 예제 설명

`examples.js`에서는 `ValidationError`와 `PropertyRequiredError` 에러 계층을 만들고, 사용자 입력 검증 함수에서 이를 활용하며, `instanceof`로 에러 종류에 따라 다르게 처리하는 방법을 다룬다.

## 실습 안내

`node lessons/47-커스텀-에러와-에러-확장/examples.js`로 실행한다.
