const display = document.getElementById("display");
let current = "";

function updateDisplay() {
  display.textContent = current || "0";
}

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "RESET") {
      current = "";
    } 
    else if (value === "DEL") {
      current = current.slice(0, -1);
    } 
    else if (value === "=") {
      try {
        current = eval(
          current.replace("×", "*").replace("÷", "/")
        ).toString();
      } catch {
        current = "Error";
      }
    } 
    else {
      current += value;
    }

    updateDisplay();
  });
});

// 🎹 Keyboard Support
document.addEventListener("keydown", e => {
  if ("0123456789+-*/.".includes(e.key)) {
    current += e.key;
  } else if (e.key === "Enter") {
    current = eval(current).toString();
  } else if (e.key === "Backspace") {
    current = current.slice(0, -1);
  }
  updateDisplay();
});
