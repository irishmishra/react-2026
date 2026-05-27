import age from "./import.js"


 let btn = document.querySelector("#btn");
 btn.addEventListener("click",getOutPut);
function getOutPut(){
   let myAge = age(2005);
   alert(`My age is ${myAge}`)
}
window.getOutPut = getOutPut;