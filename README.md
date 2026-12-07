# calculator
# Date:7-12-2026
# Name :Ishwarya S
# Reg No :212225240053
# AIM
To develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

# ALGORITHM
# STEP 2
Open a terminal and run:

npx create-react-app simple-calculator
cd simple-calculator
npm start
# STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

# STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

# STEP 5
Create a new file Calculator.css in src/ and add the styling.

# STEP 6
Open src/App.js and modify it.

# STEP 7
Start the development server. npm start

# STEP 8
Open http://localhost:3000/ in the browser.

# STEP 9
Test the calculator by entering numbers and operations.

# STEP 10
Fix styling issues and refine content placement.

# STEP 11
Deploy the website.

# STEP 12
Upload to GitHub Pages for free hosting.

# PROGRAM
calculator.css
```

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #eef2f7;
}

.calculator {
  width: 320px;
  max-width: 95%;
  margin: 60px auto;
  padding: 20px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.calculator h2 {
  text-align: center;
  color: #263238;
  margin-top: 0;
  margin-bottom: 20px;
}

.display {
  width: 100%;
  min-height: 85px;
  background: #263238;
  color: white;
  border-radius: 8px;
  margin-bottom: 15px;
  padding: 10px 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  overflow: hidden;
}

.expression {
  width: 100%;
  min-height: 20px;
  text-align: right;
  color: #cbd5e1;
  font-size: 16px;
  overflow-wrap: anywhere;
}

.result {
  width: 100%;
  font-size: 30px;
  color: white;
  text-align: right;
  overflow-wrap: anywhere;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.buttons button {
  height: 55px;
  border: none;
  border-radius: 8px;
  font-size: 20px;
  background: #e4e9ef;
  cursor: pointer;
  transition: 0.2s;
}

.buttons button:hover {
  background: #cbd5e1;
}

.buttons .clear {
  background: #ef4444;
  color: white;
}

.buttons .clear:hover {
  background: #dc2626;
}

@media (max-width: 400px) {
  .calculator {
    margin: 30px auto;
    padding: 15px;
  }

  .buttons button {
    height: 50px;
    font-size: 18px;
  }
}

```

calculator.js

```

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


```

app.css

```
.App {
  text-align: center;
}

.App-logo {
  height: 40vmin;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .App-logo {
    animation: App-logo-spin infinite 20s linear;
  }
}

.App-header {
  background-color: #282c34;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: calc(10px + 2vmin);
  color: white;
}

.App-link {
  color: #61dafb;
}

@keyframes App-logo-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}


```
index.css

```


body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #eef2f7;
}

```
index.js

```

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


```

# OUTPUT

![alt text](<Screenshot 2026-12-04 161954.png>)


# RESULT
The program for developing a simple calculator in React.js is executed successful

