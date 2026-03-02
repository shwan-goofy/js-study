# 44 내장 클래스 확장하기

`Array`, `Map`, `Error` 등 내장 클래스를 `extends`로 상속하면 기존 기능을 그대로 쓰면서 메서드를 추가하거나 동작을 바꿀 수 있다.

## 핵심 요약

- `class MyArray extends Array` — 내장 배열을 상속한 커스텀 배열을 만들 수 있다.
- `map`, `filter` 등을 호출하면 기본적으로 현재 클래스(MyArray)의 인스턴스를 반환한다.
- `static get [Symbol.species]()` — 파생 메서드가 반환할 타입을 지정한다. `Array`를 반환하면 일반 배열로 반환된다.
- 내장 클래스 상속은 일반 클래스 상속과 달리 `Symbol.species` 같은 추가 고려사항이 있다.

## CS/런타임 설명

`map`, `filter` 같은 내장 메서드는 결과를 만들 때 `this.constructor[Symbol.species]`를 참조하여 인스턴스를 생성한다. 서브클래스에서 `Symbol.species`를 재정의하지 않으면 `MyArray`가 반환되고, `Array`를 반환하도록 설정하면 일반 배열이 반환된다. 내장 클래스 확장 시 `static`과 `Symbol.species`를 통한 타입 제어를 이해하는 것이 중요하다.

## 예제 설명

`examples.js`에서는 `sum`, `average` 메서드를 추가한 `NumberArray`를 만들고, `filter` 결과가 어떤 타입으로 반환되는지 `Symbol.species`를 통해 제어하는 것을 다룬다.

## 실습 안내

`node lessons/44-내장-클래스-확장하기/examples.js`로 실행한다.
