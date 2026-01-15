// 1. Date 객체를 생성하는 방법
let date1 = new Date(); // 생성자
console.log(date1); // 현재 날짜와 시간

let date2 = new Date("1997/01/07/23/59/59");
console.log(date2); // Thu Jan 07 1997 23:59:59 GMT+0900 (KST)

// 2. 타임 스탬프
// 특정 시간이 '1970/01/01 00시 00분 00초'(협정세계시(세계 모든 나라가 표준으로 사용하는 시간이 시작되는 지점)-UTC)로 부터 몇 ms가 지났는지를 의미하는 숫자값
let ts1 = date1.getTime();
console.log(ts1); // 1717054863453 (예시값, 현재시간에 따라 다름)

// 새로운 date 객체를 생성되는데 이용될 수도 있음
let date4 = new Date(ts1);
console.log(date4); // 현재 날짜와 시간

// 3. 시간 요소를 추출하는 방법
let year = date1.getFullYear();
let month = date1.getMonth() + 1;
// 자바스크립트의 1월은 0부터 시작하기 때문
let date = date1.getDate();

let hour = date1.getHours();
let minute = date1.getMinutes();
let second = date1.getSeconds();

console.log(`${year}년 ${month}월 ${date}일 ${hour}시 ${minute}분 ${second}초`);
// 2024년 6월 29일 13시 51분 3초 (예시값, 현재시간에 따라 다름)

// 4. 시간 수정하기
date1.setFullYear(2023);
date1.setMonth(2);
// +1이 되기 때문에 2를 집어넣었을땐 실제로 3이 되겠구나 생각하면 됨
date.setDate(30);
date1.setHours(23);
date1.setMinutes(59);
date1.setSeconds(59);

console.log(date1); // Thu Mar 30 2023 23:59:59 GMT+0900 (KST)

// 5. 시간을 여러 포맷으로 출력하기
console.log(date1.toDateString());
// Thu Mar 30 2023 // 시간을 제외하고 날짜만 출력

console.log(date1.toLocaleString());
// 2023. 3. 30. 오후 11:59:59 // 로컬 시간 포맷으로 출력
