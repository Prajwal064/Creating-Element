// let btn = document.querySelector("button");

const { createElement } = require("react");

// btn.addEventListener("click", function() {
//     let h1 = document.createElement("h1");
//   h1.innerHTML = "hello from js"
//   console.log(h1);
  
    
// })

// let h1 = document.createElement("h1");
// h1.innerHTML = "hello from js"

// let main  = document.querySelector("main")
// console.log(main);

// // main.appendChild(h1)


let btn = document.querySelector("button");

let main = document.querySelector("main")

btn.addEventListener("click", function(){
    let x = Math.random() * 100;
    let y = Math.random() * 100;
    let r = Math.random() * 360;
 let c1 = Math.floor(Math.random() * 256)
 let c2 = Math.floor(Math.random() * 256)
 let c3 = Math.floor(Math.random() * 256)
let div = document.createElement("div")
div.style.height = "50px";
div.style.width = "50px";
div.style.position = "absolute";
div.style.left = x+"%"
div.style.top = y+"%"
div.style.rotate= r+"deg"
div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
main.appendChild(div)
console.log(div);

})

// let arr = ["My name is prajwal", "I'm the student of BIT 5th sem stuudent", "I read in a Lincoln university college", "I'm learning JavaScript", "I'm the beginner in JS", "I don't know how to code", "I'm the DumbAss student from my class"]

// btn.addEventListener("click", ()=>{
//     // let h1 = document.createElement('h1')

//     let a = Math.floor(Math.random()*arr.length);
//     console.log(a);
//     console.log(arr[a])
//     // h1.innerHTML = arr[a]
//     // h1.style.position = "absolute"
//     // main.appendChild(h1)

// })

