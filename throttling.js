{/* <button id="clickBtn">Click Me</button>
<p id="output"></p> */}


function throttle(fn, limit) {
    let isThrottle = false;
  
    return function (...args) {
      if (!isThrottle) {
        fn.apply(this, args);
        isThrottle = true;
        setTimeout(() => isThrottle = false, limit);
      }
    };
  }
  
  function handleClick() {
    let time = new Date().toLocaleTimeString(); // fixed here
    console.log("Clicked at", time);            // fixed here
  }
  
  let throttledClick = throttle(handleClick, 2000);
  
  // Attach to button click
  document.getElementById('btn').addEventListener("click", throttledClick); // fixed here
  


 