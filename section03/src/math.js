// math 모듈

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

// CJS 방식으로 내보내기
// module.exports = {
//   add,
//   sub,
// };

// ESM 방식으로 내보내기
export { add, sub };

// 자주 사용되는 추가적인 몇가지 기능

// 1. 함수 선언문 앞에 export 붙이기
// export function add(a, b) {}
// export function sub(a, b) {}

// 2. 하나의 모듈을 대표하는 디폴트값을 내보내는 방법
export default function multiply(a, b) {
  return a * b;
}
// 디폴트 값이 되면서, math 모듈을 대표하는 단하나의 기본값이 됨

// 기본값으로써 내보내졌기 때문에 다른 모듈에서 사용할 때
// 중괄호에서 불러주는 것이 아니라
// 새로운 import 문을 만들어서 불러줘야함 (중괄호 없이)

// import multiply from "./math.js";

// 그리고 기본값은 불러올 때 이름을 맘대로 정해서 불러올 수 있음
// import mul from "./math.js";
