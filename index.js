let elements = document.querySelectorAll(".buttons");
let screen = document.querySelector("#screenText");
let currentInput = "";
let currentEval = "";
let buttons = {};
elements.forEach((element) => {
  buttons[element.id] = element;
});

function updateScreen() {
  screen.innerHTML = currentInput;
}

buttons["buttonAC"].addEventListener("click", () => {
  currentInput = "0";
  currentEval = "";
  updateScreen();
});

buttons["buttonC"].addEventListener("click", () => {
  currentInput = "0";
    currentEval = "";
  updateScreen();
});

buttons["buttonOFF"].addEventListener("click", () => {
  currentInput = "";
  currentEval = "";
  updateScreen();
});

for (let i = 0; i < 10; i++) {
  buttons[`button${i}`].addEventListener("click", () => {
    // rem0ve operations
    currentInput = currentInput.replace("+", "");
    currentInput = currentInput.replace("-", "");
    currentInput = currentInput.replace("×", "");
    currentInput = currentInput.replace("÷", "");
    if (currentInput.length >= 14) {
      return;
    }
    if (currentInput === "0") {
      currentInput = `${i}`;
      currentEval += i;
    } else {
      currentInput += `${i}`;
      currentEval += i;
    }
    updateScreen();
  });
}

buttons["button+"].addEventListener("click", () => {
  if (currentInput == "+") {
    return;
  }
  currentInput = "+";
  currentEval += "+";
  updateScreen();
});

buttons["button-"].addEventListener("click", () => {
  if (currentInput == "-") {
    return;
  }
  currentInput = "-";
  currentEval += "-";
  updateScreen();
});

buttons["button×"].addEventListener("click", () => {
  if (currentInput == "×") {
    return;
  }
  currentInput = "×";
  currentEval += "*";
  updateScreen();
});

buttons["button÷"].addEventListener("click", () => {
  if (currentInput == "÷") {
    return;
  }
  currentInput = "÷";
  currentEval += "/";
  updateScreen();
});

buttons["button="].addEventListener("click", () => {
  try {
    let result = eval(currentEval);
    currentInput = result.toString();
    currentEval = result.toString();
    updateScreen();
  } catch (error) {
    currentInput = "Error";
    currentEval = "";
    updateScreen();
  }
});