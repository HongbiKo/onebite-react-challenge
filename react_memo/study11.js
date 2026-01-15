// 웹 스토리지(web storage)
// 데이터를 브라우저에 보관하는 방법, 일종의 데이터 베이스

// 배포 준비하기
// 프로젝트를 배포하기 전, 타이틀, favicon, og 설정 진행

// 배포하기
// 리액트 앱을 배포하는 방법

// 최적화는 언제 필요할까?
// 비용이 많이 드는 계산
// e.g) API를 호출해서 ~ 데이터를 가공하고 ~ 하는 등등의 작업들

// 매우, 여러번, 반복적으로 실행되는 연산
// e.g) API를 호출해서 ~ 데이터를 가공하고 ~하는 등등의 작업들

// 최적화는 너무 과하면 독이 됨!

//
//
// 웹 스토리지

// 새로운 일기 작성 -> 페이지 새로고침 -> 일기 데이터 초기화

// 우리가 추가한 일기 데이터는 실제로 React State에 보관됨
// 사실 state 또한 내부적으로 javascript 변수에 저장된 값이나 다름이 없음

// 따라서, 페이지가 새로고침 되어서 리액트 앱이 다시 동작하게 되면
// state가 다시 생성 되어서 초기화됨

// 페이지를 새로고침하거나 심지어 컴퓨터를 껐다가 다시 켜도
// 일기 데이터들이 그대로 유지되도록 하고 싶다면

// 현재 state에 저장된 데이터를 별두의 외부 데이터베이스에
// 추가로 보관하도록 설정하고
// 페이지가 새로고침 되어서 React App이 초기화 되었을때
// 아까 저장해 두었던 데이터베이스로부터
// 이전에 저장해두었던 state 값을 불러와서
// react app의 state 값에 넣어줘야함

// 그럼 데이터베이스는 어떤걸 이용해야할까?
// mysql이나 mongodb를 사용할 줄 안다면 그걸 사용해도 되지만
// 보통은 간단하고 쉬운 방법은
// 웹 브라우저에 내장되어 있는 데이터베이스 -> web storage 를 이용

// Web Storage란?
// 웹 브라우저에 기본적으로 내장되어 있는 데이터베이스
// 별도의 프로그램 설치 필요 X, 라이브러리 설치 필요 X
// 그냥 자바스크립트 내장함수로만 접근 가능
// e.g)
// 값을 저장 : localStorage.setItem(key, value)
// 값을 꺼냄 : localStorage.getItem(key)

// webstorage 는

// SessionStorage
// - 저장 : sessionStorage.setItem(key, value)
// - 꺼냄 : sessionStoragge.getItem(key)

// LocalStorage
// - 저장 : localStorage.setItem(key, value)
// - 꺼냄 : localStorage.getItem(key)

// 로 나뉨
// 문법도 기능도 비슷하지만 차이점은

// Session Storage
// - 브라우저 탭 별로 데이터를 보관
// - 탭이 종료되기 전에는 데이터 유지(새로고침 되어도 유지)
// - 탭이 종료되거나 꺼지면 데이터 삭제

// LocalStorage
// - 사이트 주소별로 데이터 보관
// - 사용자가 직접 삭제하기 전까지 데이터 보관

// setItem -> 저장할 때 주의할 점
// 첫번째 인수로는 저장할 데이터의 키값을 넣어줘야함
// 그런데 키값은 무조건 원시타입의 값으로만 넣어줘야함
// 숫자나 문자열 타입 같은 것만 넣을 수 있음
// e.g)
// localStorage.getItem('test');

// 그리고 두번째 인수로는 첫번쨰 인수로 전달한 키값에 해당하는
// value 값을 넣어주면 됨
// e.g)
// localStorage.getItem('test','hello');

// 이렇게 해주면, localStorage에 'test'라는 key로 'hello'라는 value를 저장하게 됨
//
// localStorage에 보관된 데이터는 우리가 삭제하기 전까지 영구적으로 보존됨
//
//
// e.g)
// localStorage.setItem("person", { name: "이정환" });

// 이렇게 하면 key -> person / value -> [obejct Object]
// 로 보관하는 것을 볼 수 있음

// 이 떄, 객체가 잘 저장된 것이 아니라
// [obejct Object] 로 뭔가가 이상하게 저장된것을 볼 수 있음
//
// 이유는
// localStorage 같은 웹 스토리지는 모든 데이터를
// 기본적으로는 다 문자열 형태로 보관하기 때문에 그럼

// 그래서 우리가 코드상에서 객체 타입의 값을
// 그대로 local storage 안에 보관하도록 설정해주면
// 값이 잘 저장되지 않음

// 이럴때에는 어떻게 할까?
// 객체를 문자열로 변환해서 넣어주면 됨

// 객체를 있는 그대로 문자열로 바꿔주는
// JSON.stringify() 메서드를 이용!

// e.g)
// localStorage.setItem("person", JSON.stringify({ name: "이정환" }));

// 다시 local storage를 개발자도구를 열여서 확인해보면
// {"name" : "이정환"} 이라고 잘 저장되어있는 것을 볼 수 있음

