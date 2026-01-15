// Context

// 컴포넌트 간의 데이터 전달을 훨씬 편리하게 만들어줌

// React Context란?
// 컴포넌트 간의 데이터를 전달하는 또 다른 방법
// 기존의 Props가 가지고 있던 단점을 해결할 수 있음

// Props에 어떤 단점이 있길래 ??
// Props는 부모 -> 자식 으로만 데이터를 전달 할 수 있었음
// App -> Child

// 하지만 컴포넌트의 계층 단계가 2단계 이상이 된다면
// 다이렉트로 props를 다이렉트로 전달 할 수 없어서 중간 컴포넌트에게
// props를 전달해줬어야 했음

// App -> ChildA -> ChildB => Props Drilling

// TodoList 실습에서도 onUpdate, onDelete 함수를
// App -> List -> TodoItem 으로 거쳐서 전달했었음

// 이런 방식은 좋지 않음
// 만약 서비스가 커져서 중간에 컴포넌트들이 많아진다면
// 타이핑 양이 많아지고, 유지보수도 힘듦

// 그렇기 때문에, 이런 문제를 해결하기 위해서
// Context를 사용함

// Context : 데이터 보관소 (객체)
// context를 새롭게 생성한 다음,
// App 컴포넌트에서 원래 자식 컴포넌트들에게 전달되던 함수들을 context에 보관하면
// props를 이용하지 않고 직통으로 context에서 공급해줄 수 있음

// 이런 context는 여러개 만드는 것도 가능함 -> 분리시킬 수도 있음

//
// App--A Context -----> ChildL -> LeafL
//  |___B Context -----> ChildR -> LeafR

//
//
//
//
//
// Context 사용하기

// 형태
// import { createContext } from 'react';
// const TodoContext = createContext();

// createContext라는 메서드를 통해서 새로운 컨텍스트 객체가 만들어지는데,
// 컨텍스트는 보통은 외부에 선언함

// 컴포넌트 내부에서 컨텍스트 객체를 생성하면, 문제가 되지 않지만
// App 컴포넌트가 리렌더링 될때마다 새로운 컨텍스트를 생성함

// 컨텍스트의 역할은 그냥 데이터를 하위에 있는 컴포넌트들에게 공급해주는 역할이므로
// App 컴포넌트가 리렌더링 될 때마다 다시 생성될 필요는 없음 -> 정말 특수한 경우가 아니면 컨텍스트의 생성은 외부에서!

// 콘솔찍어보면 Provider(제공자) 이라는 프로퍼티를 볼 수 있는데
// 컨텍스트가 공급할 데이터를 설정하거나
// 컨텍스트의 데이터를 공급받을 컴포넌트들을 설정하기 위한 프로퍼티임
// 사실, 컴포넌트임

// 따라서, 코드상에서
// <TodoContext.Prover />

// 라고 컴포넌트로 써서 렌더링 시켜줄 수 있음

// 그리고나서 현재 props를 전달받고 있는 컴포넌트들을 감싸주도록 작성함

// e.g)
{
  /* <div className="App">
      <Header />
      <TodoContext.Provider>
        <Editor onCreate={onCreate} />
        <List todos={todos} onUpdate={onUpdate} onDelete={onDelete} />
      </TodoContext.Provider>
</div> */
}

// Provider 컴포넌트 아래에 있는 모든 컴포넌트들은
// 전부다 TodoContext의 데이터들을 공급받을 수 있게됨

// 이 때, 공급할 데이터를 어떻게 설정하냐면
// value라는 props로 전달해주면 됨

// <TodoContext.Prover value={{todos, onCreate, onUpdate, onDelete}}>

// 이렇게 해주면 Provider 컴포넌트 아래의 모든 자식, 자손 컴포넌트들은
// value props로 설정한 컨텍스트가 공급하는 값들을 다이렉트로 꺼내와서
// 언제든지 사용할 수 있는 상태가 됨

// App---------------|
//            TodoContext.Provider -> Editor
// TodoContext-------|          |---> List -> TodoItem

