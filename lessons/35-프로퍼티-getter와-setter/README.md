# 35 프로퍼티 getter와 setter

객체 프로퍼티는 값을 저장하는 데이터 프로퍼티와, 함수처럼 동작하는 접근자 프로퍼티(accessor property) 두 종류가 있다. `get`/`set` 키워드로 정의된 접근자 프로퍼티는 읽기·쓰기 시점에 함수를 실행한다.

## 핵심 요약

- `get`으로 정의한 프로퍼티는 읽을 때 함수가 실행되어 반환값이 값처럼 보인다.
- `set`으로 정의한 프로퍼티는 쓸 때 함수가 실행되며 인자로 할당값이 전달된다.
- 데이터 프로퍼티와 접근자 프로퍼티는 동시에 같은 이름으로 존재할 수 없다.
- 유효성 검사, 파생 값 자동 계산, 읽기 전용 속성 구현에 활용된다.

## CS/런타임 설명

접근자 프로퍼티의 설명자는 `value`/`writable` 대신 `get`/`set` 함수를 갖는다. `getter`만 있고 `setter`가 없으면 쓰기 시도가 strict mode에서 TypeError, 일반 모드에서 무시된다. `Object.defineProperty`로도 접근자 프로퍼티를 정의할 수 있으며, 이 방식은 기존 객체에 동적으로 getter/setter를 추가할 때 유용하다.

## FE 연관 개념

getter/setter는 프레임워크의 **반응형(reactivity) 시스템**을 이해하는 데 중요한 기초이다.

- **Vue 2**의 반응형 시스템은 `Object.defineProperty`로 데이터 프로퍼티에 getter/setter를 심어 값이 바뀌는 순간을 감지하고 화면을 다시 그렸다.
- **React**에서도 `useState`의 `setState`를 호출해야만 화면이 갱신되는 이유가 여기 있다. 일반 변수 값을 직접 바꾸면 React가 변화를 알 수 없다. 즉, "값이 바뀌는 시점을 가로채서 무언가를 실행한다"는 getter/setter의 개념이 반응형 UI의 핵심 아이디어다.

## 예제 설명

`examples.js`에서는 `fullName` getter로 `firstName`과 `lastName`을 합치는 예제, `age` setter로 음수 입력을 막는 유효성 검사 예제를 다룬다.

## 실습 안내

`node lessons/35-프로퍼티-getter와-setter/examples.js`로 실행한다.
