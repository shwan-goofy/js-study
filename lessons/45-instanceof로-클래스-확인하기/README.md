# 45 instanceof로 클래스 확인하기

`instanceof`는 객체가 특정 클래스(또는 생성자 함수)의 인스턴스인지 프로토타입 체인을 따라 확인한다. `typeof`가 원시값 타입을 알려준다면, `instanceof`는 객체의 계층 구조를 확인한다.

## 핵심 요약

- `obj instanceof Class` — `Class.prototype`이 `obj`의 프로토타입 체인에 있으면 `true`를 반환한다.
- 상속 관계가 있으면 부모 클래스에 대해서도 `true`이다.
- `Symbol.hasInstance`로 `instanceof`의 동작을 커스터마이징할 수 있다.
- `Object.prototype.toString.call(value)`로 `[object Array]` 같은 정확한 타입 문자열을 얻을 수 있다.

## CS/런타임 설명

`instanceof`는 `obj.__proto__ === Class.prototype`을 체인을 따라 반복 검사한다. 클래스가 아닌 일반 함수에도 사용할 수 있다. 단, 서로 다른 iframe이나 VM 컨텍스트에서 생성된 객체는 같은 클래스여도 `instanceof`가 `false`를 반환할 수 있다. 이런 경우 `Array.isArray`나 `Object.prototype.toString`이 더 안정적이다.

## 예제 설명

`examples.js`에서는 상속 계층에서 `instanceof`의 결과를 확인하고, `Object.prototype.toString`으로 정확한 타입을 판별하는 방법을 다룬다.

## 실습 안내

`node lessons/45-instanceof로-클래스-확인하기/examples.js`로 실행한다.
