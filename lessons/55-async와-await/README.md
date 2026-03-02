# 55 async와 await

`async/await`는 프라미스 기반 비동기 코드를 동기 코드처럼 읽히도록 작성하는 문법이다. 내부적으로는 프라미스를 사용하며, 복잡한 체이닝을 훨씬 간결하게 표현한다.

## 핵심 요약

- `async function`은 항상 프라미스를 반환한다. 일반 값을 `return`해도 프라미스로 감싸진다.
- `await`은 프라미스가 settled될 때까지 해당 `async` 함수의 실행을 일시 정지한다. 다른 코드 실행은 계속된다.
- `await`은 `async` 함수 안에서만 사용할 수 있다(최상위 레벨 await 제외).
- 에러 처리는 `try..catch`로 한다. `await`이 reject된 프라미스를 만나면 에러를 던진다.
- `await Promise.all([...])`로 여러 프라미스를 병렬로 기다릴 수 있다.

## CS/런타임 설명

`async/await`는 제너레이터 기반으로 구현되어 있다고 이해하면 쉽다. `await`을 만나면 함수가 중단되고 제어권이 이벤트 루프로 돌아간다. 프라미스가 완료되면 마이크로태스크 큐를 통해 중단된 지점부터 재개된다. 성능 면에서 `.then` 체이닝과 동일하다.

## FE 연관 개념

`async/await`는 현대 프론트엔드 개발의 핵심이다.

- **Next.js 서버 컴포넌트**: `async function Page() { const data = await fetch(...); return <div>{data}</div>; }`처럼 컴포넌트 자체를 `async` 함수로 만들 수 있다. 서버에서 데이터를 기다렸다가 렌더링한다.
- **React useEffect 내 비동기 처리**: `useEffect` 자체는 async를 직접 지원하지 않아, 내부에 async 함수를 별도로 정의하고 호출하는 패턴(`async function fetchData() {...}; fetchData();`)이 관례이다.
- 이 두 패턴 모두 `async/await`의 작동 원리를 알아야 이해가 된다.

## 예제 설명

`examples.js`에서는 async 함수의 반환값, `await`으로 프라미스 기다리기, `try..catch`로 에러 처리, `Promise.all`과 병렬 처리를 다룬다.

## 실습 안내

`node lessons/55-async와-await/examples.js`로 실행한다.
