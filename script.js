const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentValue = "";

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        let value = this.textContent;

        if (value === "C") {
            currentValue = "";
            display.value = "";
        }
        else if (value === "=") {
            try {
                currentValue = eval(currentValue);
                display.value = currentValue;
            } catch {
                display.value = "Error";
                currentValue = "";
            }
        }
        else {
            currentValue += value;
            display.value = currentValue;
        }
    });
}
