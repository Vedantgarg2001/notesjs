import React, { useContext } from 'react';
import CounterContext from '../context/CounterContext';

function GrandChild() {
  const { count, setCount } = useContext(CounterContext);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default GrandChild;
