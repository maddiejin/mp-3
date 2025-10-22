import React, { useState } from 'react';
import styled from 'styled-components';

// Define a type for the props of our styled Result component
interface ResultProps {
  readonly isNegative: boolean;
}

const CalcContainer = styled.div`
  padding: 20px;
  border-radius: 10px;
  background-color: #2d622fff;
  display: inline-block;
  text-align: center;
  font-family: 'Georgia', serif;
  border: 2px dotted blue;
`;

const Header = styled.h2`
  color: white;
`;

const Input = styled.input`
  margin-bottom: 10px;
  padding: 5px;
  width: 90%;
`;

// The result text color changes based on the isNegative prop
const Result = styled.h3<ResultProps>`
  color: ${props => (props.isNegative ? 'red' : 'white')}; 
  background-color: ${props => (props.isNegative ? '#ffdddd' : 'transparent')};
`;

const Calculator: React.FC = () => {
  // Use useState with types for state management
  const [num1, setNum1] = useState<string>('');
  const [num2, setNum2] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);

  const handlePower = () => {
    let res = 1;
    for (let i = 0; i < Number(num2); i++) {
      res *= Number(num1);
    }
    setResult(res);
  };

  // Clear function erases all inputs and the output 
  const handleClear = () => {
    setNum1('');
    setNum2('');
    setResult(null);
  };

  return (
    <CalcContainer>
      <Header>Tiny Calculator</Header>
      <Input type="number" value={num1} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNum1(e.target.value)} placeholder="First Number"/>
      <br />
      <Input type="number" value={num2} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNum2(e.target.value)} placeholder="Second Number"/>
      <br />
      {/* Calculator buttons */}
      <button onClick={() => setResult(Number(num1) + Number(num2))}>+</button>
      <button onClick={() => setResult(Number(num1) - Number(num2))}>-</button>
      <button onClick={() => setResult(Number(num1) * Number(num2))}>*</button>
      <button onClick={() => setResult(Number(num1) / Number(num2))}>/</button>
      <button onClick={handlePower}>**</button>
      <button onClick={handleClear}>Clear</button>

      {result !== null && (
        <Result isNegative={result < 0}>Result: {result}</Result>
      )}
    </CalcContainer>
  );
};

export default Calculator;