// useReducer

// 컴포넌트 내부에 새로운 state를 생성하는 react hook
// 모든 useState는 useReducer로 대체 가능

// 상태 관리 코드를 컴포넌트 외부로 분리할 수 있음 -> 핵심적인 차이

// useState를 사용하면
// 컴포넌트 내부에 상태 관리 코드를 작성해야함
// e.g)
// function App() {
//   const [todos, setTodos] = useState(mockData);
//   const idRef = useRef(3);
//   const onCreate = () => { // << 이런식으로 컴포넌트 내부에서 썼어야했음
//     const newTodo = {
//       id: idRef.current++,
//       isDone: false,
//       content: content,
//       date: new Date().getTime()
//    };
//    setTodos([newTodo, ...todos]);
//   }
// }

// 하지만, useReducer를 사용하면
// 컴포넌트 외부에 상태 관리 코드를 분리할 수 있음
// e.g)
// function reducer() {
//   // ...
// }
// function App() {
//   const [todos, dispatch] = useReducer(reducer);
// }

// 컴포넌트 내부에서는 state만 생성해놓고
// 실제로 state를 관리하는 코드들은 reducer라는 함수를 통해서
// 컴포넌트 외부에서 관리하도록 코드를 분리해 줄 수 있음

// state를 관리하는 상태 관리 코드들이 컴포넌트 내에서 너무 길어지거나 복잡하면
// 리액트 컴포넌트의 메인 역할인 UI 렌더링의 목적이 주객전도 됨 -> UI 렌더링 보다 상태 관리의 코드가 훨씬 많아짐 -> 컴포넌트가 렌더링하는 것이 무엇인지 알 수 없음 -> 가독성 떨어짐 -> 유지보수 어려움

// 그렇기 때문에, 상태관리코드가 복잡하다면 컴포넌트 외부에 별도의 함수로 관리해줌 -> useReducer 사용

// 사용해보기

// 컴포넌트 안
// const [state, dispatch] = useReducer();
// state -> 새로운 state를 생성해서 배열의 첫번째 요소로 반환함
// dispatch -> 상태 변화를 요청하기만 하는 함수를 두번째 요소로 반환

// dispatch : 발송하다, 급송하다
// -> 상태 변화가 있어야 한다는 사실을 알리는, 발송하는 함수

// 컴포넌트 내부에서 dispatch 함수를 호출하면, 상태변화가 요청이 되고,
// 그럼 useReducer가 상태변화를 실제로 처리할 함수를 호출하게 되는데
// 그 함수를 컴포넌트 외부에 만들어준다 -> reducer() 함수
// 그리고 useReducer의 첫번째 인수에 넣어준다 -> useReducer(reducer)

// reducer : 변환기
// -> 상태를 실제로 변화시키는 변환기 역할

// 두번째 인수로는 state의 초기값을 넣어줄 수 있음 -> userReducer(reducer, 0)

// 예를 들어, 버튼을 클릭했을때 상태 변화가 일어나게 해주려면
// 컴포넌트 내부에서 상태변화 코드(버튼클릭같은)에 dispatch를 넣어준다 -> 상태 변화 요청
// 그리고 인수를 넣는데,
// 인수는 상태가 어떻게 변화되길 원하는지에 대한 정보를 넣어준다

// 보통은 dispatch 함수에는 '액션 객체' 형태로, type, data 프로퍼티를 넣어주는데
// type은 상태를 어떻게 변화시키길 원하는지를 적음
// action은 얼마나 상태를 변화시킬지를 적음

// const onClickPlus = () => {
//   dispatch({
//     type: "INCREASE",
//     data: 1
//   })
// }
// <button onClick={onClickPlus}>+</button>

// 액션 객체를 인수로 전달하고 dispatch 함수를 호출하면
// 그러면 useReducer()가 이 요청을 처리해주기 위해서
// 실제로 상태를 변화시키는 reducer() 함수를 호출함

// 그리고 그러면서 reducer 함수의 매개변수에 현재의 state값, action 객체를 제공해준다 -> function reducer(state, action) {}
// state, action를 받아와서 상태를 변경시켜주면 됨

// 그런데 상태변화함수가 없는데 어떻게 state를 변경시킬 수 있을까?
// 그냥 reducer 함수에서 새로운 state값을 반환하기만 하면 됨
// 그러면 그냥 반환된 값을 그냥 userReducer가 불러와서 실제로 state 값을 변경시킴

// useReducer을 이용하면 실제로 상태를 변화시키는 코드들을
// reducerf라는 함수를 통해서 외부로 분리할 수 있기 때문에
// 컴포넌트 내부를 비교적 간결하게 유지할 수 있다는 장점이 있음!

// state가 배열 안에 객체가 들어가거나 복잡한 구조는 useReducer을 이용해서 관리하는게 일반적이고
// count앱처럼 간단한 상태변화 코드가 있다면 useState도 충분함
