// JSX - UI 표현하기

// 리액트 컴포넌트가 화면에 나타나는 UI 요소들을 표현할 수 있도록 도와주는 JSX 문법에 대해서 알아보자

// JSX 란?
// 자바스크립트 함수가 html 태그들을 리턴하도록 만들면 해당 함수는 곧 리액트 컴포넌트가 된다는 말을 했는데
// 사실 자바스크립트에서는 함수가 html 태그를 리턴하도록 만들 수 없음 => 문법적인 오류로 판단함

// 그러나 리액트에서는 기존의 순수한 자바스크립트 문법이 아닌 확장된 자바스크립트 문법인 JSX 문법을 사용하면 적법하다고 판단!

// JSX => JavaScript Extensions
// 확장된 자바스크립트의 문법을 말함

// 자바스크립트와 html을 혼용해서 사용할 수 있음!

// 단순히 함수가 html 태그들을 리턴하도록 만드는 것 뿐만 아니라, 컴포넌트 내부에 변수를 선언하고 중괄호를 통해 html 태그 안에서 해당 변수를 참조할 수도 있음

// function Footer() {
//  const myName = '이정환';
//  return (
//    <footer>
//      <h1>안녕 내 이름은 {myName}이야</h1>
//      <h1>footer</h1>
//    </footer>
//  );
// }

// 동적으로 특정 변수의 값을 html로 렌더링 할 수 있도록 설정할 수 있음!!

// jsx 문법 내에서 자바스크립트의 값을 html 로 렌더링하고 싶다면 중괄호 {}를 사용하면 되는데, 중괄호 안에는 숫자나 문자열 값으로써 평가될 수 있는 식이라면 무엇이든지 다 넣어줄 수 있음!
// e.g) {number + 10}
// e.g) {number % 2 === 0 ? '짝수' : '홀수'}

//
//
// JSX 주의 사항

// 1. 중괄호 내부에는 자바스크립트 표현식만 넣을 수 있음
// 자바스크립트 표현식이란 위처럼 삼항연사자나 값, 변수의 이름 처럼 한줄의 코드가 특정한 값으로 평가될 수 있는 식임
// 따라서 if문이나 for문 같은 제어문은 중괄호 내부에 넣으면 오류가 발생함 -> 한줄의 값으로써 평가될 수 없음

//
// 2. 숫자, 문자열, 배열 값만 렌더링 됨
// e.g) {10}, {number}, {[1, 2, 3]} 은 잘 렌더링 되지만

// e.g) {true}, {undefined}, {null} 등은 오류를 발생시키진 않지만 화면에 렌더링 되지 않음

// 만약
// const obj = { a : 1 } 이라는 객체를
// {obj} 로 렌더링 하고 싶으면
// 갑자기 브라우저 화면이 백지로 바뀜 -> 오류가 발생함 -> 오류메시지를 확인하면,
// Objects are not valid as a React child 라는 메시지가 뜸

// 객체는 리액트 컴포넌트가 렌더링 할 수 있는 유효한 자식 요소가 아니라고 알려주는 메시지임
// 따라서 {obj.a} 와 같이 문자열이나 숫자값을 렌더링해주도록 바꿔줘야함

// 3. 모든 태그는 닫혀있어야 함
// 닫는 태그를 생략하면 바로 오류가 생김
// html에서는 <img>, <input> 등과 같이 닫는 태그를 생략할 수 있지만
// jsx 문법에서는 반드시 닫는 태그를 작성해줘야함
// e.g) <img /> , <input /> 와 같이 슬래시(/)를 붙여서 닫아줘야함

//
// 4. 최상위 태그는 반드시 하나여야 함
// 리턴문의 소괄호 안에 가장 높은 위치에 있는 태그를 딱 하나만 허용함

// 만약 최상위 태그를 감쌀만하게 없으면 <></> 와 같은 빈 태그를 사용하면 됨 -> 흩뿌려지게됨

//
// JSX에서 스타일 적용하기

// 1. 요소에 직접 스타일 요소 설정하기
// 객체를 전달해주기 위해 중괄호를 한번 더 사용해야함
// e.g) <div style={{backgroundColor: 'red'}}>로그아웃</div>

// 그런데 주의할점은 css처럼 background-color 라고 쓰는게 아니라
// backgroundColor 처럼 카멜케이스(camelCase) 표기법을 사용해야함

// 하지만, 리턴문 안에 스타일링 코드를 직접적으로 작성해주게 되면
// 코드가 지저분해지고 유지보수가 어려워지므로 권장하지 않음

// 2. 아예 별도의 css 파일을 만들어서 적용
// Main.css
// Main.jsx 파일에 불러와서 사용
// 이때 참고로, 컴포넌트에서 css 파일을 불러올 때는 import 뒤에 파일의 경로만 적어줘도 됨 -> 리액트앱에서 자동으로 제공하는 기능임

// import './Main.css';
// <div className="logout">로그아웃</div>

// class 속성 대신 className 속성을 사용해야함 -> class는 자바스크립트에서 예약어이기 때문에 충돌을 피하기 위해서임

//
//
//
//
//
// Props로 데이터 전달하기

// 컴포넌트에 값 전달하기 - Props

// 리액트에서는 페이지를 컴포넌트라는 단위로 나누어서 마치 레고를 조립하듯 개발한다고 했음
// 그렇기 때문에 네이버 메인 페이지의 Header 부분을 따로 구현한다고 했을때,
// 상단의 검색바는 SearchBar 컴포넌트, 메뉴버튼은 Button 컴포넌트를 하나 만들어서 이미지랑 텍스트만 바꿔서 여러번 반복 렌더링해주면 됨

