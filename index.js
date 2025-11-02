const form = document.addItem     
console.log(addItem)

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const addedItem = form.title.value
    form.title.value = ""
    
    const listEl = document.createElement("li")
    listEl.textContent = addedItem + " "
    document.getElementById("list").appendChild(listEl)
    

    const button = document.createElement("button")
    button.textContent = "X"
    listEl.append(button)

    button.addEventListener("click", () => listEl.remove())
})