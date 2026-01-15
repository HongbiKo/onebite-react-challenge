// 배포 준비를 위해 해야할 작업

// 페이지 타이틀 설정하기 - 웹 브라우저 탭에 표시되는 페이지의 제목
// favicon 설정하기 - 브라우저 탭에 표시되는 작은 아이콘
// 오픈 그래프 태그 설정하기 - 웹사이트의 링크를 송유할 때 썸네일, 제목 등의 정보를 노출하는 것
// 프로젝트 빌드(build) - 빌드시 문제 없는지 확인 -> 만약 이 과정에서 문제가 발생하면 배포 자체가 안됨

//
//
//
//
//
// 1. 페이지 타이틀 설정하기
// index.html 파일에서 <title>원하는 제목</title> 으로 설정하면 됨

// 그런데 만약 페이지별로 타이틀을 다르게 하고 싶다면?
// 리액트 컴포넌트 내부에서 index.html의 title 태그 값을
// 페이지가 이동할 때마다 바꾸도록 설정하면 됨

// useEffect(() => {
//   const $title = document.getElementsByTagName("title")[0];
//   $title.innerText = "새 일기 쓰기";
// }, []);

// 참고로,
// 변수명에 $ 사인을 사용한 이유는
// 관례상, 이 변수 안에 "DOM 요소"가 저장 될 것이라는 뜻에서 쓰임

// 그런데 위의 코드를 모두 복사해서 쓰는것은 비효율적이니
// 모듈화 해서 사용해주자

// src/hooks/usePageTitle.jsx
// import { useEffect } from "react";

// const usePageTitle = (title) => {
//   useEffect(() => {
//     const $title = document.getElementsByTagName("title")[0];
//     $title.innerText = title;
//   }, [title]);
// };

// export default usePageTitle;

// src/pages/New.jsx;
// import usePageTitle from "../hooks/usePageTitle";
// usePageTitle("새 일기 쓰기");

//
//
//
//
//
//
// 2. favaicon 설정하기
// index.html 파일의 head 태그의 link 태그 수정
// <link rel="icon" type="image/svg+xml" href="/favicon.ico" />
// herf에 경로를 적어 원하는 이미지 넣기

//
//
//
//
//
// 3. 오픈 그래프 설정하기
// head 태그 안에 아래 내용 넣기
// <meta property="og:title" content="감정 일기장" />
// <meta property="og:description" content="나만의 작은 감정 일기장" />
// <meta property="og:image" content="/thumbnail.png" />

//
//
//
//
//
// 4. 빌드하기
// npm run build
// 빌드에 실패한다면 오류메시지 정확히 읽고 수정할 것
