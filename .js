import React, { useState } from 'react';

const mathUtils = {
  addNumbers: (a, b) => {
    return a + b;
  },

  subtractNumbers: (a, b) => {
    return a - b;
  },
};

const App = () => {
  const [num1, setNum1] = useState(10);
  const [num2, setNum2] = useState(5);
  const [result, setResult] = useState(0);

  const handleAdd = () => {
    const sum = mathUtils.addNumbers(num1, num2);
    setResult(sum);
  };

  const handleSubtract = () => {
    const difference = mathUtils.subtractNumbers(num1, num2);
    setResult(difference);
  };

  return (
    <>
      <style>
        {`
          .container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background-color: #f3f4f6;
            padding: 1rem;
            font-family: sans-serif;
          }
          
          .card {
            background-color: #ffffff;
            padding: 2rem;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 28rem;
            width: 100%;
            text-align: center;
          }
          
          .title {
            font-size: 1.875rem;
            font-weight: bold;
            color: #1f2937;
            margin-bottom: 1rem;
          }
          
          .subtitle {
            color: #4b5563;
            margin-bottom: 1.5rem;
          }
          
          .input-group {
            margin-bottom: 1rem;
          }
          
          .input-group label {
            display: block;
            color: #374151;
            font-weight: 500;
            margin-bottom: 0.25rem;
          }
          
          .input-group input {
            width: 100%;
            padding: 0.5rem 1rem;
            border: 1px solid #d1d5db;
            border-radius: 0.5rem;
            outline: none;
          }
          
          .input-group input:focus {
            outline: none;
            box-shadow: 0 0 0 2px #3b82f6;
          }
          
          .button-group {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 1.5rem;
          }
          
          .btn {
            padding: 0.5rem 1.5rem;
            font-weight: bold;
            border-radius: 0.5rem;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease-in-out;
            cursor: pointer;
            border: none;
          }
          
          .btn:hover {
            transform: scale(1.05);
          }
          
          .btn-blue {
            background-color: #3b82f6;
            color: #ffffff;
          }
          
          .btn-blue:hover {
            background-color: #2563eb;
          }
          
          .btn-red {
            background-color: #ef4444;
            color: #ffffff;
          }
          
          .btn-red:hover {
            background-color: #dc2626;
          }

          .result-container {
            margin-top: 1rem;
          }

          .result-text {
            font-size: 1.25rem;
            font-weight: 600;
            color: #1f2937;
          }
          
          .result-value {
            color: #2563eb;
          }
        `}
      </style>
      <div className="container">
        <div className="card">
          <h1 className="title">Math Operations</h1>
          <p className="subtitle">
            This is a demonstration of a JavaScript utility module used within a React component.
          </p>

          <div className="input-group">
            <label>
              Number 1:
            </label>
            <input
              type="number"
              value={num1}
              onChange={(e) => setNum1(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>
              Number 2:
            </label>
            <input
              type="number"
              value={num2}
              onChange={(e) => setNum2(Number(e.target.value))}
            />
          </div>

          <div className="button-group">
            <button
              onClick={handleAdd}
              className="btn btn-blue"
            >
              Add
            </button>
            <button
              onClick={handleSubtract}
              className="btn btn-red"
            >
              Subtract
            </button>
          </div>

          <div className="result-container">
            <p className="result-text">
              Result: <span className="result-value">{result}</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
