// 5가지 요소 순회 및 탐색 메서드
// 1. forEach
// 모든 요소를 순회하면서, 각각의 요소에 특정 동작을 수행시키는 메서드

let arr1 = [1, 2, 3]; // 콜백함수가 총 3회 호출 되겠지

arr1.forEach(function (item, idx, arr) {
  console.log(idx, item * 2); // 0 2, 1 4, 2 6
});

let doubledArr = [];

arr1.forEach((item) => {
  doubledArr.push(item * 2);
});

console.log(doubledArr); // [2, 4, 6]

// 2. includes
// 배열에 특정 요소가 있는지 확인하는 메서드
let arr2 = [1, 2, 3];
console.log(arr2.includes(2)); // true
console.log(arr2.includes(4)); // false

// 3. indexOf
// 특정 요소의 인덱스(위치)를 찾아서 반환하는 메서드
// 반복하는 같은 요소들이 있으면 가장 첫번째 요소의 인덱스를 반환
// 존재 하지 않는 요소가 있으면 -1을 반환함
let arr3 = [1, 2, 3];
let index = arr3.indexOf(2);
console.log(index); // 1

// 4. findIndex
// 모든 요소를 순회하면서, 콜백함수를 만족하는
// 특정 요소의 인덱스(위치)를 반환하는 메서드 (처음 찾은 요소 인덱스만 반환)
// 존재하지 않은 요소가 있으면 -1을 반환함
// findIndex 메서드를 쓰는 이유는 indexOf 메서드는 원시타입이 아닌 객체 타입의 값들이 저장된 배열에서는 정확한 요소의 위치를 찾아 내기 어렵기 때문 -> 기본적으로 얕은 비교를 하기 때문 (참조값 비교 / 프로퍼티를 기준으로 비교하지 않음)
//
let arr4 = [1, 2, 3];
let index2 = arr4.findIndex((item) => {
  if (item === 2) return true;
});

console.log(index2); // 1

let objectArr = [{ name: "이정환" }, { name: "홍길동" }];

console.log(objectArr.indexOf({ name: "이정환" })); // -1 (참조값이 다르기 때문에)

console.log(objectArr.findIndex((item) => item.name === "이정환")); // 0 (프로퍼티 값을 기준으로 비교하기 때문에)

// indexOf는 특정한 값을 찾을 때 얕은 비교를 사용함!
// findIndex는 콜백함수를 이용해서 우리가 직접 특정 프로터티 값을 비교시킬 수 있기 때문에 복잡한 객체값도 조건식만 잘 만들어주면 됨

// 5. find
// 모든 요소를 순회하면서 콜백함수를 만족하는 요소를 찾는데, 요소를 그대로 반환함

let arr5 = [{ name: "이정환" }, { name: "홍길동" }];

const finded = arr5.find((item) => item.name === "이정환");
console.log(finded); // {name: '이정환'}
