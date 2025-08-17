//Promises

// Step 1: Simulate fetching a user
function getUser() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log("User fetched");
        resolve({ id: 1, name: "VEDANT" });
      }, 1000);
    });
  }
  
  // Step 2: Simulate fetching posts for the user
  function getPost(userId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log(`Posts fetched for user ${userId}`);
        resolve([{ id: 101, title: "Post Title" }]);
      }, 1000);
    });
  }
  
  // Step 3: Simulate fetching comments for a post
  function getComment(postId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log(`Comments fetched for post ${postId}`);
        resolve([{ id: 1001, text: "Nice post!" }]);
      }, 1000);
    });
  }
  
  // Promise chaining
  getUser()
    .then(user => {
      return getPost(user.id); // return posts
    })
    .then(posts => {
      console.log("Posts:", posts);
      return getComment(posts[0].id); // return comments of first post
    })
    .then(comments => {
      console.log("Comments:", comments);
    })
    .catch(err => {
      console.error("Something went wrong:", err);
    });
  

  //  solving with async await

  // Step 1: Simulate fetching a user
function getUser() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log("User fetched");
        resolve({ id: 1, name: "VEDANT" });
      }, 1000);
    });
  }
  
  // Step 2: Simulate fetching posts for the user
  function getPost(userId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log(`Posts fetched for user ${userId}`);
        resolve([{ id: 101, title: "Post Title" }]);
      }, 1000);
    });
  }
  
  // Step 3: Simulate fetching comments for a post
  function getComment(postId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log(`Comments fetched for post ${postId}`);
        resolve([{ id: 1001, text: "Nice post!" }]);
      }, 1000);
    });
  }
  
  // ✅ Main async function to control the flow
  async function fetchData() {
    try {
      const user = await getUser();             // wait for user
      const posts = await getPost(user.id);     // wait for posts
      console.log("Posts:", posts);
      
      const comments = await getComment(posts[0].id); // wait for comments
      console.log("Comments:", comments);
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  }
  
  fetchData(); // call the async function
  
//promise all

  const p1 = Promise.resolve("A");
const p2 = Promise.resolve("B");
const p3 = Promise.resolve("C");

Promise.all([p1, p2, p3])
  .then(results => console.log("All resolved:", results))
  .catch(err => console.error("One failed:", err));


 // first fast success promise race

const fast = new Promise(resolve => setTimeout(() => resolve("Fast"), 500));
const slow = new Promise(resolve => setTimeout(() => resolve("Slow"), 1000));

Promise.race([fast, slow])
  .then(result => console.log("First resolved:", result)); // "Fast"


//rejected first fast one
Promise.race([fast, slow])
  .then(result => console.log("First resolved:", result)); // "Fast"
  const error = new Promise((_, reject) => setTimeout(() => reject("Failed!"), 200));
  const success = new Promise(resolve => setTimeout(() => resolve("Success!"), 1000));
  
  Promise.race([error, success])
    .catch(err => console.error("First rejected:", err)); // "Failed!"

//promise Any

const b1 = Promise.reject("Error A");
const b2 = Promise.reject("Error B");
const b3 = Promise.resolve("Success!");

Promise.any([b1, b2, b3])
  .then(result => console.log("First success:", result))
  .catch(err => console.error("All failed:", err));
//if All fails
Promise.any([
    Promise.reject("Fail 1"),
    Promise.reject("Fail 2")
  ])
  .catch(e => console.log("Nothing worked:", e.errors)); // AggregateError
  
//Promise all settled

const z1 = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("fast - p1");
      resolve("Result from p1");
    }, 3000);
  });
  
  const z2 = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("fast - p2");
      resolve("Result from p2");
    }, 1000);
  });
  
  const z3 = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("slowest - p3");
      reject("Error from p3");
    }, 2000);
  });
  
  Promise.allSettled([z1, z2, z3])
    .then(values => {
      console.log("All Settled Results:");
      console.log(values); // array of { status, value/reason }
    })
    .catch(err => {
      console.error("This will not run because allSettled never rejects:", err);
    });
  




    function getUser(){
      return new Promise((resolve,reject)=>{
        setTimeout(()=>{
          resolve({id})
        })
      })
    }

    function getPost(userId){
      return new Promise(()=>{
        setTimeout(()=>{
          console.log(`fetching post ${userId}`)
          resolve([{}])
        })
      })
    }

    function getComment(postId){
      return new Promise(()=>{
        setTimeout(()=>{
          console.log(`fetching post ${postId}`)
          resolve([{}])
        })
      })
    }

    getUser()
    .then(user=>{
      return getPost(user.id)
    })
    .then(posts=>{
      console.log("",posts)
      return getComment(posts[0].id)
    })
    .then(comments=>{
      console.log("",comments)
      return 
    })

    async function fetchData(){
      try{
        user=await getUser();
        console.log("user fetched",user.id)
        posts= await getPost();
        console.log("",posts[0].id);
        comments=await getComment()
      }
      catch{
          
      }
    }