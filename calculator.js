// Add value to the display
function dis(val) {
  var display = document.getElementById("result");
  display.value = display.value + val;
}

// Evaluate the expression
function solve() {
  var display = document.getElementById("result");
  var expr = display.value;

  if (expr === "") {
    return;
  }

  try {
    var result = math.evaluate(expr);
    display.value = result;
  } catch (e) {
    display.value = "Error";
  }
}

// Clear the display
function clr() {
  var display = document.getElementById("result");
  display.value = "";
}

// Change color of the result text
function changeResultColor(color) {
  var display = document.getElementById("result");
  display.style.color = color;
}

// Keyboard support
document.addEventListener("keydown", function (event) {
  var key = event.key;

  // Numbers and basic operators
  if ("0123456789.+-*/%".indexOf(key) !== -1) {
    dis(key);
  }

  // Enter to solve
  if (key === "Enter") {
    event.preventDefault();
    solve();
  }

  // Escape to clear
  if (key === "Escape") {
    clr();
  }
});