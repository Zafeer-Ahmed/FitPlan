console.log("it works!");

/*dark mode*/
const button = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

const saved = localStorage.getItem("theme") || "light";
applyTheme(saved);

button.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

/*muscle selection AI written*/
function goToMuscle(name) {
    window.location.href = "search.html?muscle=" + encodeURIComponent(name);
}

document.querySelectorAll(".muscle").forEach(function (shape) {
    shape.addEventListener("click", function () {
        goToMuscle(shape.dataset.muscle);
    });

    shape.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            goToMuscle(shape.dataset.muscle);
        }
    });
});