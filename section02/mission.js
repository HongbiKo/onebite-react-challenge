function printAvgScore(students) {
  for (let name in students) {
    const { scores } = students[name];
    let sum = 0;
    for (let score of scores) {
      sum += score;
    }
    const average = sum / scores.length;
    console.log(`${name} : ${average}`);
  }
}

printAvgScore({
  이정환: { hobby: "테니스", scores: [10, 20, 30, 40, 50] },
  김효빈: { hobby: "테니스", scores: [90, 80, 30, 70, 50] },
  홍길동: { hobby: "의적", scores: [100, 100, 20, 20, 50] },
});

function printMoiveReview({ title, releaseYear, reviewers }) {
  title
    ? console.log(`제목 : ${title}`)
    : console.log(`영화의 제목을 찾을 수 없습니다.`);
  releaseYear
    ? console.log(`개봉 : ${releaseYear}`)
    : console.log(`개봉년도를 찾을 수 없습니다.`);
  const [first = "리뷰어 미정"] = reviewers;
  first ? console.log(`첫 번째 리뷰어 : ${first}`) : console.log("리뷰어 미정");
}

printMoiveReview({
  title: "하얼빈",
  releaseYear: 2024,
  reviewers: ["박정민", "김효빈", "이정환"],
});

printMoiveReview({
  title: "위키드",
  releaseYear: 2024,
  reviewers: [],
});
