// 감정일기 프로젝트을 하면서 메모한 것들

// 폰트, 이미지, 레이아웃 설정하기

// 이미지를 다루는 법

// 폰트는 public 폴더에 저장하고
// 이미지 파일들은 assets 폴더에 저장해서 불러오는 이유는
// e.g)
// import emotion1 from './assets/emotion1.png';
// <img src={emotion1} />

// vite가 내부적으로 진행하는 이미지 최적화 설정 때문임

// 이미지를 최적화 할게 아니라면 이미지들을 public 폴더 아래에 둬도 상관 없음

// 대신 public 안에 있는 이미지들은 import 를 통해 불러오지 않고
// url을 통해서 불러올 수 있음
// e.g)
// <img src={'/emotion1.png'} />

// 그런데, public 안에 이미지를 경로를 통해서 불러오게 설정하면
// 이미지 최적화가 동작하지 않게 됨

// 최적화라는게 어떻게 이뤄지고, 어떤 것들이 되는지 알기 위해서는
// 리액트 앱을 빌드 한 다음,
// 빌드된 결과물을 배포모드(프로덕션 모드)로 실행 시켜보면 확실하게 알 수 있음

// 터미널 -> npm run build
// 빌드 완료 되면 dist 라는 폴더가 생김 -> 리액트 앱의 빌드 결과

// dist -> assets -> index-~~.js 파일을 보면
// 하나의 파일에 우리가 작성한 모든 리액트 코드들이 압축된
// 상태로 번들링 되어 있는 것을 볼 수 있음

// 빌드된 결과물을 실제로 실행해보려면
// 터미널 -> npm run preview
// 그러면 이제 주소가 localhost:4173 인 것을 확인할 수 있음

// 이제 페이지로 들어가서 개발자도구를 켜고
// elements 탭을 살펴보면,
// public 폴더에 저장해놓고 불러온 이미지들과
// src/assets 폴더에 저장해놓고 불러온 이미지들을 살펴보면,

// public 폴더에서 불러온 이미지들의 주소는 일반적인 주소(/emotion1.png)로 되어 있는 반면
// src/assets 폴더에서 불러온 이미지들의 주소는 암호문 같은 주소로 설정되어 있는 것을 확인할 수 있음

// 이런 암호문 같은 URI를 'DATA URI'라고 부름
// 이미지와 같은 외부 데이터들을 문자열 형태로 브라우저의 메모리에 캐싱하기 위해서 사용되는 포맷임
// DATA URI라는 포맷으로 이미지주소를 설정하게 되면, 이렇게 불러온 이미지들은
// 자동으로 브라우저 메모리에 캐싱, 즉 저장되어서 새로고침 하더라도
// 다시는 불러오지 않도록 최적화가 됨

// 반면에, public 폴더에서 불러온 일반적인 주소는
// 새로고침 할 때마다 매번 새롭게 불러오기 때문에
// DATA URI를 사용하는 방식보다는 최적화적인 측면에서 불리할 수 밖에 없음

// 이걸 직접 확인해보려면,
// 개발자도구 -> 네트워크탭을 들어가보자
// 참고로 네트워크탭이란 리액트 앱이 주고받는 모든 네트워크 요청들을 모니터링 하는 기능을 제공함

// 이미지만 우리는 살펴볼 예정이니깐
// 필터에서 Img 만 선택하고, 이미지와 관련된 요청들만 보이도록 설정하고
// Preserve log(네트워크 요청 유지)를 체크박스 옵션을 체크해주면
// 이제부터는 새로고침 할 때마다
// 브라우저에서 지금 어떤 이미지를 어떻게 요청하고 있는지
// 로그가 잘 쌓이는 것을 볼 수 있음

// 이 때, 이미지 로그들을 잘 살펴보면
// DATA URI 형태의 이미지나 일반적인 주소 형태의 이미지나 마찬가지로
// 새로고침할 때마다 계속해서 요청이 새롭게 발생하는건 동일하지만
// 각 요청들의 Size 컬럼을 살펴보면,

