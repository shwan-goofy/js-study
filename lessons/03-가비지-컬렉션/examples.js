// 03 가비지 컬렉션 - node lessons/03-가비지-컬렉션/examples.js

let ref = { data: "large object", id: 1 };
console.log("참조 유지:", ref.id);

ref = null;
console.log("참조 제거 후 ref:", ref);

function createTemp() {
  const temp = { value: 42 };
  return temp;
}
const held = createTemp();
console.log("함수 반환 후에도 held로 도달 가능:", held.value);

function noRef() {
  const onlyHere = { x: 1 };
}
noRef();
console.log("noRef 종료 후 onlyHere는 도달 불가, GC 대상");
