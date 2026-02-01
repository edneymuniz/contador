let count = 0;

const value = document.getElementById("value");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

function updateValue() {
  value.textContent = count;
}

function increase() {
  count++;
  updateValue();
}

function decrease() {
  count--;
  updateValue();
}

function reset() {
  count = 0;
  updateValue();
}

increaseBtn.addEventListener("click", increase);
decreaseBtn.addEventListener("click", decrease);
resetBtn.addEventListener("click", reset);
