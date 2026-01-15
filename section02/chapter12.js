// 콜백함수

function add(a, b) {
  setTimeout(() => {
    const sum = a + b;
    console.log(sum);
  }, 3000);
}

add(1, 2); // 3 (3초 후에 출력)

// 비동기함수의 결과값이 sum이라는 변수의 결과값를 함수 밖에서도 사용하고 싶다면?

// add 함수를 호출할때, 인수로 비동기 처리의 결과값을 사용하고자 하는 콜백함수를 전달해주면 됨

function add2(a, b, callback) {
  setTimeout(() => {
    const sum = a + b;
    callback(sum);
  }, 3000);
}

add2(1, 2, (value) => {
  console.log(value);
});

// 비동기 작업을 하는 함수의 결과값을 함수 외부에서 이용하고 싶다면
// 위의 방식처럼 인수로 콜백함수를 전달 -> 매개변수로 콜백함수를 받아서, 비동기 함수 안에서 콜백함수를 호출해주면 됨

// 음식을 주문하는 상황
function orderFood(callback) {
  setTimeout(() => {
    const food = "떡볶이";
    callback(food);
  }, 3000);
}

// 음식 식히기
function coolDownFood(food, callback) {
  setTimeout(() => {
    const cooldownedFood = `식은 ${food}`;
    callback(cooldownedFood);
  }, 2000);
}

// 음식 냉동시키기
function freezenFood(food, callback) {
  setTimeout(() => {
    const frozenFood = `냉동된 ${food}`;
    callback(frozenFood);
  }, 3000);
}

orderFood((food) => {
  console.log(`${food}가 준비되었습니다.`);
  coolDownFood(food, (cooldownfood) => {
    console.log(`${cooldownfood}가 준비되었습니다.`);
    freezenFood(cooldownfood, (frozenfood) => {
      console.log(`${frozenfood}를 얼렸습니다.`);
    });
  });
});
// 떡볶이가 준비되었습니다 (3초 후 출력)
// 식은 떡볶이가 준비되었습니다 (2초 후 출력)
// 냉동된 식은 떡볶이를 얼렸습니다 (3초 후 출력)

// 비동기 작업의 결과를 콜백함수로 처리하는 방법에 대해서 알아보았음 (어떤 비동기 작업의 결과를 또다른 비동기작업의 인수로 활용)

// 콜백 지옥(callback hell) : 콜백함수가 중첩되어 가독성이 떨어지는 상황
// 콜백 지옥을 해결하기 위해 비동기 작업을 도와주는 객체인 Promise, async/await 문법이 등장
