# 18 Object.keys, values, entries

객체의 키·값·엔트리를 배열로 얻을 때 `Object.keys(obj)`, `Object.values(obj)`, `Object.entries(obj)`를 쓴다. 심볼 키는 포함되지 않는다.

## 핵심 요약

- `keys`: 프로퍼티 키 배열. `values`: 값 배열. `entries`: [키, 값] 배열.
- 열거 가능한 프로퍼티만 나온다. `Object.getOwnPropertyNames`는 심볼 제외 모든 자체 프로퍼티를 준다.

## 예제 설명

`examples.js`에서는 keys/values/entries 결과와, entries로 만든 배열을 `Object.fromEntries`로 다시 객체로 만드는 것을 다룬다. 실행하면 각 메서드의 반환값이 나온다.

## 실습 안내

`node lessons/18-Object-keys-values-entries/examples.js`로 실행한다.
