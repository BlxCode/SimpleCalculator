let elements = document.querySelectorAll(".buttons");
let screen = document.querySelector("#screenText");
let currentInput = "";
let currentEval = "";
let buttons = {}
elements.forEach((element) => {
  buttons[element.id] = element;

});

function updateScreen() {
 screen.innerHTML = currentInput;
}

buttons["buttonAC"].addEventListener("click", () => {
  currentInput = "0";
  updateScreen();

});


buttons["buttonC"].addEventListener("click", () => {
      currentInput = "0";

updateScreen();
});

buttons["buttonOFF"].addEventListener("click", () => {
      currentInput = "";
updateScreen();

});


for (let i = 0; i < 10; i++) {
  buttons[`button${i}`].addEventListener("click", () => {
    if(currentInput.length >= 15) {
      return;
    }
    if (currentInput === "0") {
      currentInput = `${i}`;
    } else {
      currentInput += `${i}`;
    }
    updateScreen();
  });
}

