import "./ContactEditor.css";
import { useState, useRef, useContext } from "react";
import { contactDispatchContext } from "../App";

export default function ContactEditor() {
  const [info, setInfo] = useState({
    name: "",
    email: "",
  });
  const nameRef = useRef();
  const emailRef = useRef();
  const { onAdd } = useContext(contactDispatchContext);

  const onChangeInput = (e) => {
    setInfo({
      ...info,
      [e.target.name]: e.target.value,
    });
  };
  const onKeyDown = (e) => {
    if (e.keyCode === 13) {
      onSubmit();
    }
  };
  const onSubmit = () => {
    if (info.name === "") {
      nameRef.current.focus();
      return;
    } else if (info.email === "") {
      emailRef.current.focus();
      return;
    }
    onAdd(info);
    setInfo({
      name: "",
      email: "",
    });
  };
  return (
    <div className="ContactEditor">
      <div className="title">Add Contact</div>
      <div className="input_wrapper">
        <input
          name="name"
          ref={nameRef}
          value={info.name}
          onKeyDown={onKeyDown}
          onChange={onChangeInput}
          className="name"
          placeholder="이름 ..."
        />
        <input
          name="email"
          ref={emailRef}
          value={info.email}
          onKeyDown={onKeyDown}
          onChange={onChangeInput}
          className="contact"
          placeholder="연락처(이메일) ..."
        />
      </div>
      <button onClick={onSubmit}>Add</button>
    </div>
  );
}
