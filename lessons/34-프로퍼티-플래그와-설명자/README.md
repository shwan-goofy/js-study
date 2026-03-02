# 34 프로퍼티 플래그와 설명자

객체의 프로퍼티는 값 외에도 세 가지 플래그를 갖는다. 이 플래그를 통해 프로퍼티를 읽기 전용으로 만들거나, 열거 대상에서 제외하거나, 삭제·수정을 금지할 수 있다.

## 핵심 요약

- **`writable`**: `false`로 설정하면 값을 변경할 수 없다.
- **`enumerable`**: `false`로 설정하면 `for..in`과 `Object.keys()`에서 보이지 않는다.
- **`configurable`**: `false`로 설정하면 플래그 수정과 프로퍼티 삭제가 불가능하다.
- `Object.getOwnPropertyDescriptor(obj, prop)`로 플래그를 포함한 설명자를 읽는다.
- `Object.defineProperty(obj, prop, descriptor)`로 플래그를 직접 설정한다.
- `Object.freeze(obj)`는 모든 프로퍼티를 `writable: false, configurable: false`로 만든다.

## CS/런타임 설명

일반적인 프로퍼티 할당(`obj.key = value`)으로 만든 프로퍼티는 세 플래그가 모두 `true`이다. `Object.defineProperty`로 새로 만든 프로퍼티는 명시하지 않은 플래그가 `false`로 초기화된다. `configurable: false`가 설정된 프로퍼티는 `writable`을 `true → false`로 좁히는 것만 허용하며, 그 외 변경은 TypeError를 던진다. `Object.freeze`는 얕은(shallow) 동결이므로 중첩 객체 내부는 동결되지 않는다.

## 예제 설명

`examples.js`에서는 `Object.getOwnPropertyDescriptor`로 플래그를 확인하고, `Object.defineProperty`로 `writable: false` 프로퍼티를 만든 뒤 값 변경을 시도하는 것을 다룬다. `Object.freeze`로 객체를 동결한 뒤 수정이 무시되는 것도 확인한다.

## 실습 안내

`node lessons/34-프로퍼티-플래그와-설명자/examples.js`로 실행한다.
