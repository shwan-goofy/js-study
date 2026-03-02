// 43 private, protected 프로퍼티와 메서드 - node lessons/43-private-protected-프로퍼티와-메서드/examples.js

// _ 관례: "내부용"임을 알리지만 실제로는 막히지 않음
class OldStyle {
  constructor(value) {
    this._value = value; // 관례상 내부용
  }
  getValue() {
    return this._value;
  }
}
const old = new OldStyle(42);
old._value = 999; // 외부에서 접근 가능 (막히지 않음)
console.log("_value 직접 접근:", old._value); // 999

// # private 필드: 진짜로 외부 접근 차단
class BankAccount {
  #balance = 0; // private 필드 선언 필수
  #owner;

  constructor(owner, initialBalance) {
    this.#owner = owner;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("입금액은 0보다 커야 합니다");
    this.#balance += amount;
    console.log(`${this.#owner}: ${amount}원 입금 → 잔액 ${this.#balance}원`);
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error("잔액 부족");
    this.#balance -= amount;
    console.log(`${this.#owner}: ${amount}원 출금 → 잔액 ${this.#balance}원`);
  }

  get balance() {
    return this.#balance; // getter로만 읽기 허용
  }

  // private 메서드
  #formatBalance() {
    return `${this.#balance.toLocaleString()}원`;
  }

  printStatement() {
    console.log(`계좌주: ${this.#owner}, 잔액: ${this.#formatBalance()}`);
  }
}

const account = new BankAccount("홍길동", 10000);
account.deposit(5000);
account.withdraw(3000);
account.printStatement();
console.log("balance getter:", account.balance);

// private 필드에 외부 접근 시도 → SyntaxError (파싱 단계에서 차단)
try {
  // account.#balance; // 이 줄을 주석 해제하면 SyntaxError
  eval("account.#balance");
} catch (e) {
  console.log("private 필드 외부 접근:", e.constructor.name); // SyntaxError
}

// Object.keys에도 노출되지 않음
console.log("Object.keys:", Object.keys(account)); // []
