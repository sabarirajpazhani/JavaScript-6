const data = {
    name:"sabari",
    role:"dev"
};
localStorage.setItem("user",JSON.stringify(data));
const keyData = JSON.parse(localStorage.getItem("user"));
console.log(keyData.name)
console.log(localStorage.length);
console.log(localStorage.key(0));


window.addEventListener("storage",(e)=>{
    console.log(e.key);
    console.log("Old Value:", e.oldValue);
  console.log("New Value:", e.newValue);
})

