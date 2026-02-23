# 27 전역 객체

전역 스코프에 있는 변수·함수는 전역 객체의 프로퍼티가 된다. 브라우저에서는 window, Node에서는 global(또는 globalThis)다. globalThis는 환경이 바뀌어도 같은 참조를 쓰려고 할 때 쓴다.

## 핵심 요약

- Node에서 전역 객체는 global이다. `globalThis`는 ES2020부터 브라우저·Node 공통으로 쓸 수 있다.
- var로 선언한 전역 변수는 전역 객체 프로퍼티가 되지만, let/const 전역은 그렇지 않다.

## CS/런타임 설명

실행 환경마다 "가장 바깥" 스코프가 하나 있고, 그걸 나타내는 객체가 전역 객체다. 브라우저는 window(또는 self), Node는 global이다. Node에서 `global.a = 1`처럼 넣으면 다른 파일에서도 그 값을 볼 수 있다(같은 프로세스 안에서). 모듈 시스템을 쓰면 전역 오염을 줄일 수 있다.

## 예제 설명

`examples.js`에서는 Node에서 global/globalThis 확인, 전역에 할당한 값이 global에 붙는 것을 다룬다. 실행하면 globalThis와 전역 변수 접근 결과가 나온다.

## 실습 안내

`node lessons/27-전역-객체/examples.js`로 실행한다.
