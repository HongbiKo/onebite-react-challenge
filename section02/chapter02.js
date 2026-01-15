// 1. 단락 평가
// 특정 조건에 맞춰서 다음의 내용을 평가할지 안할지 결정할 수 있음
// falsy한 값, truthy한 값도 같은 결과를 나타냄
function returnFalse() {
  console.log("false 함수");
  return undefined;
}

function returnTrue() {
  console.log("true 함수");
  return 10;
}

console.log(returnFalse() && returnTrue());
// false함수 -> undefined
console.log(returnTrue() && returnFalse());
// true 함수 -> false 함수 -> undefined
console.log(returnTrue() || returnFalse());
// true 함수 -> 10

// 단락 평가 활용 사례
function printName(person) {
  const name = person && person.name;
  console.log(name || "person의 값이 없음");
}

printName(); // person의 값이 없음
printName({ name: "이정환" }); // 이정환
