import React, { useState } from 'react';
import CounterContext from './context/CounterContext';
import Parent from './components/Parent';

function App() {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      <Parent />
    </CounterContext.Provider>
  );
}

export default App;
