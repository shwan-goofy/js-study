# 15 iterable 객체

iterable은 `for...of`로 순회할 수 있는 객체다. `[Symbol.iterator]()`가 있어서 next()로 값을 하나씩 주는 이터레이터를 반환해야 한다.

## 핵심 요약

- 배열, 문자열, Map, Set, arguments 등은 기본적으로 이터러블이다.
- `[Symbol.iterator]()`가 `{ next() { return { value, done } } }` 형태의 객체를 반환하면 이터러블이다.

## 예제 설명

`examples.js`에서는 `for...of`로 배열·문자열 순회, 커스텀 이터러블 객체를 만들어 `for...of`와 스프레드로 쓰는 것을 다룬다. 실행하면 순회 결과가 나온다.

## 실습 안내

`node lessons/15-iterable-객체/examples.js`로 실행한다.
