# 06 옵셔널 체이닝 '?.'

`?.`는 왼쪽이 null 또는 undefined면 평가를 멈추고 undefined를 반환한다. 중첩 객체 접근 시 에러 없이 안전하게 쓸 수 있다.

## 핵심 요약

- `obj?.prop`, `obj?.[key]`, `fn?.()` 형태로 쓴다.
- 왼쪽이 null/undefined가 아니면 일반 접근·호출과 같다.

## 예제 설명

`examples.js`에서는 존재하지 않는 프로퍼티에 `?.`로 접근했을 때 undefined가 나오는 것, 메서드 호출 `?.()`를 다룬다. 실행하면 에러 없이 undefined 또는 값이 출력된다.

## 실습 안내

`node lessons/06-옵셔널-체이닝/examples.js`로 실행한다.
