import "./ContactList.css";
import ContactItem from "./ContactItem";
import { useContext } from "react";
import { contactStateContext } from "../App";

export default function ContactList() {
  const state = useContext(contactStateContext);
  return (
    <div className="ContactList">
      <div className="title">Contact List</div>
      {state.map((item) => (
        <ContactItem key={item.id} {...item} />
      ))}
    </div>
  );
}
