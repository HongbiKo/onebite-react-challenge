// 1. Number Type
let num1 = 27;
let num2 = 1.5;
let num3 = -20;

console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);
console.log(num1 % num2); // 모듈러 연산 (나머지 연산)

let inf = Infinity;
let mInf = -Infinity;

let nan = NaN;

console.log(1 * "hello"); // NaN

// 2. String Type
let myName = "이정환";
let myLocation = "목동";
let introduce = myName + myLocation;

console.log(introduce); // 이정환목동

let introduceText = `${myName}은 ${myLocation}에 살고 있습니다.`;
// 템플릿 리터럴 문법
console.log(introduceText); // 이정환은 목동에 살고 있습니다.

// 3. Boolean Type
let isSwitchOn = true;
let isSwitchOff = false;

console.log(isSwitchOn); // true
console.log(isSwitchOff); // false

// 4. Null Type (아무것도 없다)
let empty = null;

// 5. Undefined Type (정의되지 않음)
let none;
console.log(none); // undefined
