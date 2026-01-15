import "./ContactList.css";
import ContactItem from "./ContactItem";

export default function ContactList({ state, onDelete }) {
  return (
    <div className="ContactList">
      <div className="title">Contact List</div>
      {state.map((contact) => (
        <ContactItem key={contact.id} {...contact} onDelete={onDelete} />
      ))}
    </div>
  );
}
