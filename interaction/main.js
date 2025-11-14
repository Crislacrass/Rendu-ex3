let burger = document.getElementById("burger");
let menu = document.getElementById("menu");

burger.addEventListener("click", function() {
    menu.classList.toggle("open");
});