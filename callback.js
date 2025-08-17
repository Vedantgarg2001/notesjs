console.log("1. Start");

setTimeout(() => {
  console.log("4. Callback from setTimeout");
}, 4000); // goes to callback queue immediately after timer expires

Promise.resolve().then(() => {
  console.log("3. Microtask from Promise");
}); // microtask queue (handled before callback queue)

console.log("2. End");


function HighOrder(callback){
    console.log('hello');
    callback()
}

function sayGoodBye(){
    console.log("GoodBye")
}

HighOrder(sayGoodBye)