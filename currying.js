function multiply(a) {
    return function(b) {
      return function(c) {
        return a * b * c;
      }
    }
  }
  
  console.log(multiply(2)(3)(4)); // 24

  
  // Currying Use Case: Partial Application
  function greet(greeting) {
    return function(name) {
      return `${greeting}, ${name}!`;
    }
  }
  
  const sayHello = greet("Hello");
  console.log(sayHello("Alice"));  // Hello, Alice!
  console.log(sayHello("Bob"));    // Hello, Bob!
  