// 로컬스토리지에 잘 저장되어 있는 데이터들을
// 코드상에서 잘 불러오게 하려면?

// console.log(localStorage.getItem("test")); // hello
// console.log(localStorage.getItem("person")); // {"name" : "이정환"}

// 그런데 이때, 한가지 주의할 점이 있음
// {"name" : "이정환"} -> 이렇게 출력된 값의 포맷을 자세히 보면
// 객체가 아니라 객체 모양의 문자열임!

// 왜냐하면, 원래 객체는 화살표를 열어서 prototype도 확인해볼 수 있잖아

// 로컬스토리지에 저장할 떄, 객체를 문자열로 변환해서 저장했기 때문임
// 따라서, 불러왔을 때에도 문자열로 불러와서 문자열로써 출력이 된 것임

// 그러므로, 문자열 값을 객체로 다시 변환시켜줘야함

// 이번에는 JSON.parse() 메서드를 사용하면 됨
// 이 함수는 말 뜻 그대로 인수로 전달한 객체 형태의 문자열을 파싱해서
// 객체로 다시 변환 시키는 기능을 가지고 있음

// console.log(JSON.parse(localStorage.getItem("person"))); // {"name" : "이정환"} 객체 출력

// 그런데, JSON.parse() 라는 메서드를 쓸 때 주의해야할 점이 한가지 있음
// JSON.parse() 메서드는 인수로 전달한 값이 undefined이거나 null 이면 오류가 발생함

// 그렇기 떄문에, 반드시 로컬 스토리지로부터 꺼내온 값이
// undefined이 아닐 경우에만
// JSON.parse()함수의 인수로 전달하도록 각별한 주의를 해줘야함!

//
// 로컬스토리지에서 데이터를 삭제하는 방법은
// localStorage.removeItem()
// 삭제할 키 값을 넣으면 됨

// e.g)
// localStorage.removeItem("test");

// 또 다른 방법으로는
// 개발자도구의 어플리케이션 탭에서 직접 데이터를 클릭한 다음에 백스페이스를 눌러도 지워짐

//
//
//
//
//
//
// 로컬스토리지에 data를 저장한 후
//
//
//
// useEffect를 통해서 App 컴포넌트가 마운트 된 이후에
// 로컬스토리지에서 데이터를 불러오고
// 불러온 데이터를 dispatch를 호출해서
// data state에 세팅하고 있음
//
// 그런데 만약에
// useEffect가 호출되기 전에,
// dispatch 함수가 data state의 일기 데이터를 저장해두기 전에
// 다른 페이지의 컴포넌트들이 미리 렌더링 된다면

// 감정 일기장의 모든 페이지들은
// data state의 일기 데이터들을 가져가서 활용하고 있기 때문에
// 그렇게 되면 문제가 분명 발생함

// e.g) 새로고침하면 존재하지 않는 일기입니다 라는 알람을 맞딱뜨림

// 이렇게 되는 이유는 app 컴포넌트의 useEffect 함수가 완료되기 전에
// 그래서 그럼으로써 dispatch가 완료되지 않아서
// data state 초기값이 설정되지 않았을 때,
// useDiary 커스텀 훅이 먼저 실행되었기 때문
// useContext(DiaryStateConetxt)의 초기값이 빈 배열이 됨

// 이런 문제를 해결하려면 로딩 기능을 만들어주면 됨

// App 컴포넌트가 로딩중인지 아닌지를 구별하는 기능을 만들어주면 됨

// 현재 데이터를 로딩하는 중이라면
// 그 때에는 페이지 컴포넌트들을 렌더링 하는 것을 잠깐 멈추고
// 로딩중입니다라는 텍스트를 렌더링 해두었다가
// 로딩이 끝나서 data state 값이 들어오게 되면
// 그 때 페이지 컴포넌트들을 렌더링 시키도록 만들면 됨

// 먼저, app 컴포넌트의 로딩 상태를 보관하는 state를 만들고
// const [isLoading, setIsLoading] = useState(true); -> 로딩 상태로 시작하니깐

// 언제 그럼 로딩이 완료가 될까?
// useEffect의 dispatch 함수가 실행되어서 data state 초기값을 설정 하는 순간
// 로딩이 끝나면 됨

// dispatch({
//   type: "INIT",
//   data: parsedData,
// });
// setIsLoading(false);

// return을 만나서 데이터의 로딩이 끝까지 되지 않았을 경우에도
// setIsLoading(false) 을 똑같이 호출해서
// 이때에도 로딩상태를 false로 바꾼다

// if (!storedData) {
//   setIsLoading(false);
//   return;
// }

// if (!Array.isArray(parsedData)) {
//   setIsLoading(false);
//   return;
// }

// 그런 다음에,
// 맨 마지막에 return문으로 내려가서 (컴포넌트 구성)
// 로딩이 끝나지 않았을 경우에는
// 페이지들을 렌더링하면 안되기 때문에
// 리턴문 위에 아래처럼 작성해준다

// if (isLoading) {
//   return <div>데이터 로딩 중입니다...</div>;
// }
// return ( <> ...