// TodoContext.Provider의 value props에 todos, onCreate, onUpdate, onDelete 를 Editor, List, TodoItem은 컨텍스트에서 다이렉트로 바로 공급받을수 있음

// 데이터를 꺼내 쓸 때는 props로 전달하지 않고,

// useContext() 메서드를 사용해 꺼내 씀
// 인수로는 데이터를 불러오고자 하는 컨텍스트를 넣어주면 됨

// e.g)
// import { useContext} from 'react';
// import { TodoContext } from '../App';
//
//  const Editor = () => {
//    const { onCreate } = useContext(TodoContext);
//    ...
//  }

// 그런데 한가지 이상한 점은
// 하나의 특정 아이템의 체크박스를 껐다 켰다하면
// 이전에 useCallback 과 memo로 적용해 두었던 TodoItem의 최적화가
// 풀려있는 것을 확인할 수 있음 -> TodoItem 다시 리렌더링됨

// 이 문제를 어떻게 해결할까? -> 아래 내용 참조

//
//
//
//
//
// Context 분리하기

// Provider 컴포넌트도 엄연히 컴포넌트 이기 때문에
// App 컴포넌트로부터 제공받는 value props로 제공받는
// todos, onCreate, onUpdate, onDelete를 감싸고 있는 객체가 바뀌게 되면
// 쉽게 말해서, 그냥 props가 바뀌게 되면 당연히 리렌더링이 발생함

// 객체가 왜 바뀔까?
// 새로운 TodoItem를 추가/수정/삭제 했을때 todos state가 바뀌게 되면서
// 객체를 다시 생성해서 넘겨주게 됨

// 그렇기 때문에 props로 받는 객체가 바뀌게 됨 -> Provider 객체도 리레더링 됨
// 그러면 Editor나 List, TodoItem 하위 컴포넌트들도 부모 컴포넌트가 리렌더링 되는 상황이기 때문에
// 자식컴포넌트들도 같이 리렌더링이 발생함

// 그런데, 뭔가 이상하다.
// 우리는 TodoItem 컴포넌트의 최적화르 적용하기 위해서 memo 메서드를 써서
// 자신이 받는 props가 바뀌지 않으면 리렌더링 발생시키지 않도록 설정해뒀음
// 그럼 왜 리렌더링이 발생할까?

// todo를 추가/생성/삭제하게 되면, App 컴포넌트의 todos state가 변경이 되어서
// App 컴포넌트가 리렌더링 될텐데, 그 때 Provider 컴포넌트에게 value props로 전달하는
// 객체가 다시 생성되기 때문
// <TodoContext.Prover value={{ todos, onCreate, onUpdate, onDelete }}>

// 그렇기 때문에, TodoItem 컴포넌트에서 useContext를 호출해서 TodoContext로 불러오는
// 객체 자체가 다시 생성이 되어서 결국에는 TodoItem도 다시 리렌더링 되는 것임
// const { onUpdate, onDelete } = useContext(TodoContext);
//          |---> 이 객체가 계속 다시 생성됨

// 왜냐하면, memo를 적용했더라도, useContext로부터 불러온 값이 변경이 되면
// props가 변경된것과 동일하게 리렌더링을 발생시키기 때문

// 그럼 이 문제를 어떻게 해결할까?
// TodoContext를 2개의 Context로 분리하면 됨
//
//            TodoStateConctext --> 변경될 수 있는 값 todos
// TodoContext-------|
//            TodoDispatchContext -> 변경되지 않는 값 onCreate, onUpdate, onDelete

// todos 처럼 변경될 수 있는 값들은 TodoStateContext 라는 새로운 컨텍스트를 만들어서 공급하고
// onCreate, onUpate, onDelete처럼 변경되지 않는 값들은 (심지어 useCallback 으로 묶어놨음) TodoDispatchContext라는 새로운 컨텍스트를 만들어서 분리해서 공급하면 됨

// 그럼 이제 todos state가 변경이 되어서 TodoStateContext가 공급하는 값이 바뀌더라도
// onCreate, onUpate, onDelete 함수들은 바뀌지 않기 떄문에
// TodoDispatchContext라는가 공급하는 값은 변경이 되지 않음

