# 39 프로토타입 메서드와 __proto__가 없는 객체

`__proto__`는 비권장 방식이다. 현대 JS에서는 `Object.create`, `Object.getPrototypeOf`, `Object.setPrototypeOf`로 프로토타입을 다루는 것이 권장된다. 또한 `Object.create(null)`로 프로토타입이 아예 없는 순수 사전 객체를 만들 수 있다.

## 핵심 요약

- `Object.create(proto)` — `proto`를 프로토타입으로 가지는 새 객체를 반환한다.
- `Object.getPrototypeOf(obj)` — 객체의 프로토타입을 반환한다.
- `Object.setPrototypeOf(obj, proto)` — 객체의 프로토타입을 변경한다(성능상 비권장).
- `Object.create(null)` — `[[Prototype]]`이 `null`인 객체. `toString` 등 내장 메서드가 없다.
- 키가 `__proto__`인 데이터를 객체에 저장할 때 충돌 문제가 생길 수 있다.

## CS/런타임 설명

일반 객체 리터럴(`{}`)은 `Object.prototype`을 프로토타입으로 갖기 때문에 `__proto__` 키를 할당하면 프로토타입 자체가 바뀌는 부작용이 발생할 수 있다. `Object.create(null)`로 만든 객체는 프로토타입 체인이 없어 이 문제에서 자유롭고, 키-값 저장소(해시맵)로 안전하게 사용할 수 있다. `Object.create`의 두 번째 인자로 프로퍼티 설명자를 한 번에 전달할 수도 있다.

## 예제 설명

`examples.js`에서는 `Object.create`로 상속 객체를 만들고, `Object.create(null)`로 순수 사전 객체를 만들어 `__proto__` 키를 안전하게 저장하는 것을 다룬다.

## 실습 안내

`node lessons/39-프로토타입-메서드와-__proto__가-없는-객체/examples.js`로 실행한다.
