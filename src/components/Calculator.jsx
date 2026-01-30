import { useState } from "react";
import Display from "./Display";
import Buttons from "./Buttons";
import History from "./History";
import { evaluateExpression } from "../utils/calculate";
import "../styles/calculator.css";

const Calculator = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  const handleButtonClick = (value) => {
    if (value === "C") {
      setInput("");
      return;
    }

    if (value === "⌫") {
      setInput(input.slice(0, -1));
      return;
    }

    if (value === "=") {
      const result = evaluateExpression(input);
      setHistory([`${input} = ${result}`, ...history]);
      setInput(result.toString());
      return;
    }

    setInput(input + value);
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <Display value={input} />
        <Buttons onButtonClick={handleButtonClick} />
      </div>
      <History history={history} />
    </div>
  );
};

export default Calculator;
