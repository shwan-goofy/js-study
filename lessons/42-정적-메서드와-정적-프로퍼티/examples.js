// 42 정적 메서드와 정적 프로퍼티 - node lessons/42-정적-메서드와-정적-프로퍼티/examples.js

class User {
  static count = 0; // 정적 프로퍼티

  constructor(name, role = "user") {
    this.name = name;
    this.role = role;
    User.count++;
  }

  // 팩토리 메서드 - 특정 조건으로 인스턴스 생성
  static createAdmin(name) {
    return new User(name, "admin");
  }

  static createGuest() {
    return new User("Guest", "guest");
  }

  // 인스턴스와 무관한 유틸리티
  static isValidName(name) {
    return typeof name === "string" && name.length >= 2;
  }

  toString() {
    return `User(${this.name}, ${this.role})`;
  }
}

const alice = new User("Alice");
const admin = User.createAdmin("Bob");
const guest = User.createGuest();

console.log(alice.toString());
console.log(admin.toString());
console.log(guest.toString());
console.log("총 생성된 User 수:", User.count); // 3

console.log("isValidName('Kim'):", User.isValidName("Kim")); // true
console.log("isValidName('K'):", User.isValidName("K"));     // false

// 인스턴스에서 정적 메서드 접근 불가
console.log("alice.count:", alice.count);             // undefined
console.log("alice.createAdmin:", alice.createAdmin); // undefined

// 정적 메서드 상속
class AdminUser extends User {
  constructor(name) {
    super(name, "admin");
  }

  // 정적 메서드 오버라이딩
  static createGuest() {
    console.log("AdminUser에서 오버라이드된 createGuest");
    return super.createGuest(); // 부모의 정적 메서드 호출
  }
}

const adminGuest = AdminUser.createGuest();
console.log(adminGuest.toString());
console.log("AdminUser.isValidName 상속:", typeof AdminUser.isValidName); // function
