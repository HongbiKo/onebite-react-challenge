import "./App.css";
import { useReducer, useRef, useCallback, createContext, useMemo } from "react";
import ContactEditor from "./components/ContactEditor";
import ContactList from "./components/ContactList";

const mockData = [
  {
    id: 0,
    name: "이정환",
    email: "king1999777@gmail.com",
  },
  {
    id: 1,
    name: "한입스튜디오",
    email: "onebite.fe@gmail.com",
  },
];
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [action.data, ...state];
    case "DELETE":
      return state.filter((item) => item.id !== action.targetId);
    default:
      return state;
  }
};

export const contactStateContext = createContext();
export const contactDispatchContext = createContext();

function App() {
  const [state, dispatch] = useReducer(reducer, mockData);
  const idRef = useRef(2);

  const onAdd = useCallback((info) => {
    dispatch({
      type: "ADD",
      data: {
        id: idRef.current++,
        name: info.name,
        email: info.email,
      },
    });
  }, []);
  const onDelete = useCallback((targetId) => {
    dispatch({
      type: "DELETE",
      targetId: targetId,
    });
  }, []);

  const memoizedDispatch = useMemo(() => {
    return { onAdd, onDelete };
  }, []);

  return (
    <div className="App">
      <h2>Contact List</h2>
      <contactStateContext.Provider value={state}>
        <contactDispatchContext.Provider value={memoizedDispatch}>
          <section>
            <ContactEditor />
          </section>
          <section>
            <ContactList />
          </section>
        </contactDispatchContext.Provider>
      </contactStateContext.Provider>
    </div>
  );
}

export default App;
