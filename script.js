const listItems = document.querySelectorAll(".item")
const form = document.querySelector(".form")
const input = document.querySelector(".input")
const list = document.querySelector(".list")
const resetBtn = document.getElementById("reset-button")

list.addEventListener("click", function (event) {
    const targetElement = event.target
    if (targetElement.classList.contains("item")) {
        targetElement.classList.toggle("done")
    }
})

form.addEventListener("submit", function(event){
    event.preventDefault()

    const text = input.value
    input.value = ""
    const listItem = document.createElement("li")

    listItem.textContent = text
    listItem.classList.add("item")
    list.append(listItem)
})

resetBtn.addEventListener("click", function () {
    setTimeout(function () {
        const listItems = document.querySelectorAll(".item")
    for (let i = 0; i < listItems.length; i++) {
    listItems[i].classList.remove("done")
    }
    }, 3000)

})