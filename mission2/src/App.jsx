import "./App.css";
import { useState } from "react";
import CurrenyInput from "./components/CurrenyInput";

const CURRENCY_RATE = 1300;
function App() {
  const [money, setMoney] = useState({
    krw: 0,
    usd: 0,
  });

  const onChangeMoney = (name, value) => {
    if (name === "krw") {
      setMoney({
        krw: value / CURRENCY_RATE,
        usd: value,
      });
    } else {
      setMoney({
        krw: value * CURRENCY_RATE,
        usd: value,
      });
    }
  };

  return (
    <>
      <h1>환율 변환기 (KRW-USD)</h1>
      <CurrenyInput
        name={"krw"}
        money={money.krw}
        onChangeMoney={onChangeMoney}
      />
      <CurrenyInput
        name={"usd"}
        money={money.usd}
        onChangeMoney={onChangeMoney}
      />
    </>
  );
}

export default App;
