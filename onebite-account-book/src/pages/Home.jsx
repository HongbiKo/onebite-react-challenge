import "./Home.css";
import { useContext } from "react";
import { TransactionStateContext } from "../App";
import TransactionList from "../components/TransactionList";
import Header from "../components/Header";

const Home = () => {
  const transactions = useContext(TransactionStateContext);

  const getSortedTransactions = () => {
    return transactions.toSorted((a, b) => Number(b.date) - Number(a.date));
  };
  const sortedTransactions = getSortedTransactions();
  return (
    <div className="Home">
      <Header />
      <TransactionList sortedTransactions={sortedTransactions} />
    </div>
  );
};
export default Home;
