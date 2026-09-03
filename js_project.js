let tabButton = document.querySelectorAll(".project-tab-menu>li")
let tabContents = document.querySelectorAll(".project-type-list>div")
let tabCircle = document.querySelectorAll(".tab-circle>span")

tabButton.forEach((tab,id)=> {
    tab.addEventListener("click",() =>{
        tabButton.forEach(item => {
            item.classList.remove("active");
        })
        tab.classList.add("active");

        tabContents.forEach(content =>{
            content.classList.remove("active");
        })
        tabContents[id].classList.add("active");

        tabCircle.forEach(circle => {
            circle.classList.remove("active");
        })
        tabCircle[id].classList.add("active");
    })
})