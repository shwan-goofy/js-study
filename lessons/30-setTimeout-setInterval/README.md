# 30 setTimeout과 setInterval

`setTimeout(fn, ms)`는 ms 밀리초 뒤에 fn을 한 번 실행한다. `setInterval(fn, ms)`는 ms마다 반복 실행한다. 둘 다 타이머 ID를 반환하고, `clearTimeout`/`clearInterval`로 취소할 수 있다.

## 핵심 요약

- 스케줄된 콜백은 메인 스크립트와 다른 콜백이 끝난 뒤, 이벤트 루프에서 실행된다.
- Node에서 타이머가 있으면 프로세스가 바로 종료되지 않고 기다린다.

## CS/런타임 설명

이벤트 루프가 콜 스택이 비었을 때 태스크 큐(또는 타이머 큐)에서 대기 중인 콜백을 꺼내 실행한다. setTimeout(fn, 0)도 "가능한 빨리" 실행할 뿐, 즉시가 아니다. Node는 libuv 기반으로 타이머를 관리한다.

## 예제 설명

`examples.js`에서는 setTimeout으로 지연 출력, setInterval로 반복 후 clearInterval로 멈추는 것을 다룬다. 실행하면 순서대로 로그가 나온다.

## 실습 안내

`node lessons/30-setTimeout-setInterval/examples.js`로 실행한다.
