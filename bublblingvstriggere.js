//event bubbling

{/* <div id="grandparent">
  <div id="parent">
    <button id="child">Click Me</button>
  </div>
</div> */}
document.getElementById("grandparent").addEventListener("click", () => {
    console.log("Grandparent clicked");
  });
  
  document.getElementById("parent").addEventListener("click", () => {
    console.log("Parent clicked");
  });
  
  document.getElementById("child").addEventListener("click", () => {
    console.log("Child (Button) clicked");
  });
  
  //event capturing
//   <div id="grandparent">
//   <div id="parent">
//     <button id="child">Click Me</button>
//   </div>
// </div>


document.getElementById("grandparent").addEventListener("click", () => {
    console.log("Grandparent - Capturing");
  }, true); // `true` means use capturing
  
  document.getElementById("parent").addEventListener("click", () => {
    console.log("Parent - Capturing");
  }, true);
  
  document.getElementById("child").addEventListener("click", () => {
    console.log("Child - Clicked");
  }, false); // `false` or omit = use bubbling
    


  //event.stopPropagation();