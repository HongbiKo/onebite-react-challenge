// Promise

// 비동기 작업을 효율적으로 처리할 수 있도록 도와주는 자바스크립트의 내장 객체
// 비동기 작업을 감싸는 객체
// 감싸고 있는 비동기 작업을 실행시켜주거나 관리하는 역할을 함
// Promise의 효능 : 비동기 작업 실행 / 비동기 작업 상태 관리 / 비동기 작업 결과 저장 / 비동기 작업 병렬 실행 / 비동기 작업 다시 실행 기타 등등 ... 비동기 처리 작업을 위한 거의 모든 기능을 제공해주는 객체임

// Promise의 3가지 상태
// 대기(Pending) : 비동기 작업이 아직 완료되지 않은 상태
// 성공(Fullfilled) : 비동기 작업이 성공적으로 마무리 된 상태
// 실패(Rejeceted) : 비동기 작업이 실패한 상태

// 대기 -> 성공 : 해결 (Resolve)
// 대기 -> 실패 : 거부 (Reject)

// Youtue의 예시로 설명하자면,
// 유튜브 영상 로딩 중 -> 대기 (Pending)
// 영상 로딩 완료 -> 해결 (Resolve)
// 영상 시청 가능한 상태 -> 성공 (Fullfilled)
// 영상 로딩 실패 -> 거부 (Reject)
// 영상 시청 불가능 상태 -> 실패 (Rejected)

const promise = new Promise((reslove, reject) => {
  // 비동기 작업을 수행하는 함수
  // Promise 객체가 생성됨과 동시에 자동으로
  // 이 콜백함수를 호출해서 안에 있는 비동기작업들을 실행해줌
  // executor
  // 두 가지의 매개변수를 받음 -> resolve, reject
  // resolve : 비동기 작업을 성공 상태로 바꿈
  // reject : 비동기 작업을 실패 상태로 바꿈
  // 그리고 각각의 인수에 promise의 결과값을 전달 할 수 있음

  setTimeout(() => {
    const num = 10;
    if (typeof num === "number") {
      reslove(num + 10);
    } else {
      reject("num이 숫자가 아닙니다.");
    }
  }, 2000);
});

// promise의 결과값을 이용
// then 메서드 -> 그 후에
// promise가 해결(Resolve)되었을 때 호출되는 메서드

// then 메서드에 인수로 콜백함수를 넣게 되면, Promise의 executor에서 resolve를 호출시
// then 메서드(그 후에)에 전달한 콜백함수를 실행시켜줌
// 그러면서 동시에 resolve의 인수로 전달한 값을 매개변수로 전달해줌

promise.then((value) => {
  console.log(value);
});

// 만약 reject를 호출한다면
// then 메서드는 실행되지 않음 (then은 성공했을때만)
// 이럴때는 catch 메서드를 사용

promise.catch((error) => {
  console.log(error);
});

// promise의 강력한 기능 중 하나인
// then 메서드는 Promise를 다시 반환함
// then 메서드의 호출 결과가 promise를 다시 그대로 반환함
// 따라서 연결해서 사용할 수도 있음 -> Promise 체이닝

promise
  .then((value) => {
    console.log(value);
  })
  .catch((error) => {
    console.log(error);
  });

// num을 고정값이 아니라 동적으로 바꿔주보자.

function add10(num) {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof num === "number") {
        resolve(num + 10);
      } else {
        reject("num이 숫자가 아닙니다.");
      }
    }, 3000);
  });
  return promise;
}

const p = add10(0);
p.then((result) => {
  console.log(result); // 10

  const newP = add10(result);
  newP.then((result) => {
    console.log(result); // 20
  });
});

// 콜백지옥이 발생하려하는 것이 보임
// 그래서 Promise는 콜백지옥을 방지하기 위해 then메서드에서 새로운 Promise을 반환해줌

p.then((result) => {
  console.log(result); // 10
  const newP = add10(result);
  return newP;
}).then((result) => {
  console.log(result); // 20
});

// 더 간결하게 할 수도 있음
add10(0)
  .then((result) => {
    console.log(result); // 10
    return add10(result);
  })
  .then((result) => {
    console.log(result); // 20
    return add10(result);
  })
  .then((result) => {
    console.log(result); // 30
  })
  .catch((error) => {
    console.log(error);
  });

// promise객체는 자바스크립트에서 비동기작업을 효율적으로 처리하기 위해 굉장히 많이 사용됨
// api 호출이나 다른 서버와 작업한다든지 할 때 주로 사용