// 일반주소로 불러온 이미지들은 (emotion3.png)
// 불러올때마다 아예 새롭게 불러온다고 했기 때문에
// 145B -> 이렇게 용량이 써져 있지만
// DATA URI로 불러온 이미지들은 (data:image/png:b...)
// memory cashed -> 메모리에 저장되었기 때문에 다시는 불러오지 않고 있다는 것을 볼 수 있음

// Time 컬럼도 마찬가지로 살펴보면,
// 일반적인 주소의 요청은
// 6ms가 걸렸지만
// DATA URI 주소의 요청은
// 캐시된 데이터를 꺼내쓰는 것이기 때문에
// 0ms로 아예 시간이 걸리지 않았다는 것을 확인할 수 있음

// 정리하자면,
// 한번 불러온 이미지들을 다시 불러오지 않도록 브라우저에서
// 캐시를 이용해서 이미지를 최적화 하기 위해서는
// public폴더가 아닌, src/assets 폴더에 보관한 다음
// 코드상에서 import문을 통해서 불러와야함

// 그런데, 이 떄 주의할 점은
// 불러와야하는 이미지가 만개, 10만개 어마무시하게 많을 떄에는
// 틀린말이 될 수도 있음

// 많은 이미지들을 다 브라우저 메모리에 캐싱해두면
// 브라우저 메모리에도 과부하가 될 것임

// 그래서 이것 또한 문제가 될 수 있기 때문에
// 이미지가 굉장히 많이 필요한 상황에서는
// 그때는 public 폴더에 보관하는게 또 좋을 수도 있음

// 그래서 결론적으로는
// 소수의 이미지(약 5개 정도의 이미지)를 사용하는 경우에는
// src/assets 폴더에 보관해서 캐싱되도록 설정해주고
// 그렇지 않고 굉장히 다수의 이미지를 쓰는 경우에는
// 그냥 public 폴더에 보관하는게 좋을 수도 있음

//
//
// import문을 통해서 이미지를 자바스크립트 파일별로 직접 import 해서 사용하게 되면
// 이미지를 사용하는 모든 파일에서 매번 import문을 작성해야함 -> 귀찮음

// 따라서, 이미지를 불러오는 코드들을 모듈로 만들어서 사용

// src/util/get-emotion-image.js
// import emotion1 from "./../assets/emotion1.png";
// import emotion2 from "./../assets/emotion2.png";
// import emotion3 from "./../assets/emotion3.png";
// import emotion4 from "./../assets/emotion4.png";
// import emotion5 from "./../assets/emotion5.png";
// export function getEmotionImage(emotionId) {
//   switch (emotionId) {
//     case 1:
//       return emotion1;
//     case 2:
//       return emotion2;
//     case 3:
//       return emotion3;
//     case 4:
//       return emotion4;
//     case 5:
//       return emotion5;
//     default:
//       return null;
//   }
// }

// App.jsx
// import { getEmotionImage } from "./util/get-emotion-image";
//
// <img src={getEmotionImage(1)} />
//
//
//
//
// 공통 컴포넌트를 먼저 구현하는 이유
//
// 리액트 프로젝트를 개발하는 순서는 사람마다 다름
// 멘토님은
// 페이지 라우팅, 글로벌 레이아웃 설정 등의 밑작업을 먼저 완료하고
// 공통 컴포넌트 구현하고
// 그 이후에 개별 페이지 및 복잡한 기능 구현 하는 방식을 선호한다고함

// 공통 컴포넌트를 먼저 구현해놓고 시작하게 되면
// 각각의 페이지를 구현하는 시점에서 공통 컴포넌트가 필요할 때
// 그냥 가져다가 쓰기만 하면 되기 때문에

// 만약 여러개의 파일들이 존재하는 복잡한 프로젝트를 할 때에도
// 파일을 여기저기 왔다갔다 하면서
// 정신없이 코드를 작성하는 일을 최대한 방지할 수 있음

// e.g) 버튼 컴포넌트
// import "./Button.css";

// const Button = ({ text, type, onClick }) => {
//   return (
//     <button onClick={onClick} className="Button">
//       {text}
//     </button>
//   );
// };

// export default Button;

