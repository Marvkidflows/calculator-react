import React, { useState } from 'react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit));
      setEquation(equation + digit);
      setWaitingForOperand(false);
    } else {
      const newDisplay = display === '0' ? String(digit) : display + digit;
      setDisplay(newDisplay);
      if (equation === '' || equation === '0') {
        setEquation(String(digit));
      } else {
        setEquation(equation + digit);
      }
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setEquation(equation + '0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
      setEquation(equation + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
      setEquation(display + ' ' + nextOperation + ' ');
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
      setEquation(equation + ' ' + nextOperation + ' ');
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setEquation(equation + ' = ' + newValue);
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const toggleSign = () => {
    const value = parseFloat(display);
    const newValue = String(value * -1);
    setDisplay(newValue);
    setEquation(newValue);
  };

  const inputPercent = () => {
    const value = parseFloat(display);
    const newValue = String(value / 100);
    setDisplay(newValue);
    setEquation(newValue);
  };

  const Button = ({ children, onClick, className = '', span = false }) => (
    <button
      onClick={onClick}
      className={`h-16 rounded-lg text-xl font-semibold transition-all hover:opacity-80 active:scale-95 ${
        span ? 'col-span-2' : ''
      } ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-3xl shadow-2xl p-6 w-full max-w-sm">
        {/* Display */}
        <div className="bg-gray-900 rounded-2xl p-6 mb-4 min-h-[120px] flex flex-col items-end justify-end">
          {/* Current display showing equation */}
          <div className="text-white text-4xl font-light tracking-wider break-all text-right w-full">
            {equation || display}
          </div>
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-3">
          {/* Row 1 */}
          <Button onClick={clear} className="bg-gray-600 text-white">
            AC
          </Button>
          <Button onClick={toggleSign} className="bg-gray-600 text-white">
            +/-
          </Button>
          <Button onClick={inputPercent} className="bg-gray-600 text-white">
            %
          </Button>
          <Button onClick={() => performOperation('÷')} className="bg-orange-500 text-white">
            ÷
          </Button>

          {/* Row 2 */}
          <Button onClick={() => inputDigit(7)} className="bg-gray-700 text-white">
            7
          </Button>
          <Button onClick={() => inputDigit(8)} className="bg-gray-700 text-white">
            8
          </Button>
          <Button onClick={() => inputDigit(9)} className="bg-gray-700 text-white">
            9
          </Button>
          <Button onClick={() => performOperation('×')} className="bg-orange-500 text-white">
            ×
          </Button>

          {/* Row 3 */}
          <Button onClick={() => inputDigit(4)} className="bg-gray-700 text-white">
            4
          </Button>
          <Button onClick={() => inputDigit(5)} className="bg-gray-700 text-white">
            5
          </Button>
          <Button onClick={() => inputDigit(6)} className="bg-gray-700 text-white">
            6
          </Button>
          <Button onClick={() => performOperation('-')} className="bg-orange-500 text-white">
            -
          </Button>

          {/* Row 4 */}
          <Button onClick={() => inputDigit(1)} className="bg-gray-700 text-white">
            1
          </Button>
          <Button onClick={() => inputDigit(2)} className="bg-gray-700 text-white">
            2
          </Button>
          <Button onClick={() => inputDigit(3)} className="bg-gray-700 text-white">
            3
          </Button>
          <Button onClick={() => performOperation('+')} className="bg-orange-500 text-white">
            +
          </Button>

          {/* Row 5 */}
          <Button onClick={() => inputDigit(0)} span className="bg-gray-700 text-white">
            0
          </Button>
          <Button onClick={inputDecimal} className="bg-gray-700 text-white">
            .
          </Button>
          <Button onClick={handleEquals} className="bg-orange-500 text-white">
            =
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;