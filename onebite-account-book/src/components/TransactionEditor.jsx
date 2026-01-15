import "./TransactionEditor.css";
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TransactionDispatchContext } from "../App";

const categories = ["🍚 식비", "💧 구독", "🏠 생활", "🏢 급여", "💰 금융"];

const getStringedDate = (targetDate) => {
  return targetDate.toISOString().slice(0, 10);
};
const TransactionEditor = ({ type, initData }) => {
  const { onCreateTransaction, onUpdateTransaction } = useContext(
    TransactionDispatchContext
  );
  const nav = useNavigate();

  const [input, setInput] = useState({
    type: "income",
    name: "",
    amount: "",
    category: categories[0],
    date: new Date(),
  });

  useEffect(() => {
    if (type === "EDIT" && initData) {
      setInput({
        ...initData,
        date: new Date(initData.date),
      });
    }
  }, [type, initData]);

  const onChangeInput = (e) => {
    let name = e.target.name;
    let value = e.target.value;

    setInput({ ...input, [name]: value });
  };

  const onSubmitButton = () => {
    if (
      !input.name ||
      !input.amount ||
      !input.category ||
      !input.date ||
      !input.type
    ) {
      return;
    }
    if (type === "NEW") {
      onCreateTransaction({ ...input, date: input.date.getTime() });
    } else {
      onUpdateTransaction({ ...input, date: input.date.getTime() });
    }
    nav("/", { replace: true });
  };

  return (
    <div className="TransactionEditor">
      <section className="type_container">
        <div className="description">분류</div>
        <select name="type" value={input.type} onChange={onChangeInput}>
          <option value="expense" className="expense">
            지출
          </option>
          <option value="income" className="income">
            수입
          </option>
        </select>
      </section>
      <section className="type_container">
        <div className="description">지출/수입 이름</div>
        <input
          type="text"
          value={input.name}
          name="name"
          onChange={onChangeInput}
          placeholder="지출 & 수입 이름을 입력하세요 ..."
        />
      </section>
      <section className="type_container">
        <div className="description">지출/수입 금액</div>
        <input
          type="number"
          value={input.amount}
          name="amount"
          onChange={onChangeInput}
          placeholder="금액을 입력하세요"
        />
      </section>
      <section className="category_container">
        <div className="description">카테고리</div>
        <select name="category" value={input.category} onChange={onChangeInput}>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </section>
      <section className="type_container">
        <div className="description">날짜</div>
        <input
          name="date"
          type="date"
          value={getStringedDate(input.date)}
          onChange={onChangeInput}
        />
      </section>
      <section className="button_container">
        <button onClick={onSubmitButton} className="submit_button">
          저장
        </button>
        <button onClick={() => nav(-1)} className="cancel_button">
          취소
        </button>
      </section>
    </div>
  );
};

export default TransactionEditor;
