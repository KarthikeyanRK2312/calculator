const resultBox = document.getElementById("result");

const display = document.getElementById("display");

function resizeText() {
    const length = display.value.length;

    if (length <= 14) {
      display.style.fontSize = "3.5rem";
    } else if (length <= 19) {
      display.style.fontSize = "2.5rem";
    } else if (length <= 32) {
      display.style.fontSize = "1.5rem";
    } else {
      display.style.fontSize = "1.3rem";
    }
}
  
function appendToDisplay(input){
    display.value += input;

    resizeText();
}

function percent() {
    const display = document.getElementById("display");
    let exp = display.value;
  
    // Find last operator
    const match = exp.match(/([+\-×÷])(\d+\.?\d*)$/);
  
    if (!match) {
      // Single number case: 50% → 0.5
      display.value = parseFloat(exp) / 100;
      return;
    }
  
    const operator = match[1];
    const percentValue = parseFloat(match[2]);
    const baseValue = parseFloat(
      exp.slice(0, exp.lastIndexOf(operator))
    );
  
    let result;
  
    if (operator === "+" || operator === "-") {
      result = baseValue * (percentValue / 100);
    } else {
      result = percentValue / 100;
    }
  
    display.value =
      exp.slice(0, exp.lastIndexOf(operator) + 1) + result;

    adjustFontSize();
}  

function clearAll() {
    display.value = '';
    resultBox.textContent = '';
    
    resizeText();
}

function del() {
    display.value = display.value.slice(0, -1);

    resizeText();
}

function calculate() {
    try{
        const total = eval(display.value);
        resultBox.textContent = total;
    }
    catch{
        resultBox.textContent = "Error";
    }
}

// ✅ KEYBOARD SUPPORT
document.addEventListener("keydown", (e) => {
const key = e.key;

// Allow numbers
if (key >= "0" && key <= "9") {
    appendToDisplay(key);
    return;
}

// Decimal
if (key === ".") {
    appendToDisplay(".");
    return;
}

// Operators
if (["+", "-", "*", "/"].includes(key)) {
    appendToDisplay(key);
    return;
}

if (["%"].includes(key)) {
    percent(key);
    return;
}

// Backspace
if (key === "Backspace") {
    del();
    e.preventDefault();
    return;
}

// Clear
if (key === "Escape") {
    clearAll();
    return;
}

// Enter / Equals
if (key === "Enter" || key === "=") {
    calculate();
    e.preventDefault();
}
});

// Auto focus display on load
window.onload = () => display.focus();