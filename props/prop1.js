function Greeting({ name, age, isMember }) {
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Member: {isMember ? "Yes" : "No"}</p>
    </div>
  );
}

// Usage:
<Greeting name="John" age={30} isMember={true} />
