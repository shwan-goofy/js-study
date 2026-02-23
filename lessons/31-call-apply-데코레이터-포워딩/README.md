# 31 call/apply와 데코레이터, 포워딩

`fn.call(thisArg, ...args)`는 this를 지정해 fn을 호출한다. `fn.apply(thisArg, args)`는 인자를 배열로 넘긴다. 데코레이터는 함수를 감싸서 전후 동작을 넣고, 원래 함수에 인자와 this를 그대로 넘기는 것을 포워딩이라 한다.

## 핵심 요약

- call/apply로 this와 인자를 제어할 수 있다. 스프레드로 인자 배열을 넘기면 call로 apply 역할을 대신할 수 있다.
- 데코레이터에서 원 함수를 호출할 때 call/apply로 this와 인자를 넘겨야 메서드가 제대로 동작한다.

## 예제 설명

`examples.js`에서는 call/apply로 this 지정 호출, 인자 배열 apply, 데코레이터에서 call로 포워딩하는 것을 다룬다. 실행하면 호출 결과와 데코레이터 로그가 나온다.

## 실습 안내

`node lessons/31-call-apply-데코레이터-포워딩/examples.js`로 실행한다.
