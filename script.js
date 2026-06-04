let display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let result = Function("return " + display.value)();
    display.value = result;
  } catch (e) {
    display.value = "Error";
  }
}