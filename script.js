const themeButton = document.querySelector("#theme-button");
const pageBody = document.querySelector("body");

themeButton.addEventListener("click", function () {
    pageBody.classList.toggle("dark-mode");

    if (pageBody.classList.contains("dark-mode")) {
        themeButton.textContent = "Switch to Light Mode";
    } else {
        themeButton.textContent = "Switch to Dark Mode";
    }
});
