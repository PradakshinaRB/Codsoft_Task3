const display = document.getElementById("display");

function appendValue(value) {
  if (value === '±') {
    if (display.value) {
      display.value = String(-parseFloat(display.value));
    }
  } else if (value === '%') {
    if (display.value) {
      display.value = String(parseFloat(display.value) / 100);
    }
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = '';
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}
