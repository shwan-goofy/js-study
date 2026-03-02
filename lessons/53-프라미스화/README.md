# 53 프라미스화

콜백 기반 함수를 프라미스를 반환하는 함수로 변환하는 것을 프라미스화(promisification)라고 한다. 레거시 API나 Node.js 내장 모듈을 프라미스/async-await 방식으로 사용할 때 필요하다.

## 핵심 요약

- 에러 우선 콜백 함수를 프라미스를 반환하는 함수로 감싸는 패턴이다.
- Node.js의 `util.promisify(fn)`으로 자동 변환할 수 있다.
- 콜백이 여러 개의 성공 결과를 반환하는 경우엔 프라미스화에 한계가 있다.
- 직접 만드는 promisify는 클로저를 활용해 원본 함수를 감싼다.

## CS/런타임 설명

`util.promisify`는 Node.js 에러 우선 콜백 관례(`(err, result) => void`)를 따르는 함수를 변환한다. 변환된 함수는 호출 시 프라미스를 반환하며, 콜백의 `err`이 있으면 reject, 없으면 `result`로 resolve한다. `util.promisify.custom` 심볼로 커스텀 프라미스화 로직을 지정할 수 있다.

## 예제 설명

`examples.js`에서는 에러 우선 콜백 함수를 직접 promisify하고, Node.js의 `util.promisify`를 사용해 `fs.readFile`을 프라미스화하는 방법을 다룬다.

## 실습 안내

`node lessons/53-프라미스화/examples.js`로 실행한다.
