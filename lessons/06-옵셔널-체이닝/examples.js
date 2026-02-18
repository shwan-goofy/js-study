// 06 옵셔널 체이닝 - node lessons/06-옵셔널-체이닝/examples.js

const user = { name: "Kim", address: { city: "Seoul" } };
console.log("user.address.city:", user?.address?.city);
console.log("user.unknown?.x:", user.unknown?.x);

const nil = null;
console.log("nil?.prop:", nil?.prop);

const obj = { greet: function () { return "hi"; } };
console.log("obj.greet?.():", obj.greet?.());
console.log("obj.missing?.():", obj.missing?.());

const key = "name";
console.log("user?.[key]:", user?.[key]);
