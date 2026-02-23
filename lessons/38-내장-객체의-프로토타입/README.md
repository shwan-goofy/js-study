# 38 내장 객체의 프로토타입

배열, 함수, 객체 리터럴 등 JS의 모든 내장 타입은 각자의 프로토타입 객체를 가진다. 우리가 쓰는 `[].push`, `"str".toUpperCase` 같은 메서드들은 모두 이 프로토타입 체인에서 온다.

## 핵심 요약

- `[].__proto__ === Array.prototype` — 배열 메서드는 `Array.prototype`에 있다.
- `{}.__proto__ === Object.prototype` — 객체 메서드는 `Object.prototype`에 있다.
- 모든 프로토타입 체인의 끝은 `Object.prototype`이고, 그 위는 `null`이다.
- 내장 프로토타입에서 메서드를 빌려(`call`/`apply`) 사용할 수 있다.
- 내장 프로토타입을 직접 수정하는 것은 폴리필 목적 외에는 피해야 한다.

## CS/런타임 설명

JS 엔진은 코드 실행 전 내장 생성자(`Array`, `Object`, `Function` 등)와 그 `prototype`을 미리 만들어 놓는다. 문자열 리터럴에 메서드를 호출하면 임시 `String` 래퍼 객체가 만들어지고, `String.prototype`의 메서드가 호출된 뒤 래퍼가 버려진다. 내장 프로토타입 수정은 동일 이름의 메서드가 다른 라이브러리와 충돌할 수 있어 위험하다.

## 예제 설명

`examples.js`에서는 내장 타입의 프로토타입 체인을 직접 확인하고, `Array.prototype.push`를 유사 배열 객체에 빌려 쓰는 방법을 다룬다.

## 실습 안내

`node lessons/38-내장-객체의-프로토타입/examples.js`로 실행한다.
