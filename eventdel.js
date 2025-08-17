{/* <ul id="itemList">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul> */}


document.getElementById("itemList").addEventListener("click", function (e) {
    if (e.target && e.target.tagName === "LI") {
      alert("You clicked on: " + e.target.textContent);
    }
  });
  

 // or
 // const itemList = document.getElementById('itemList');

// menu.addEventListener('click', function(event) {
//   if (event.target.tagName === 'LI') {
//     console.log('You clicked:', event.target.textContent);
//   }
// });