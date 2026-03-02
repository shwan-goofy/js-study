# 37 함수의 prototype 프로퍼티

생성자 함수에는 `prototype`이라는 특별한 프로퍼티가 있다. `new`로 객체를 만들 때 이 `prototype` 객체가 새 객체의 `[[Prototype]]`으로 연결된다.

## 핵심 요약

- `new F()`로 만든 객체의 `[[Prototype]]`은 `F.prototype`이다.
- `F.prototype`의 기본값은 `{ constructor: F }` 형태의 객체이다.
- `constructor` 프로퍼티로 어떤 함수가 객체를 만들었는지 추적할 수 있다.
- `F.prototype`을 통째로 교체하면 `constructor`가 사라지므로 주의해야 한다.

## CS/런타임 설명

함수의 `prototype`은 `[[Prototype]]`과 다르다. `F.prototype`은 `new F()`로 생성될 객체의 프로토타입을 지정하는 일반 프로퍼티이다. 클래스 문법이 없던 시절, 생성자 함수 + `F.prototype`에 메서드를 추가하는 방식이 상속 구현의 표준이었다. 현재는 `class` 문법이 이 패턴을 깔끔하게 감싸주지만, 내부적으로 동일한 프로토타입 체인을 사용한다.

## 예제 설명

`examples.js`에서는 생성자 함수에 `prototype`으로 메서드를 추가하고, `constructor` 프로퍼티를 확인하며, `prototype`을 교체했을 때 생기는 문제를 다룬다.

## 실습 안내

`node lessons/37-함수의-prototype-프로퍼티/examples.js`로 실행한다.
