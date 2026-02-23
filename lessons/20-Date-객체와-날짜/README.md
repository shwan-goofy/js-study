# 20 Date 객체와 날짜

날짜와 시각은 Date 객체로 다룬다. 내부적으로 UTC 기준 밀리초를 저장하고, 로컬·UTC 메서드로 읽고 쓴다.

## 핵심 요약

- `new Date()`는 현재 시각, `new Date(ms)` 또는 `new Date(year, month, ...)`로 특정 시각을 만든다. month는 0부터다.
- `getFullYear`, `getMonth`, `getDate`, `getHours` 등과 setter, `getTime()`(ms)을 쓴다.

## 예제 설명

`examples.js`에서는 Date 생성, getter, `getTime`, 간단한 포맷 출력을 다룬다. 실행하면 현재 시각과 지정한 날짜 정보가 나온다.

## 실습 안내

`node lessons/20-Date-객체와-날짜/examples.js`로 실행한다.
