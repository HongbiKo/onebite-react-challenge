function delay(ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
}

async function main() {
  console.log("3초 후 결과를 공개하겠습니다!");
  await delay(3000);
  console.log("승자는 김효빈!");
}

main();

function receiveOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("주문 접수가 완료되었습니다.");
      resolve("주문번호: 123");
    }, 2000);
  });
}

function processOrder(orderId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`[${orderId}] 주문이 처리 되었습니다.`);
      resolve(orderId);
    }, 2000);
  });
}

function cancelOrder(orderId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`[${orderId}] 주문이 취소되었습니다.`);
      resolve(orderId);
    }, 1500);
  });
}

receiveOrder()
  .then((orderId) => processOrder(orderId))
  .then((orderId) => cancelOrder(orderId))
  .catch((error) => console.error(error));

//
// async /await 버전으로 해보기
async function orderFunction() {
  try {
    const orderId = await receiveOrder();
    const processOrderId = await processOrder(orderId);
    const cancelOrderId = await cancelOrder(processOrderId);
  } catch (error) {
    console.error(error);
  }
}

orderFunction();