// 계층 구조상으로 보면,
// App -> TodoStateConctext.Provider -> TodoDispatchContext.Provider

// todos state는 TodoStateContext.Provider에게만 value props로 공급해주고
// 나머지 onCreate, onUpdate, onDelete 같은 변치 않는 함수들은 TodoDispatchContext.Provider에게 value props로 공급해주면 됨

// 그러면 Editor 컴포넌트는 onCreate 함수를 전달받기 위해 TodoDispatchContext에서 꺼내와서 쓰면 되고,
// TodoItem 컴포넌트는 onUpdate, onDelete 함수를 전달받기 위해 TodoDispatchContext에서 꺼내 쓰면 됨

// List 컴포넌트만 todos state가 필요하니깐 TodoStateContext에서 꺼내쓰면 됨

// 이제 todos state가 업데이트 되더라도 List 컴포넌트만 TodoStateContext에만 todos를 불러다 쓰기 때문에 결과적으로 다른 컴포넌트들은 리렌더링 되지 않을 것이고, List 컴포넌트만 리렌더링됨

// 물론 부모컴포넌트가 리렌더링 되면 List 뿐만 아니라 Editor과 TodoItem도 리렌더링 되는 것은 맞지만
// TodoItem에는 memo를 적용해놨기 때문에 리렌더링이 발생하지 않음

// e.g)
// export const TodoStateContext = createContext();
// export const TodoDispatchContext = createContext();
// ...
// return (
//     <div className="App">
//       <Header />
//       <TodoStateContext.Provider value={{ todos }}>
//         <TodoDispatchContext.Provider value={{ onCreate, onUpdate, onDelete }}>
//           <Editor />
//           <List />
//         </TodoDispatchContext.Provider>
//       </TodoStateContext.Provider>
//     </div>
//   );

// 그런데 이때, TodoDispatchContext에 value props로 전달하는 객체({onCreate, onUpdate, onDelete})도 App 컴포넌트의 todos state가 변경이 되어서
// 리렌더링이 발생하면 새롭게 다시 생성될 것이므로, 이 객체를 다시 생성하지 않도록 useMemo() 훅을 사용해 세개의 함수를 묶어주는 객체를 다시 생성하지 않도록 묶어준다

// const memoizedDispatch = useMemo(()=>{ return { onCreate, onUpdate, onDelete }}, [])
// 빈 배열을 전달해줘서 App 컴포넌트의 마운트 이후에는 다시는 재생성 되지 않도록 설정해줌

// 그리고나서 value props로 전달
// <TodoDispatchContext.Provider value={memoizedDispatch}>
// 그럼 이제 어떠한 상황에서도 변경되지 않을 것임

// 주의할 점은 이제 Provider에서 객체로 묶어서 공급해주는 것이 아니라
// 이제는 todos 라는 state를 그대로 전달했기 때문에
// 객체 구조 분해 할당으로 todos를 받아오는 것이 아님
// const todos = useContext(TodoStateContext);

// 간략하게 정리하자면,
// useMemo()를 사용한 이유는 우리가 이전에는
// { onCreate, onUpdate, onDelete } 이 객체를
// TodoDispatchContext.Provider의 value props로 전달해줬는데
// 컴포넌트가 리렌더링 되면 함수가 다시 생성이 되기 때문에
// 함수 안에서 만들고 있는 객체나 변수나 함수들 모두 다시 생성되기 때문에
// vlaue props로 그냥 { onCreate, onUpdate, onDelete }을 넣어주면
// 컴포넌트가 리렌더링 될 때마다 이 객체가 다시 생성될 것임

// 하지만 TodoDispatchContext는 변하지 않는 값들만 공급하는 역할이니깐
// { onCreate, onUpdate, onDelete } 를 useMemo로 다시는 생성하지 않도록
// 감싸주었음

// List 컴포넌트에서는 왜 구조분해할당을 하지 않냐면
// 왜냐하면, TodoStateContext.Provider 같은 경우에 value props로
// todos state가 바로 공급되었기 때문임(그냥 배열 하나를 전해준거지)
