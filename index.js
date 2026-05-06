// counter program

const decraseBtn = document.getElementById("decraseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const counteLabel = document.getElementById("counteLabel");

let count = 0;

increaseBtn.onclick = function () {
  count++;
  counteLabel.textContent = count;
};
resetBtn.onclick = function () {
  count = 0;
  counteLabel.textContent = count;
};
decraseBtn.onclick = function () {
  count--;
  counteLabel.textContent = count;
};
