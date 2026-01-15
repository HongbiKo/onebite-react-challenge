import "./Header.css";

import { useNavigate } from "react-router-dom";

const Header = () => {
  const nav = useNavigate();

  const onClickButton = () => {
    nav("/new-transaction");
  };

  return (
    <div className="Header">
      <h1>한입 가계부</h1>
      <button onClick={onClickButton}>+ 작성하기</button>
    </div>
  );
};
export default Header;
