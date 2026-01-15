import "./ContactEditor.css";
import { useState, useRef } from "react";

export default function ContactEditor({ onAdd }) {
  const [info, setInfo] = useState({
    name: "",
    email: "",
  });
  const nameRef = useRef();
  const emailRef = useRef();

  const onChangeInput = (e) => {
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  const onKeyDown = (e) => {
    if (e.keyCode === 13) {
      onClickButton();
    }
  };

  const onClickButton = () => {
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
          value={info.name}
          ref={nameRef}
          onKeyDown={onKeyDown}
          onChange={onChangeInput}
          className="name"
          placeholder="이름 ..."
        />
        <input
          name="email"
          value={info.email}
          ref={emailRef}
          onKeyDown={onKeyDown}
          onChange={onChangeInput}
          className="contact"
          placeholder="연락처(이메일) ..."
        />
      </div>
      <button onClick={onClickButton}>Add</button>
    </div>
  );
}