// e.g) function Header() {
//        return(
//          <>
//            <Button></Button>
//            <Button></Button>
//            <Button></Button>
//            ...
//          </>
//      )}

// 따라서 하나의 컴포넌트가 구조는 같지만 세부적으로 다르게 설정해주기 위해서는 각각의 버튼 컴포넌트들의 어떤 버튼을 렌더링할 것인지 결정하는 값을 전달해줘야함 -> 함수를 호출하면서 인수를 전달하는 것과 비슷함

// <Button text={'메일'} img={'mail.png'}></Button>
// <Button text={'카페'} img={'cafe.png'}></Button>
// <Button text={'블로그'} img={'blog.png'}></Button>

// 이렇듯, 리액트에서는 부모 컴포넌트가 자식 컴포넌트들에게 마치 함수의 인수를 전달하듯이 원하는 값을 전달하는 것이 가능함
// 이때, 컴포넌트에 전달된 값들은 props 라고 부름
// properties 의 줄임말임

// props를 이용하면 컴포넌트를 마치 함수를 호출하듯이 전달하는 값에 따라서 각각 다른 UI를 렌더링 할 수 있도록 할 수 있어서 props는 리액트에서 매우 자주 사용되는 개념임

// App.jsx
// <Button text={'메일'}></Button>
// <Button text={'카페'}></Button>
// <Button text={'블로그'}></Button>

// Button.jsx
// const Button = (props) => {
//   console.log(props);
//   return <button>클릭</button>;
// };
// export default Button;

// 이런식으로 App 컴포넌트에서 자식 컴포넌트 Button에 props를 전달해주면 이 값들은 객체로 묶여서
// {text: '메일'}, {text: '카페'}, {text: '블로그'}
// 와 같이 Button 컴포넌트 내부로 전달됨(자식 컴포넌트의 매개변수로 전달 됨)

// 그렇기 때문에 props 라는 매개변수에는 결국 객체가 제공이 될 것이고, 해당 객체 내에는 전달한 props의 값들이 프로퍼티(properties)로 하나씩 저장되어 있음

//
// 이제 전달받은 props의 값들을 활용하려면
// props라는 매개변수에 객체 형태로 값이 저장되어 있으므로
// 점표기법을 사용해서 접근할 수 있음
// e.g) props.text

// 따라서 Button 컴포넌트 내부에서
// return <button>{props.text}</button>;
// 와 같이 작성해주면 각각의 버튼 컴포넌트에 전달된 text 값들이 버튼의 텍스트로 렌더링 될 것임

// 스타일도 적용할 수 있음
// App.jsx
// <Button text={'메일'} color={'red'}></Button>

// Button.jsx
// return <button style={{color: props.color}}>{props.text}</button>;

// 이처럼 props를 이용하면 하나의 컴포넌트를 재사용하면서도 각각의 컴포넌트에 전달하는 값에 따라서 다른 UI를 렌더링 할 수 있도록 설정할 수 있음

// 그런데, 만약 App 컴포넌트에서 다른 2개의 Button 컴포넌트를 렌더링 할때 color props를 전달하지 않는다면 어떻게 될까?

// e.g)
// Button.jsx
// return <button style={{color: props.color}}>{props.text} - {props.color.toUpperCase()}</button>;

// undefined.toUpperCase() 라고 작성된 부분에서 오류가 발생함
// 따라서 props로 전달되는 값이 반드시 존재한다고 보장할 수 없기 때문에
// color.props의 값이 없을 때, 자동으로 설정될 기본값을 설정해 오류를 설정할 수 있음

// 25년 이전에 수강하시는 분 -> 리액트 18버전을 사용하기 때문에
// Button.defaultProps = {
//   color: 'black',
// };
// 와 같이 작성해주면 props.color 값이 전달되지 않았을때 자동으로 black 이라는 기본값이 설정됨

// 25년 이후에 수강하시는 분 -> 리액트 19버전 이상으로 업데이트 될 때는 이 기능이 제거 되었음
// 따라서 기본값을 설정하기 위해서는 props를 구조분해할당 문법을 통해 받아와야함

// 구체적으로 props를 {text, color} 이라고 값을 받아오도록 설정해주고, 구조분해해당 문법의 기본값 설정 기능을 이용해서 color = 'black' 으로 기본값을 설정해주면 됨

// const Button = ({text, color='black'}) => {
//   return <button style={{ color: color }}>{text} - {color.toUpperCase()}</button>;
// };

// 부모컴포넌트에서 만약 굉장히 다양한 값들을 props로 전달해야 한다면
// 값들을 하나의 객체로 묶어서 spread 연산자 문법을 사용해서 전달해줄 수도 있음

// e.g)
// function App () {
//  const buttonProps = {
//    text: '메일',
//    color: 'red',
//    a: 1,
//    b: 2,
//    c: 3
//   };
//  return <Button {...buttonProps} />;
// }

// 그리고 하나더,
// props에는 문자열이나 숫자 같은 일반적인 자바스크립트 값 뿐만 아니라 html요소나 리액트 컴포넌트까지 전달할 수 있음

// e.g)
// App.jsx
// <Button text={'블로그'}><div>자식요소<div></Button>

// Button.jsx
// const Button = ({ children, text, color = "black" }) => {
//   return (
//     <button style={{ color: color }}>
//       {text} - {color.toUpperCase()}
//       {children}
//     </button>
//   );
// };
// export default Button;

// 자식요소로 전달되는 값들은 props.children 이라는 특별한 props에 자동으로 저장이 됨

// 부모컴포넌트에서 자식컴포넌트에게 특정한 값을 전달하는 기능 -> props (리액트를 대표하는 기능 중 하나임)
