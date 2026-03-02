# 41 클래스 상속

`extends`로 부모 클래스를 상속하면 부모의 메서드와 프로퍼티를 그대로 물려받고, 필요한 부분만 재정의(오버라이딩)할 수 있다.

## 핵심 요약

- `class Child extends Parent` — Child 클래스가 Parent를 상속받는다.
- 자식 `constructor`에서는 반드시 `super()`를 먼저 호출해야 `this`를 사용할 수 있다.
- `super.method()`로 부모 클래스의 메서드를 호출한다.
- 메서드를 재정의하지 않으면 부모 메서드가 그대로 사용된다.
- `[[HomeObject]]` 덕분에 `super`가 올바른 프로토타입을 참조할 수 있다.

## CS/런타임 설명

`extends`는 두 가지 프로토타입 체인을 설정한다. 인스턴스 레벨: `Child.prototype.__proto__ = Parent.prototype`, 클래스 레벨: `Child.__proto__ = Parent`. 덕분에 정적 메서드도 상속된다. 자식 `constructor`에서 `super()`를 호출하기 전에 `this`에 접근하면 ReferenceError가 발생하는데, 이는 `new Child()`로 빈 객체를 만드는 작업이 부모 `constructor`에서 이루어지기 때문이다.

## FE 연관 개념

`extends`와 `super`는 React 클래스 컴포넌트의 뼈대다. `class Counter extends React.Component`는 React.Component가 가진 `setState`, `forceUpdate` 등의 메서드를 상속받는 것이다. `constructor(props) { super(props); }` 패턴은 부모 생성자에 `props`를 전달해 `this.props`가 올바르게 설정되도록 하는 것이다. 이 수업의 `super()` 개념이 그 패턴의 근거가 된다.

## 예제 설명

`examples.js`에서는 `Animal → Dog` 상속 계층을 만들고, `super()`로 부모 생성자를 호출하며, 메서드 오버라이딩과 `super.method()` 호출을 다룬다.

## 실습 안내

`node lessons/41-클래스-상속/examples.js`로 실행한다.
