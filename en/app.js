// START. Only edit the code inside the three functions.
let count = 0;

function plus() {
  count = count + 1; // 1. Change 1 to 2
  show();
}

function minus() {
  // 2. Subtract 1 and show the number
}

function resetCount() {
  // 3. Set the number to 0 and show it
}

// Already done: show() displays the number on screen.
function show() {
  document.getElementById("value").textContent = count;
}
