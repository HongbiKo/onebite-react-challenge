// 1. null 병합 연산자
// -> 존재하는 값을 추려내는 기능
// -> null, undefined가 아닌 값을 찾아내는 연산자
// a ?? b 는 a가 null 또는 undefined일 경우 b를 반환하고, 그 밖의 값이면 a를 그대로 반환
// null ?? '기본값' -> '기본값'
// undefined ?? '기본값' -> '기본값'
// 0 ?? '기본값' -> 0 (0은 null/undefined가 아니므로 유지)
// '' ?? '기본값' -> '' (빈 문자열도 null/undefined가 아니므로 유지)
// false ?? '기본값' -> false (false도 null/undefined가 아니므로 유지)

let var1;
let var2 = 10;
let var3 = 20;

let var4 = var1 ?? var2;
console.log(var4); // 10

let var5 = var1 ?? var3;
console.log(var5); // 20

let var6 = var2 ?? var3;
console.log(var6); // 10

let userName;
let userNickname = "winderlood";

let displayName = userName ?? userNickname;
console.log(displayName); // "winderlood"

// 2. typeof 연산자
// -> 값의 타입을 문자열로 반환하는 기능을 하는 연산자

let var7 = 1;
var7 = 20;

let t1 = typeof var7;
console.log(t1); // number

// 3. 삼항 연산자
// -> 항을 3개 사용하는 연산자
// -> 조건식을 이용해서 참, 거짓일 때의 값을 다르게 반환

let var8 = 10;

// 요구사항 : 변수 res에 var8의 값이 짝수 -> '짝', 홀수 -> '홀'을 저장
let res = var8 % 2 === 0 ? "짝" : "홀";
console.log(res); // 짝
