import "./TransactionList.css";

import TransactionItem from "../components/TransactionItem";

const TransactionList = ({ sortedTransactions }) => {
  return (
    <div className="TransactionList">
      {sortedTransactions.map((transaction) => (
        <TransactionItem key={transaction.id} {...transaction} />
      ))}
    </div>
  );
};

export default TransactionList;
