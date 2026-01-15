// CJS 방식으로 불러오기

// const moduleData = require("./math");

// console.log(moduleData);
// { add: [Function: add], sub: [Function: sub] }

// console.log(moduleData.add(1, 2)); // 3
// console.log(moduleData.suㅠb(1, 2)); // -1

// const { add, sub } = require("./math");

// console.log(add(1, 2)); // 3
// console.log(sub(1, 2)); // -1
//
//
//
//
//
// 패키지 내에서 ES 모듈을 쓰겠다는 설정을 먼저 해야함 -> package.json에 "type": "module" 추가
// 앞으로 seciton03 패키지는 ES 모듈 시스템을 사용하겠다는 뜻
// CJS 모듈 시스템은 사용할 수 없음 -> ES 모둘과 CJS 모듈은 같이 쓸 수 없음 (require 대신 import 사용)

// ESM 방식으로 불러오기

import mul, { add, sub } from "./math.js";

// ES 모듈 시스템을 이용할때는 루트에 꼭 확장자를 써야함!! (.js)

console.log(add(1, 2)); // 3
console.log(sub(1, 2)); // -1
console.log(mul(2, 3)); // 6

import randomColor from "randomcolor";

const color = randomColor();
console.log(color); // #e4d354

// node_modules 폴더나 package-lock.json 파일이 지워지면
// 코드를 작동시키면 오류가 발생함

// but
// 지워져도 package.json 파일에 dependencies에 라이브러리 정보만
// 가지고 있어도 원래 설치 되었던 것처럼 다시 설치할 수 있음

// npm install or npm i

// package.json의 dependencies의 정보를 기준으로 모든 패키지 라이브러리가 다시 설치됨

// 따라서, 보통은 node.js 패키지를 압축해서 누군가한테 공유하거나 깃허브에 올릴 때 node_modules 폴더는 굳이 포함시키지 않음

// pacakge.json만 있으면 언제든지 npm install을 통해서 필요한 라이브러리를 다시 설치할 수 있기 때문!
