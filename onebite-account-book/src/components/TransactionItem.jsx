import "./TransactionItem.css";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { TransactionDispatchContext } from "../App";

const TransactionItem = ({ id, name, amount, type, category, date }) => {
  const nav = useNavigate();
  const { onDeleteTransaction } = useContext(TransactionDispatchContext);

  const onClickDeleteButton = () => {
    onDeleteTransaction(id);
  };
  return (
    <div className="TransactionItem">
      <div className="category">{category}</div>
      <div className="name">{name}</div>
      <div
        className={`amount ${
          type === "income" ? "amount_income" : "amount_expense"
        }`}
      >
        {type === "income" ? "+" : "-"}&nbsp;
        {Number(amount).toLocaleString("ko-KR")}원
      </div>
      <div className="date">{new Date(date).toLocaleDateString()}</div>
      <div className="button_container">
        <button
          onClick={() => nav(`/edit-transaction/${id}`)}
          className="edit_button"
        >
          수정
        </button>
        <button onClick={onClickDeleteButton} className="delete_button">
          삭제
        </button>
      </div>
    </div>
  );
};

export default TransactionItem;
