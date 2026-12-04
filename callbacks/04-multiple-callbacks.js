// Exercise 4 – Asynchronous callback using setTimeout()
// Goal: Understand how callbacks work when an operation takes time to complete.

const users = [
    { id: 1, name: "Ashwini" },
    { id: 2, name: "Divya" }
    { id: 2, name: "Harshada" }
];

function displayUsers(){
setTimeout(()=>{
  users.forEach((user,index)=>{
    console.log(user.name)
  })
},1000)
}

function createUser(newData,callback){
 setTimeout(()=>{
    users.push(newData)
    callback()
 },2000)
}

createUser({ id: 3, name: "Atharva" },displayUsers)
