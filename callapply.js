// call func.call(thisArg, arg1, arg2, ...)
// apply func.apply(thisArg, [arg1,arg2])
//bind const newFunc = func.bind(thisArg, arg1, arg2, ...)


function greet(greeting, punctuation) {
    console.log(greeting + ', ' + this.name + punctuation);
  }
  
  const person = { name: 'Alice' };
  
  greet.call(person, 'Hello', '!');  // Output: Hello, Alice!

  
  greet.apply(person, ['Hi', '.']);  // Output: Hi, Alice.
 
  const boundGreet = greet.bind(person, 'Hey');
  boundGreet('?');  // Output: Hey, Alice?
