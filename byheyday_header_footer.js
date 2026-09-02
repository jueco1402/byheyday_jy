let bgHam = document.querySelector(".ham");
let menu = document.querySelector("nav");
bgHam.addEventListener("click",()=>{
    menu.classList.add("active");
})

let closeBtn = document.querySelector(".hamClose");
closeBtn.addEventListener("click",()=>{
    menu.classList.remove("active");
})