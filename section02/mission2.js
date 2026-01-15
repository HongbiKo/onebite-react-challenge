function splitAndCombie(arr) {
  const arr1 = arr.slice(0, 4);
  const arr2 = arr.slice(4);
  const newArr = arr2.concat(arr1);
  return newArr;
}
let arr = [0, 1, 2, 3, 4, 5, 6, 7];
const result = splitAndCombie(arr);
console.log(result);

function printClickEventLogs(logs) {
  const newLogs = logs.filter((item) => item.type === "click");
  newLogs.forEach((item) =>
    console.log(`${item.type} :: ${new Date(item.date).toLocaleString()}`)
  );
}

printClickEventLogs([
  { type: "click", date: "2025-12-15T12:00:00Z" },
  { type: "hover", date: "2025-12-15T12:10:00Z" },
  { type: "scroll", date: "2025-12-15T12:15:00Z" },
  { type: "click", date: "2025-12-15T12:20:00Z" },
]);

function getDiscountedMenus(menus) {
  return menus.map((menu) => ({
    ...menu,
    discountedPrice: menu.price - 500,
  }));
}

const discountedMenus = getDiscountedMenus([
  { itemId: 1, name: "아메리카노", price: 3000 },
  { itemId: 2, name: "라떼", price: 3500 },
  { itemId: 3, name: "초콜릿 케이크", price: 5000 },
  { itemId: 4, name: "크로와상", price: 2800 },
]);

console.log(discountedMenus);

function getSortedBooks(books) {
  return [...books].sort(
    (a, b) => b.published.getTime() - a.published.getTime()
  );
}

const sortedBooks = getSortedBooks([
  { title: "한입 리액트", published: new Date("2023. 04. 06") },
  { title: "웹 프론트엔드 첫 걸음", published: new Date("2024. 04. 30") },
  { title: "이펙티브 타입스크립트", published: new Date("2021. 06. 27") },
  { title: "클린코드", published: new Date("2013. 12. 24") },
]);

console.log(sortedBooks);
