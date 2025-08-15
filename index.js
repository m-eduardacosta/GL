
document.addEventListener("DOMContentLoaded", () => {
    const boxSearch = document.getElementById("box-search");
    const btnSearch = document.getElementById("btn-search");
    const btnClose = document.getElementById("btn-close");

    btnSearch.addEventListener("click", () => {
        boxSearch.classList.add("open");
        boxSearch.querySelector("input").focus();
    });

    btnClose.addEventListener("click", () => {
        boxSearch.classList.remove("open");
        boxSearch.querySelector("input").value = "";
    });
});
