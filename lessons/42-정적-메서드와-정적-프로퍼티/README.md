# 42 정적 메서드와 정적 프로퍼티

`static` 키워드로 선언한 메서드와 프로퍼티는 클래스 자체에 속하며, 인스턴스가 아닌 클래스를 통해 호출한다.

## 핵심 요약

- `static method()` — `ClassName.method()`로 호출한다. 인스턴스에서는 접근할 수 없다.
- 정적 메서드 안의 `this`는 클래스(생성자 함수) 자체를 가리킨다.
- 정적 메서드는 `extends`로 상속되어 자식 클래스에서도 호출할 수 있다.
- 인스턴스와 무관한 유틸리티 함수, 팩토리 메서드를 만들 때 주로 사용한다.

## CS/런타임 설명

`static method`는 `ClassName.prototype`이 아닌 `ClassName` 함수 객체 자체에 직접 추가된다. 상속 시 `Child.__proto__ === Parent`가 성립하므로 정적 메서드도 프로토타입 체인을 따라 상속된다. 인스턴스의 `[[Prototype]]`은 `ClassName.prototype`이므로 정적 메서드에는 접근할 수 없다.

## 예제 설명

`examples.js`에서는 `User.create()` 팩토리 메서드, 정적 프로퍼티로 인스턴스 카운트 추적, 정적 메서드 상속을 다룬다.

## 실습 안내

`node lessons/42-정적-메서드와-정적-프로퍼티/examples.js`로 실행한다.
