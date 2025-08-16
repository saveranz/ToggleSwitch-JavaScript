function toggleMode() {
  let body = document.body;
  let label = document.getElementById("toggleLabel");

  if (body.style.backgroundColor === "rgb(144, 238, 144)") { 
    body.style.backgroundColor = "white";
    body.style.color = "black";
    label.textContent = "OFF";
  } else {
    body.style.backgroundColor = "#90EE90"; 
    body.style.color = "black"; 
    label.textContent = "ON :P";
  }
}

document.getElementById("modeToggle")
  .addEventListener("change", toggleMode);
