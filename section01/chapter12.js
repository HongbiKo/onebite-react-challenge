// 함수 선언문
function funcA() {
  console.log("funcA");
}

let varA = funcA;
varA();

// 함수 표현식
// 함수 호이스팅의 대상이 되지 않음 (값이 할당된 후에만 호출 가능)
let varB = function () {
  // 익명함수
  console.log("funcB");
};
varB();

// 화살표 함수
let varC = (value) => {
  console.log("value");
  return value + 1;
};

console.log(varC(10));