// App.jsx
// import Button from "./components/Button";
{
  /* <Button
  text={"123"}
  type={"DEFAULT"}
  onClick={() => {
    console.log("123번 버튼 클릭!");
  }}
/>; */
}

// 어떤 컴포넌트에 props 값에 따라서 각각 다른 스타일을 적용시켜주려면
// props의 값에 따라서 우리가 렌더링 하려는 요소의 className을
// 동적으로 변경되도록 설정해주면 됨

// className을 중괄호로 감싸준 다음
// 백틱으로 템플릿 리터럴로 바꾸고
// 원래의 클래스네임은 그대로 둔 상태에서
// 띄어쓰기를 하고 아래처럼 적어준다
//<button onClick={onClick} className={`Button Button_${type}`}>{text}</button>

// 이제 버튼태그의 클래스 네임은 우리가 전달한
// 타입 props에 따라 각각 달라질 것임

// App.jsx
// <Button text={"삭제"} type={"NEGATIVE"} onClick={()=>{console.log('버튼 클릭')}}/>

// Headr 컴포넌트를 살펴보면,

// const Header = ({ title, leftChild, rightChild }) => {
//   return (
//     <header className="Header">
//       <div className="header_left">{leftChild}</div>
//       <div className="header_center">{title}</div>
//       <div className="header_right">{rightChild}</div>
//     </header>
//   );
// };
// export default Header;

//
// App.jsx

// <Header title={"Header"} leftChild={<Button text={"Left"} />} rightChild={<Button text={"Right"} />} />

//
//
//
//
//
//
//
//
// 일기 관리 기능 구현하기 1

// 감정 일기장 프로젝트
// 감정 일기장 프로젝트는 페이지는 여러개 이지만
// 사실 "일기" 라는 형태의 데이터를 관리하는 프로그램임

// home: 일기 리스트 렌더링
// diary: 일기 상세 조희
// new: 새로운 일기 작성
// edit: 기존 일기 수정

// 위의 기능들을 다루는 프로그램임

// 투두리스트 프로그램 프로젝트와 크게 다를바는 없음
// 사실상 전체적인 틀은 거의 동일함

// "투두"라는 형태의 데이터를 관리하는 프로그램

// 그렇기 때문에 App 컴포넌트 안에 todo 데이터를 관리할 state를 만들고
// 이 데이터를 context를 통해서 모든 컴포넌트들에게 효율적으로 공급해줬던과 동일하게

// 감정일기장에서도 일기 data를 state로 만들어서
// 그 아래에 모든 페이지 역할을 하는
// 컴포넌트들에게 context를 통해서 공급하도록 설정해둬야함

//
//
//
//
//
//
//
// Home 페이지 구현하기

// sort() / toSorted() 메서드를 이용할때
// a - b: 오름차순 / 오래된 날짜 순
// b - a: 내림차순 / 최신 날짜 순

// 날짜를 이용한 함수 만들기 익숙해지도록 할 것 -> Home 페이지

// 타입별로 어떤 것을 정렬하거나 조건을 변경하고 싶을 때 state 상태로 만들어서 그걸 이용해서 변경할것!

// 클릭시 페이지 이동 useNavigate() 사용 잘 할 것

//
//
//
//
// New 페이지 구현하기
// setInput으로 date값 설정해줬으면
// input의 value는 문자열이 들어가야 하기 때문에
// targetDate.toISOString().slice(0, 10)
// 요런 메서드를 써서 문자열로 바꿔서 value 값에 넣어준다

// 하지만 onCreate() 으로 전달할 때는 다시 Date객체로 전달해주면서
// 타임스탬프 값을 넣어줘야하기 때문에
// date: input.date.getTime()을 넣어줬음!

// input들로 제출해야하는 폼의 양식인 경우,
// value, name, onChange 모두 써줘야하는 것 잊지 말기!!
// useState로 input을 state로 만드는 것 또한 명심할 것.

//
//
//
//
//
// Edit 페이지 구현하기
//
// useNavigate() 훅을 이용해서
// navigate 함수를 실행시킬 때
// 콜백함수에서 실행시키게 되면
// 경고 메시지가 출력됨
// -> You should call navigate() in a React.useEffect(),
// not when your component is first rendered.

