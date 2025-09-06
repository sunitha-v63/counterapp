const countEl = document.getElementById("count");
const messageEl = document.getElementById("message");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
let count = 0;
function updateDisplay() {
  countEl.textContent = count;

  if (count < 0) {
    messageEl.textContent = "Low Count";
    messageEl.style.color = "#ef4444";
  } else if (count > 10) {
    messageEl.textContent = "High Count";
    messageEl.style.color = "#16a34a";
  } else {
    messageEl.textContent = "";
  }
}
increaseBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});
decreaseBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
updateDisplay();
