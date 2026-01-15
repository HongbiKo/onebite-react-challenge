// 1. 상수 객체
const animal = {
  type: "고양이",
  name: "나비",
  color: "black",
};

animal.age = 2; // 추가
animal.name = "까망이"; // 수정
delete animal.color; // 삭제

console.log(animal); // { type: '고양이', name: '까망이', age: 2 }

// 2. 메서드
// -> 값이 함수인 프로퍼티를 말함
// 객체의 동작을 정의할 때 사용

const person = {
  name: "이정환",
  // 메서드 선언
  sayHi() {
    console.log("안녕!");
  },
};

person.sayHi(); // '안녕!'
person["sayHi"](); // '안녕!'
