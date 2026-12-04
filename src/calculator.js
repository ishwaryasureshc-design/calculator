
import React, { useState } from "react";
import "./calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  // Number function
  const handleNumber = (num) => {
    if (display === "Error") {
      setDisplay(num);
      setExpression(num);
      setFirstNumber(null);
      setOperator(null);
      setNewNumber(false);
      return;
    }

    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }

    setExpression((prev) => {
      if (newNumber && operator !== null) {
        return prev + num;
      }
      if (newNumber) {
        return num;
      }
      return prev === "" ? num : prev + num;
    });
  };

  // Decimal function
  const handleDecimal = () => {
    if (display === "Error") return;

    if (newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }

    setExpression((prev) => {
      if (newNumber && operator !== null) {
        return prev + "0.";
      }
      return prev === "" ? "0." : prev + ".";
    });
  };

  // Operator function
  const handleOperator = (op, symbol) => {
    if (display === "Error") return;

    if (firstNumber !== null && operator !== null && !newNumber) {
      const current = Number(display);
      let result;

      switch (operator) {
        case "+":
          result = firstNumber + current;
          break;
        case "-":
          result = firstNumber - current;
          break;
        case "*":
          result = firstNumber * current;
          break;
        case "/":
          if (current === 0) {
            setDisplay("Error");
            setExpression("Error");
            setFirstNumber(null);
            setOperator(null);
            setNewNumber(true);
            return;
          }
          result = firstNumber / current;
          break;
        default:
          return;
      }

      result = Number(result.toFixed(10));
      setDisplay(String(result));
      setFirstNumber(result);
      setExpression(String(result) + " " + symbol + " ");
    } else {
      setFirstNumber(Number(display));
      setExpression(display + " " + symbol + " ");
    }

    setOperator(op);
    setNewNumber(true);
  };

  // Equal function
  const calculate = () => {
    if (firstNumber === null || operator === null || newNumber) {
      return;
    }

    const secondNumber = Number(display);
    let result;

    switch (operator) {
      case "+":
        result = firstNumber + secondNumber;
        break;
      case "-":
        result = firstNumber - secondNumber;
        break;
      case "*":
        result = firstNumber * secondNumber;
        break;
      case "/":
        if (secondNumber === 0) {
          setDisplay("Error");
          setExpression("Error");
          setFirstNumber(null);
          setOperator(null);
          setNewNumber(true);
          return;
        }
        result = firstNumber / secondNumber;
        break;
      default:
        return;
    }

    const answer = String(Number(result.toFixed(10)));

    setDisplay(answer);
    setExpression(firstNumber + " " + operator + " " + secondNumber + " =");
    setFirstNumber(null);
    setOperator(null);
    setNewNumber(true);
  };

  // Clear function
  const clear = () => {
    setDisplay("0");
    setExpression("");
    setFirstNumber(null);
    setOperator(null);
    setNewNumber(false);
  };

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>

      <div className="display">
        <div className="expression">{expression}</div>
        <div className="result">{display}</div>
      </div>

      <div className="buttons">
        <button onClick={clear} className="clear">C</button>
        <button onClick={() => handleOperator("/", "÷")}>÷</button>
        <button onClick={() => handleOperator("*", "×")}>×</button>
        <button onClick={() => handleOperator("-", "−")}>−</button>

        <button onClick={() => handleNumber("7")}>7</button>
        <button onClick={() => handleNumber("8")}>8</button>
        <button onClick={() => handleNumber("9")}>9</button>
        <button onClick={() => handleOperator("+", "+")}>+</button>

        <button onClick={() => handleNumber("4")}>4</button>
        <button onClick={() => handleNumber("5")}>5</button>
        <button onClick={() => handleNumber("6")}>6</button>
        <button onClick={calculate}>=</button>

        <button onClick={() => handleNumber("1")}>1</button>
        <button onClick={() => handleNumber("2")}>2</button>
        <button onClick={() => handleNumber("3")}>3</button>
        <button onClick={handleDecimal}>.</button>

        <button onClick={() => handleNumber("0")}>0</button>
      </div>
    </div>
  );
}

export default Calculator;
