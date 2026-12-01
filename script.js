// JAVASCRIPT //

let btn = document.getElementById("task-btn");
let input = document.getElementById("user-value");
let ul = document.getElementById("cart");


btn.addEventListener("click" , function () {

    let items = document.createElement("li");
    items.innerText = input.value;

    let inputStorage = localStorage.setItem("User Value:" , input.value);

    input.value = "";

    let cross = document.createElement("i");
    cross.classList.add("fa-solid", "fa-trash");

    cross.style.cursor = "pointer"

    cross.addEventListener("click" , function () {

        items.remove();

        localStorage.removeItem("User Value:");

    });

    items.appendChild(cross);
    ul.appendChild(items);

});