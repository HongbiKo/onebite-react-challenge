import "./App.css";
import ContactEditor from "./components/ContactEditor";
import ContactList from "./components/ContactList";
import { useReducer, useRef } from "react";

const mockData = [
  {
    id: 0,
    name: "이정환",
    email: "onebite@gamil.com",
  },
  {
    id: 1,
    name: "한입스튜디오",
    email: "onbitestudio@naver.com",
  },
];

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [action.data, ...state];
    case "DELETE":
      return state.filter((item) => {
        return item.id !== action.targetId;
      });
    default:
      return state;
  }
};
function App() {
  const [state, dispatch] = useReducer(reducer, mockData);
  const idRef = useRef(2);

  const onAdd = (info) => {
    dispatch({
      type: "ADD",
      data: {
        id: idRef.current++,
        name: info.name,
        email: info.email,
      },
    });
  };
  const onDelete = (targetId) => {
    dispatch({
      type: "DELETE",
      targetId,
    });
  };
  return (
    <div className="App">
      <h2>Contact List</h2>
      <section>
        <ContactEditor onAdd={onAdd} />
      </section>
      <section>
        <ContactList state={state} onDelete={onDelete} />
      </section>
    </div>
  );
}

export default App;
