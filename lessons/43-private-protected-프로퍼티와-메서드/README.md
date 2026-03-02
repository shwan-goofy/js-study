# 43 private, protected 프로퍼티와 메서드

클래스 내부 구현을 외부에서 직접 접근하지 못하도록 숨기는 것을 캡슐화라고 한다. JS에서는 `#` 접두사로 진짜 private 필드를 만들고, `_` 관례로 protected처럼 사용한다.

## 핵심 요약

- `#field` — 클래스 외부에서 접근이 완전히 차단되는 진짜 private 필드이다.
- `_field` — 관례적 표기로 "내부용"임을 알리지만 외부 접근이 실제로 막히지는 않는다.
- private 필드는 반드시 클래스 본문에서 먼저 선언해야 한다.
- private 메서드도 `#method()` 형태로 정의할 수 있다.
- 캡슐화를 통해 내부 구현을 자유롭게 바꿔도 외부 코드가 영향받지 않는다.

## CS/런타임 설명

`#field`는 클래스 본문 밖에서 접근하면 SyntaxError가 발생한다. 런타임 레벨이 아닌 언어 명세 레벨에서 막히기 때문에, `Object.keys`나 `JSON.stringify`에도 노출되지 않는다. 서브클래스에서도 부모의 `#field`에 직접 접근할 수 없으므로, 상속 계층이 깊어질수록 getter/setter를 통한 접근이 필요하다.

## 예제 설명

`examples.js`에서는 `#balance`를 private 필드로 가진 `BankAccount` 클래스를 만들어, 외부에서 잔액을 직접 수정할 수 없고 입금/출금 메서드를 통해서만 변경할 수 있도록 구현한다.

## 실습 안내

`node lessons/43-private-protected-프로퍼티와-메서드/examples.js`로 실행한다.
