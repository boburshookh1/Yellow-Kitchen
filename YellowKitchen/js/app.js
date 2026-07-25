const menuBtn = document.querySelector(".menu__btn");
const closeBtn = document.querySelector(".close__btn");
const sidebar = document.querySelector(".sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
});

    



