{/* <input type="text" id="searchBox" placeholder="Type to search..." />
<p id="output"></p> */}


function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer); // cancel previous timer
      timer = setTimeout(() => {
        fn.apply(this, args); // run the function after delay
      }, delay);
    };
  }
  
  // Example function to call
  function handleSearch(event) {
    document.getElementById("output").textContent = "Searching for: " + event.target.value;
    console.log("Searching:", event.target.value);
  }
  
  // Apply debounce to keyup/input event
  const searchInput = document.getElementById("searchBox");
  searchInput.addEventListener("input", debounce(handleSearch, 500));
  

  