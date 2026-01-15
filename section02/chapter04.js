// 1. spread 연산자
// -> spread : 흩뿌리다, 펼치다 라는 뜻
// -> 객체나 배열에 저장된 여러개의 값을 개별로 흩뿌려주는 역할

let arr1 = [1, 2, 3];
let arr2 = [4, ...arr1, 5, 6];
console.log(arr2); // [4, 1, 2, 3, 5, 6]

let obj1 = { a: 1, b: 2 };
let obj2 = { ...obj1, c: 4, d: 4 };
console.log(obj2); // { a: 1, b: 2, c: 4, d: 4 }

function funcA(p1, p2, p3) {
  console.log(p1, p2, p3);
}

funcA(...arr1); // 1 2 3

// 2. rest 매개변수
// -> rest는 나머지, 나머지 매개변수
// rest 매개변수 뒤에는 추가적으로 매개변수를 더 선언할 수 없다 -> 따라서, rest 매개변수를 쓸때는 항상 마지막에 오도록 써야함
function funcB(one, ...args) {
  console.log(args); // [2, 3]
  console.log(one); // 1
  console.log(args.length); // 2
  console.log(args[0]); // 2
  console.log(args[1]); // 3
  console.log(args[2]); // undefined
}
funcB(...arr1);
