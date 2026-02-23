# 32 함수 바인딩

메서드를 변수에 넣거나 콜백으로 넘기면 this가 사라진다. `bind(thisArg, ...args)`로 this와 일부 인자를 고정한 새 함수를 만들 수 있다.

## 핵심 요약

- `fn.bind(thisArg)`는 this가 thisArg로 고정된 함수를 반환한다. 추가 인자도 bind 시점에 넣을 수 있다(부분 적용).
- 한 번 bind한 함수의 this는 다시 bind하지 않으면 바꿀 수 없다.

## 예제 설명

`examples.js`에서는 메서드를 빼서 호출할 때 this가 없어지는 것, bind로 this를 고정해 호출하는 것을 다룬다. 실행하면 bind 전·후 결과가 나온다.

## 실습 안내

`node lessons/32-함수-바인딩/examples.js`로 실행한다.
