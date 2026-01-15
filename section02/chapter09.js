// 5가지 배열 변형 메서드
// 1. filter
// 기존 배열에서 조건을 만족하는 요소들만 필터링하여 새로운 배열로 반환
// filter 메서드는 웹서비스를 개발할때, 특정조건에 의해서 검색시키거나 카테고리별 필터링에 필수적으로 사용함
let arr1 = [
  { name: "이정환", hobby: "테니스" },
  { name: "김효빈", hobby: "테니스" },
  { name: "홍길동", hobby: "독서" },
];

const tennisPeole = arr1.filter((item) => item.hobby === "테니스");

console.log(tennisPeole);
// [ { name: '이정환', hobby: '테니스' }, { name: '김효빈', hobby: '테니스' } ]

// 2. map
// 배열의 모든 요소를 순회하면서, 각각 콜백함수를 실행하고 그 결과값들을 모아서 새로운 배열로 반환함
// forEach 메서드와 유사하지만, forEach는 반환값이 없고, map은 새로운 배열을 반환함 --> 즉, 배열을 변형시킨 새로운 배열을 만들때 사용함
let arr2 = [1, 2, 3];
const newArr2 = arr2.map((item, idx, arr) => {
  console.log(idx, item);
  return item * 2;
});
console.log(arr2); // [1, 2, 3]
console.log(newArr2); // [2, 4, 6]

const name = arr1.map((item) => item.name);
console.log(name); // [ '이정환', '김효빈', '홍길동' ]

// 3. sort
// 배열을 사전순으로 정렬하는 메서드 -> 원본배열을 정렬해서 변형시킴
// 배열이 문자열이 아니라 숫자값으로 이루어진 배열이면 정상적으로 작동하지 않음 -> 특정 조건식을 달아주자
// 비교 함수가 양수를 반환 -> a와 b 중 b가 a보다 앞이어야함
// 비교 함수가 음수를 반환 -> a와 b 중 a가 b보다 앞이어야함
let arr3 = ["b", "a", "c"];
arr3.sort();
console.log(arr3); // [ 'a', 'b', 'c' ]

let arr4 = [10, 3, 5];
arr4.sort((a, b) => {
  // 오름 차순 배치
  if (a > b) {
    // b가 a 앞에 와라 -> b, a 배치
    return 1;
  } else if (a < b) {
    // a가 b 앞에 와라 -> a, b 배치
    return -1;
  } else {
    // 두 값의 자리를 바꾸지 마라 (같은 값) -> a, b 자리를 그대로 유지
    return 0;
  }
});
console.log(arr4); // [ 3, 5, 10 ]

arr4.sort((a, b) => {
  // 내림 차순 배치
  if (a > b) {
    // a가 b 앞에 와라 -> a, b 배치
    return -1;
  } else if (a < b) {
    // b가 a 앞에 와라 -> b, a 배치
    return 1;
  } else {
    return 0;
  }
});

console.log(arr4); // [ 10, 5, 3 ]

// 4. toSorted (가장 최근에 추가된 최신 함수)
// 정렬된 새로운 배열을 반환하는 메서드
let arr5 = ["c", "a", "b"];
let sortedArr5 = arr5.toSorted();
console.log(arr5); // [ 'c', 'a', 'b' ]
console.log(sortedArr5); // [ 'a', 'b', 'c' ]

// 5. join
// 배열의 모든 요소를 하나의 문자열로 합쳐서 반환하는 메서드 (문자열 반환)
let arr6 = ["hi", "im", "winterlood"];
let arr6Str = arr6.join(" ");
console.log(arr6Str); // hi im winterlood
