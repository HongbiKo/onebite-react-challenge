import "./App.css";
import { useReducer, createContext, useRef, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import EditTransaction from "./pages/EditTransaction";
import NewTransction from "./pages/NewTransaction";

const reducer = (transactions, action) => {
  let nextTransactions;

  switch (action.type) {
    case "INIT":
      // transactions (state) 초기화
      // action.data로 transaction state 값 교체
      return action.data;
    case "CREATE":
      nextTransactions = [action.data, ...transactions];
      break;
    case "UPDATE":
      nextTransactions = transactions.map((transaction) =>
        transaction.id === action.data.id ? action.data : transaction
      );
      break;
    case "DELETE":
      nextTransactions = transactions.filter(
        (transaction) => transaction.id !== action.id
      );
      break;
    default:
      return transactions;
  }
  localStorage.setItem("transactions", JSON.stringify(nextTransactions));
  return nextTransactions;
};
// const now = Date.now();
// const mockData = [
//   {
//     id: 0,
//     name: "마라탕 & 꿔바로우",
//     amount: 59000,
//     type: "expense",
//     category: "🍚 식비",
//     date: now - 1000 * 60 * 60 * 24,
//   },
//   {
//     id: 1,
//     name: "월세",
//     amount: 500000,
//     type: "expense",
//     category: "🏠 생활",
//     date: now - 1000 * 60 * 60,
//   },
//   {
//     id: 2,
//     name: "월급",
//     amount: 3500000,
//     type: "income",
//     category: "🏢 급여",
//     date: now - 1000 * 60 * 10,
//   },
// ];

export const TransactionStateContext = createContext();
export const TransactionDispatchContext = createContext();

function App() {
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useReducer(reducer, []);
  const idRef = useRef(0);

  useEffect(() => {
    const storedData = localStorage.getItem("transactions");
    if (!storedData) {
      setLoading(false);
      return;
    }
    const parsedData = JSON.parse(storedData);
    if (!Array.isArray(parsedData)) {
      setLoading(false);
      return;
    }
    let maxId = 0;
    parsedData.forEach((item) => {
      if (Number(item.id) > maxId) {
        maxId = Number(item.id);
      }
    });

    idRef.current = maxId + 1;

    setTransactions({
      type: "INIT",
      data: parsedData,
    });
    setLoading(false);
  }, []);

  const onCreateTransaction = ({ name, amount, type, category, date }) => {
    setTransactions({
      type: "CREATE",
      data: {
        id: idRef.current++,
        name,
        amount,
        type,
        category,
        date,
      },
    });
  };
  const onUpdateTransaction = ({ id, name, amount, type, category, date }) => {
    setTransactions({
      type: "UPDATE",
      data: { id, name, amount, type, category, date },
    });
  };
  const onDeleteTransaction = (id) => {
    setTransactions({
      type: "DELETE",
      id,
    });
  };
  if (loading) {
    return <div>데이터 로딩 중입니다...</div>;
  }
  return (
    <>
      <TransactionStateContext.Provider value={transactions}>
        <TransactionDispatchContext.Provider
          value={{
            onCreateTransaction,
            onUpdateTransaction,
            onDeleteTransaction,
          }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new-transaction" element={<NewTransction />} />
            <Route path="/edit-transaction/:id" element={<EditTransaction />} />
          </Routes>
        </TransactionDispatchContext.Provider>
      </TransactionStateContext.Provider>
    </>
  );
}

export default App;
