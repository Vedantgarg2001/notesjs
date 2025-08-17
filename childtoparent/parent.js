import React, { useState } from 'react';
import Child from './child';

function Parent() {
  const [childData, setChildData] = useState('');

  // Callback function to receive data from the child
  const handleChildData = (dataFromChild) => {
    setChildData(dataFromChild);
  };

  return (
    <div>
      <h2>Parent Component</h2>
      <p>Data from Child: {childData}</p>
      <Child onSendData={handleChildData} />
    </div>
  );
}

export default Parent;
 


