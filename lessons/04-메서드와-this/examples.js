// 04 메서드와 this - node lessons/04-메서드와-this/examples.js

const obj = {
  name: "Obj",
  greet: function () {
    console.log("this.name:", this.name);
  },
};
obj.greet();

const greetFn = obj.greet;
greetFn();

const bound = obj.greet.bind(obj);
bound();

const arrowObj = {
  name: "Arrow",
  greet: function () {
    const inner = () => console.log("inner this:", this.name);
    inner();
  },
};
arrowObj.greet();
