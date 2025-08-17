function App() {
  const userName = "Alice";
  return <Parent userName={userName} />;
}

function Parent({ userName }) {
  return <Child userName={userName} />;
}

function Child({ userName }) {
  return <GrandChild userName={userName} />;
}

function GrandChild({ userName }) {
  return <p>Hello, {userName}</p>;
}
// Even though only GrandChild uses userName, it has to be passed through Parent and Child.

//too solve prop drilling problem

// 1. React Context API (Best for global/shared state)
// Allows you to create a global context that any component in the tree can access, without having to pass props manually.
import React, { createContext, useContext } from 'react';

// Create context
const UserContext = createContext();

function App() {
  const userName = "Alice";

  return (
    <UserContext.Provider value={userName}>
      <Parent />
    </UserContext.Provider>
  );
}

function Parent() {
  return <Child />;
}

function Child() {
  return <GrandChild />;
}

function GrandChild() {
  const userName = useContext(UserContext);
  return <p>Hello, {userName}</p>;
}
