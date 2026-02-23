// 33 화살표 함수 다시 살펴보기 - node lessons/33-화살표-함수-다시-살펴보기/examples.js

const obj = {
  name: "Obj",
  regular: function () {
    console.log("regular this:", this?.name);
  },
  arrow: () => {
    console.log("arrow this:", this?.name);
  },
};
obj.regular();
obj.arrow();

const outerThis = { name: "outer" };
function runCallback(fn) {
  fn();
}
runCallback(obj.regular);
runCallback(obj.regular.bind(obj));

const capture = {
  name: "capture",
  run() {
    const arrow = () => console.log("arrow in method this:", this.name);
    arrow();
  },
};
capture.run();

const add = (a, b) => a + b;
console.log("add(1,2):", add(1, 2));