// 코드상에 navigate 함수가 어떻게 호출되고 있을까?
// 그냥 edit 컴포넌트가 호출되었을 때
// 콜백함수 안에서 호출하도록 설정되었음

// 그럼 navigate 함수는 최초로 실행이 되는 타이밍이
// 그냥 edit 컴포넌트가 호출되었을 때 즉시 실행됨

// 그런데 그 타이밍에는 아직은 컴포넌트가 어떠한 값도 리턴하지 않은 상태임 (리턴 전 상태)
// 컴포넌트가 마운트되기 전이라서 navigate 함수가 동작할 수 없다는 경고메시지임

// 그래서, 컴포넌트라 렌더링되자마자 호출하고 싶은거라면
// 그때는 useEffect를 대신 이용해서
// 컴포넌트가 마운트까지 된 다음에 사용하라고 알려주는 것임

// 그렇게 해야 하는 이유는
// 사실 리액트 라우터의 navigate 함수는
// 컴포넌트들이 다 마운트된 이후에만 동작할 수 있기 때문!

// 왜 그러냐면,
// 결국에는 main.jsx에 설정해 높은
// BrowserRouter라는 컴포넌트가 공급하는 기능이기 때문임
// 따라서, BrowserRouter 컴포넌트가 렌더링 되지도 않은 상태에서
// navigate 함수를 호출해서 쓰는 것은 말도 안됨

// 따라서, 모든 컴포넌트가 렌더링 되고,
// BrowerRouter 컴포넌트도 렌더링 된 다음에 기능을 사용할 수 있기 때문에
// Edit 컴포넌트에서 navigate 함수를 직접 컴포넌트가 처음 실행될때부터 호출시키지 말고
// useEffect를 이용해서 먼저 마운트가 된 이후에 호출하도록 만들어라는 것임

// 그럼 onClickDelete에서 실행시킨 navigate 함수는 왜 실행되는가?
// 얘는 이벤트 핸들러이기 때문!

// 그래서 실제로 Edit 컴포넌트가 렌더링 되고
// 삭제 버튼을 클릭했을 때 동작하게 되는 함수이기 때문!

//
//
//
// 그리고 2024년 11월 22일 이후 react router 버전 업데이트로
// 기존 navigate 함수의 동작 방식이 변화되었음

// 기존의 navigate 함수는 동기적으로 동작했음
// 그래서 일기 삭제 이벤트를 실행했을 때,
// navigate 함수가 호출되는 즉시 페이지를 이동시켰기 때문에
// 이 함수 호출 이후에는 기존 페이지의 어떤 useEffect나 리액트 훅들이 동작하지 않았었음

// 따라서, useEffect에 작성해놓았던 콜백함수도
// navgiate 함수 호출 이후에는 다시 동작하지 않았음!

// 그런데 v7 이후부터는 navigate 함수가 비동기적으로 작동하게 되면서
// navigate 함수 호출 이후에도 기존 페이지의 useEffect 등의 코드들이
// 실행을 하는 쪽으로 변경되었음

// 따라서, 구체적으로
// nav('/', {replace: true})가 호출된 이후에도
// onDelete 함수의 처리가 종료가 되면
// 그 때, data state(즉, app 컴포넌트에서 보관중인 일기 데이터 state 상태가 변경되면)
// useEffect() 함수가 한번은 다시 실행됨

// 그리고나서 페이지의 이동이 이루어짐

// 따라서, useEffect가 한번 더 실행된
// currenDiaryItem은 없는 값이므로 존재하지 않는 일기라는 알람이 나옴

// 따라서 -> useEffect의 의존성 배열에서 data를 삭제해준다

// 그렇게 되면 이제,
// useEffect의 콜백함수는 url 파라미터 id 값이 변화하지 않으면
// 다시는 호출되지 않을 것이기 때문에
// navigate 함수 호출 직전에 onDelete 함수를 호출해서 state의 값을 변화시킨다고 해도
// 다시 useEffect의 콜백함수가 실행되지 않을 것임

//
//
//
//
//
// Diary 페이지 구현하기
//
//
