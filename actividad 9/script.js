function login() {
  let usuario = document.getElementById("usuario").value;
  let clave = document.getElementById("clave").value;

  if (usuario === "alumno" && clave === "2025") {
    document.getElementById("login").classList.add("oculto");
    document.getElementById("contenido").classList.remove("oculto");
  } else {
    alert("Acceso denegado ⚠️");
  }
}

function mostrar(id) {
  document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

let display = null;
let current = "";
let operator = "";
let previous = "";

window.onload = () => {
  display = document.getElementById("display");
  document.addEventListener("keydown", handleKeyboard);
};

function appendNum(num) {
  if (current.length < 15) {
    current += num;
    updateDisplay();
  }
}

function appendOp(op) {
  if (current === "") return;
  if (previous !== "") calculate();
  operator = op;
  previous = current;
  current = "";
}

function updateDisplay() {
  display.innerText = current || previous || "0";
}

function clearDisplay() {
  current = "";
  previous = "";
  operator = "";
  display.innerText = "0";
}

function toggleSign() {
  if (current) current = (parseFloat(current) * -1).toString();
  updateDisplay();
}

function percent() {
  if (current) current = (parseFloat(current) / 100).toString();
  updateDisplay();
}

function calculate() {
  let result;
  let a = parseFloat(previous);
  let b = parseFloat(current);
  if (isNaN(a) || isNaN(b)) return;

  switch (operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/': result = b !== 0 ? a / b : "Error"; break;
  }

  current = result.toString();
  operator = "";
  previous = "";
  updateDisplay();
}

function handleKeyboard(e) {
  const key = e.key;

  if (!isNaN(key)) appendNum(key);
  else if (key === ".") appendNum(".");
  else if (key === "+" || key === "-" || key === "*" || key === "/") appendOp(key);
  else if (key === "Enter" || key === "=") calculate();
  else if (key === "Backspace") current = current.slice(0, -1), updateDisplay();
  else if (key === "Escape") clearDisplay();
}

function cerrarSesion() {
  document.getElementById("contenido").classList.add("oculto");
  document.getElementById("login").classList.remove("oculto");
  document.getElementById("usuario").value = "";
  document.getElementById("clave").value = "";
}
