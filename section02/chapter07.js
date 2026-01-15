// 배열 메서드 조작
// 6가지의 요소 조작 메서드

// 1. push
// 배열의 맨 뒤에 새로운 요소를 추가하는 메서드
// 추가한 배열의 길이를 반환함
let arr1 = [1, 2, 3];
let newLength = arr1.push(4);
console.log(arr1); // [1, 2, 3, 4]
console.log(newLength); // 4

// 2. pop
// 배열의 맨 뒤에 있는 요소를 제거하고, 제거한 요소를 반환
let arr2 = [1, 2, 3];
const poppedItem = arr2.pop();
console.log(arr2); // [1, 2]
console.log(poppedItem); // 3

// 3. shift
// 배열의 맨 앞에 있는 요소를 제거하고, 제거한 요소를 반환
let arr3 = [1, 2, 3];
const shiftedItem = arr3.shift();
console.log(shiftedItem, arr3); // 1 [2, 3]

// 4. unshift
// 배열의 맨 앞에 새로운 요소를 추가
// 변경된 배열의 길이를 반환
let arr4 = [1, 2, 3];
const newLength2 = arr4.unshift(0);
console.log(newLength2, arr4); // 4 [0, 1, 2, 3]

// 5. slice
// 마치 가위처럼, 배열의 특정 범위를 잘라내서 새로운 배열로 반환
// 자르고 싶은 시작 인덱스 지정 ~ 자르고 싶은 끝 인덱스 + 1 까지 잘라야함 -> 지정한 부분이 잘림
// 배열의 뒤에서부터 자르려면 음수 값을 넣어줘야 함 (몇 개 잘라서 그걸 사용할지 개수 쓰면 됨)

let arr5 = [1, 2, 3, 4, 5];
let sliced = arr5.slice(2, 5);
let sliced2 = arr5.slice(2);
let sliced3 = arr5.slice(-1);
let sliced4 = arr5.slice(-3);

console.log(sliced); // [3, 4, 5]
console.log(sliced2); // [3, 4, 5]
console.log(arr5); // [1, 2, 3, 4, 5]
console.log(sliced3); // [5]
console.log(sliced4); // [3, 4, 5]

// 6. concat
// 두개의 서로 다른 배열을 이어 붙여서 새로운 배열을 반환
let arr6 = [1, 2];
let arr7 = [3, 4];

let concatedArr = arr6.concat(arr7);
console.log(concatedArr); // [1, 2, 3, 4]
