import React, { lazy, useState } from 'react';

function Child({ onSendData }) {
  const sendData = () => {
    const message = "Hello from Child!";
    onSendData(message); // call the parent's function with the message
  };

  return (
    <div>
      <h3>Child Component</h3>
      <button onClick={sendData}>Send Data to Parent</button>
    </div>
  );
}

export default Child;


