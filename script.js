const range = document.getElementById("vztah");
const rangeValue = document.getElementById("rangeValue");

if (range) {
    rangeValue.textContent = range.value;
    range.addEventListener("input", () => {
        rangeValue.textContent = range.value;
    });
}

const form = document.getElementById("form");

if (form) {
    form.addEventListener("submit", (e) => {
        const email1 = document.getElementById("email1").value;
        const email2 = document.getElementById("email2").value;
        const warning = document.getElementById("warning");

        if (email1 !== email2) {
            e.preventDefault();
            warning.textContent = "Emaily se neshodují!";
        } else {
            warning.textContent = "";
        }
    });
}