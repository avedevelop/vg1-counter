// START. Endre bare koden inni de tre funksjonene.
let count = 0;

function plus() {
  count = count + 1; // 1. Bytt 1 til 2
  show();
}

function minus() {
  // 2. Trekk fra 1 og vis tallet
}

function resetCount() {
  // 3. Sett tallet til 0 og vis det
}

// Ferdig: show() viser tallet på skjermen.
function show() {
  document.getElementById("value").textContent = count;
}
