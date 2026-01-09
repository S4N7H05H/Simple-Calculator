const display = document.getElementById("display");
const keys = document.querySelector(".keys");

keys.addEventListener("click", (e) => {
  const button = e.target;
  if (!button.matches("button")) return;

  const value = button.dataset.value;
  const action = button.dataset.action;

  if (value) {
    display.value += value;
    return;
  }

  if (action === "clear") {
    display.value = "";
    return;
  }

  if (action === "backspace") {
    display.value = display.value.slice(0, -1);
    return;
  }

  if (action === "equals") {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  }
});
