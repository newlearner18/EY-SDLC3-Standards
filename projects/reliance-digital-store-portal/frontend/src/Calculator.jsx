import React, { useState } from "react";

const operators = {
  add: (left, right) => left + right,
  subtract: (left, right) => left - right,
  multiply: (left, right) => left * right,
  divide: (left, right) => (right === 0 ? null : left / right),
};

const operatorSymbols = {
  add: "+",
  subtract: "−",
  multiply: "×",
  divide: "÷",
};

function formatResult(value) {
  return String(Number(value.toPrecision(12)));
}

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [startNewNumber, setStartNewNumber] = useState(false);

  function enterDigit(digit) {
    if (startNewNumber || display === "Cannot divide by zero") {
      setDisplay(digit);
      setStartNewNumber(false);
      return;
    }

    setDisplay(display === "0" ? digit : display + digit);
  }

  function enterDecimal() {
    if (startNewNumber || display === "Cannot divide by zero") {
      setDisplay("0.");
      setStartNewNumber(false);
      return;
    }

    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  }

  function chooseOperator(nextOperator) {
    if (display === "Cannot divide by zero") {
      return;
    }

    const currentValue = Number(display);

    if (operator && !startNewNumber) {
      const result = operators[operator](storedValue, currentValue);
      if (result === null) {
        setDisplay("Cannot divide by zero");
        setStoredValue(null);
        setOperator(null);
        setStartNewNumber(true);
        return;
      }

      const formattedResult = formatResult(result);
      setDisplay(formattedResult);
      setStoredValue(Number(formattedResult));
    } else {
      setStoredValue(currentValue);
    }

    setOperator(nextOperator);
    setStartNewNumber(true);
  }

  function calculateResult() {
    if (!operator || storedValue === null || display === "Cannot divide by zero") {
      return;
    }

    const result = operators[operator](storedValue, Number(display));
    if (result === null) {
      setDisplay("Cannot divide by zero");
    } else {
      setDisplay(formatResult(result));
    }

    setStoredValue(null);
    setOperator(null);
    setStartNewNumber(true);
  }

  function clearCalculator() {
    setDisplay("0");
    setStoredValue(null);
    setOperator(null);
    setStartNewNumber(false);
  }

  function deleteDigit() {
    if (startNewNumber || display === "Cannot divide by zero") {
      return;
    }

    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  }

  const buttonStyle = {
    fontSize: "1.1rem",
    minHeight: "3rem",
    padding: "0.5rem",
  };

  return (
    <section aria-labelledby="calculator-heading" style={{ maxWidth: 320 }}>
      <h2 id="calculator-heading">Calculator</h2>
      <output
        aria-live="polite"
        aria-label="Calculator display"
        style={{
          border: "1px solid #aaa",
          display: "block",
          fontSize: "1.5rem",
          marginBottom: "0.5rem",
          minHeight: "2rem",
          overflowWrap: "anywhere",
          padding: "0.75rem",
          textAlign: "right",
        }}
      >
        {display}
      </output>
      {operator && <p>Operation: {operatorSymbols[operator]}</p>}
      <div style={{ display: "grid", gap: "0.4rem", gridTemplateColumns: "repeat(4, 1fr)" }}>
        {[["7", "8", "9", "divide"], ["4", "5", "6", "multiply"], ["1", "2", "3", "subtract"]].map((row) =>
          row.map((item) =>
            operators[item] ? (
              <button
                key={item}
                type="button"
                aria-label={operatorSymbols[item]}
                onClick={() => chooseOperator(item)}
                style={buttonStyle}
              >
                {operatorSymbols[item]}
              </button>
            ) : (
              <button key={item} type="button" onClick={() => enterDigit(item)} style={buttonStyle}>
                {item}
              </button>
            ),
          ),
        )}
        <button type="button" onClick={() => enterDigit("0")} style={buttonStyle}>0</button>
        <button type="button" onClick={enterDecimal} style={buttonStyle}>.</button>
        <button type="button" aria-label="Delete last digit" onClick={deleteDigit} style={buttonStyle}>⌫</button>
        <button
          type="button"
          aria-label="+"
          onClick={() => chooseOperator("add")}
          style={buttonStyle}
        >
          +
        </button>
        <button type="button" onClick={clearCalculator} style={buttonStyle}>Clear</button>
        <button
          type="button"
          onClick={calculateResult}
          style={{ ...buttonStyle, gridColumn: "span 3" }}
        >
          =
        </button>
      </div>
    </section>
  );
}
