# 40 클래스와 기본 문법

`class`는 프로토타입 기반 상속을 읽기 쉬운 문법으로 표현한 것이다. 내부적으로는 함수와 프로토타입 체인을 사용하지만, 객체지향적인 사고를 코드로 명확히 표현할 수 있다.

## 핵심 요약

- `class`로 선언한 클래스는 `typeof`하면 `"function"`이다. 내부적으로 생성자 함수이다.
- `constructor`는 `new`로 인스턴스를 만들 때 자동으로 호출된다.
- 클래스 메서드는 자동으로 `prototype`에 추가되며, `enumerable: false`이다.
- 클래스 필드(`fieldName = value`)로 생성자 없이 인스턴스 프로퍼티를 선언할 수 있다.
- 클래스 내부는 항상 strict mode로 동작한다.

## CS/런타임 설명

`class Foo {}`는 내부적으로 `function Foo() {}`와 `Foo.prototype`에 메서드를 추가하는 동작을 수행한다. 단, 일반 함수와 달리 클래스는 호이스팅되어도 TDZ(Temporal Dead Zone)가 적용되며, `new` 없이 호출하면 TypeError가 발생한다. 클래스 필드는 `constructor` 내부에서 `this.field = value`로 실행되는 것과 동일하다.

## FE 연관 개념

React의 초기 버전(훅 도입 이전)에서는 `class App extends React.Component { render() { ... } }` 형태로 컴포넌트를 만들었다. 현재는 함수형 컴포넌트가 주류지만, 오래된 코드베이스나 라이브러리에서 클래스 컴포넌트를 여전히 볼 수 있다. 클래스 문법을 이해하면 이런 코드를 읽고 마이그레이션할 수 있다. 또한 `constructor`에서 `this.state`를 초기화하고 메서드에서 `this.setState`를 호출하는 패턴이 클래스의 `this` 개념과 직결된다.

## 예제 설명

`examples.js`에서는 `User` 클래스를 정의하고 인스턴스를 만들어 메서드를 호출하며, 클래스 필드와 getter/setter를 클래스 안에서 정의하는 방법을 다룬다.

## 실습 안내

`node lessons/40-클래스와-기본-문법/examples.js`로 실행한다.
