import { useContext } from "react";
import { useParams } from "react-router-dom";
import TransactionEditor from "../components/TransactionEditor";
import { TransactionStateContext } from "../App";

const EditTransaction = () => {
  const params = useParams();
  const transactions = useContext(TransactionStateContext);
  const currentTransaction = transactions.find(
    (transaction) => transaction.id === Number(params.id)
  );

  return (
    <div>
      <header>
        <h1>기록 수정하기</h1>
      </header>
      <TransactionEditor type={"EDIT"} initData={currentTransaction} />
    </div>
  );
};
export default EditTransaction;
