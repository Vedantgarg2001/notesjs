// // WHY DOES JAVASCRIPT NEED AN EVENT LOOP?
// // JavaScript is:

// // Single-threaded: It can only do one thing at a time.

// // Non-blocking: It should not wait for slow tasks (like fetching data or timers).

// // So the Event Loop is the mechanism that allows asynchronous tasks to be handled efficiently in the background — without freezing the browser or Node.js app.

// What is the JavaScript Event Loop?
// JavaScript is single-threaded, meaning it can execute one line of code at a time.
// However, JavaScript handles asynchronous operations like timers, API calls, and DOM events efficiently thanks to the Event Loop.

// The Event Loop manages the execution of synchronous and asynchronous code using:

// Call Stack

// Web APIs (Browser or Node.js APIs)

// Callback Queue (a.k.a Task Queue)

// Microtask Queue (Promises, queueMicrotask, MutationObserver)

// Event Loop Flow (High-Level)
// Code runs line-by-line (call stack).

// When it hits an async task (like setTimeout), it's passed to the Web APIs.

// Once complete, the callback is pushed to the callback queue.

// The event loop checks if the call stack is empty, then pushes tasks from the queue to the call stack to execute.

// Microtasks (like resolved Promises) are always run before the next macro task.


// Example 1: Basic setTimeout and synchronous code
// console.log('Start');

// setTimeout(() => {
//   console.log('Timeout');
// }, 0);

// console.log('End');
// Start
// End
// Timeout
// Why?
// console.log('Start') → runs immediately

// setTimeout(..., 0) → goes to Web API → then to callback queue

// console.log('End') → runs next

// Then event loop picks up the Timeout callback from queue

// Example 2: Promise vs setTimeout
// console.log('Start');

// setTimeout(() => {
//   console.log('setTimeout');
// }, 0);

// Promise.resolve().then(() => {
//   console.log('Promise');
// });

// console.log('End');
// Start
// End
// Promise
// setTimeout
// Why?
// setTimeout() goes to macro task queue

// Promise.then() goes to microtask queue

// Event loop runs all microtasks before the next macro task

// JavaScript runs on a single thread, but the event loop allows it to handle async operations without blocking. 
// The call stack handles sync code, and async tasks like setTimeout, Promises, or API calls are offloaded to Web APIs.
//  Their callbacks are queued and executed when the stack is clear. Importantly, microtasks (like Promises) 
//  are prioritized and executed before the next macro task.

// EXAMPLE 4: async/await and the Event Loop

// async function asyncFunc() {
//     console.log("async start");
//     await Promise.resolve();
//     console.log("async after await");
//   }
  
//   console.log("script start");
  
//   asyncFunc();
  
//   console.log("script end");
//   script start
//   async start
//   script end
//   async after await
//   Why?
//   asyncFunc() logs "async start" synchronously
  
//   await Promise.resolve() pauses asyncFunc, schedules a microtask
  
//   "script end" runs
  
//   Microtask runs "async after await"
  
//   ----------------------
//   |  Call Stack       |
//   ----------------------
//          ↓ (empty?)
//   ----------------------
//   |  Microtask Queue  | ← runs first!
//   ----------------------
//          ↓
//   ----------------------
//   |  Macrotask Queue  | ← like setTimeout, setInterval
//   ----------------------
        