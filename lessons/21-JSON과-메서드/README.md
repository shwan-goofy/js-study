# 21 JSON과 메서드

JSON은 데이터 교환 형식이다. `JSON.stringify`로 객체를 문자열로, `JSON.parse`로 문자열을 객체로 바꾼다. 함수·심볼·undefined 등은 직렬화되지 않는다.

## 핵심 요약

- `JSON.stringify(value, replacer?, space?)`로 직렬화한다. replacer로 키·값을 걸러낼 수 있다.
- `JSON.parse(str, reviver?)`로 파싱한다. reviver로 역직렬화 중 변환할 수 있다.

## 예제 설명

`examples.js`에서는 간단한 객체의 stringify/parse, replacer와 space, parse reviver를 다룬다. 실행하면 직렬화·파싱 결과가 나온다.

## 실습 안내

`node lessons/21-JSON과-메서드/examples.js`로 실행한다.
