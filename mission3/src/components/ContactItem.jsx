import "./ContactItem.css";
import { memo, useContext } from "react";
import { contactDispatchContext } from "../App";

const ContactItem = ({ id, name, email }) => {
  const onClickButton = () => {
    onDelete(id);
  };
  const { onDelete } = useContext(contactDispatchContext);
  return (
    <div className="ContactItem">
      <div className="name">{name}</div>
      <div className="contact">{email}</div>
      <button onClick={onClickButton}>🗑️ Remove</button>
    </div>
  );
};

export default memo(ContactItem);
