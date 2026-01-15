// async
// 어떤 함수를 비동기 함수로 만들어주는 키워드
// 함수가 프로미스를 반환하도록 변환해주는 키워드

async function getData() {
  return {
    name: "이정환",
    id: "winterlood",
  };
}

// async를 붙여주면 객체를 그대로 반환하는 함수가 아니라
// 객체를 결과값으로 갖는 새로운 프로미스를 반환하는 함수로 변함

console.log(getData()); // Promise { { name: '이정환', id: 'winterlood' } }

// 만약, async 함수가 위처럼 일반적인 객체를 반환하는 함수가 아니라
// 애초에 프로미스를 반환하는 함수였다면 별다른 기능을 하지 않고, 프로미스를 반환하도록 그냥 내버려둠

async function getData2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        name: "이정환",
        id: "winterlood",
      });
    }, 1500);
  });
}
console.log(getData2()); // Promise { <pending> }

// 그럼 어디에 써먹을 수 있을까?

// await 키워드와 함께 사용했을때!

// await
// async 함수 내부에서만 사용이 가능한 키워드
// 비동기 함수가 다 처리되기를 기다리는 역할

function printData() {
  getData2().then((value) => {
    console.log(value);
  });
}

printData(); // { name: '이정환', id: 'winterlood' }

// 원래는 then 메서드를 사용해서 프로미스의 결과값을 받아왔지만
// await 키워드를 사용하면 좀 더 간결하게 작성할 수 있음

async function printData2() {
  const data = await getData2(); // getData2 함수가 처리될 때까지 기다렸다가 결과값을 data에 할당
  console.log(data);
}

printData2(); // { name: '이정환', id: 'winterlood' }

// async와 await 키워드를 사용하면 비동기 작업을 동기 작업으로 처리하듯이 간결하게 작성할 수 있음
// await은 async 함수 내부에서만 사용 가능하다는 점 유의!
