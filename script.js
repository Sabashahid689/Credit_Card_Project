const card = document.getElementById("card");

const numberInput = document.getElementById("input-number");
const nameInput = document.getElementById("input-name");
const expiryInput = document.getElementById("input-expiry");
const cvvInput = document.getElementById("input-cvv");

numberInput.addEventListener("input", () => {
  let value = numberInput.value.replace(/\D/g, "").substring(0,16);
  value = value.replace(/(.{4})/g, "$1 ").trim();
  numberInput.value = value;
  document.getElementById("card-number").textContent = value || "#### #### #### ####";
});

nameInput.addEventListener("input", () => {
  document.getElementById("card-name").textContent = nameInput.value.toUpperCase() || "YOUR NAME";
});

expiryInput.addEventListener("input", () => {
  document.getElementById("card-expiry").textContent = expiryInput.value || "MM/YY";
});

cvvInput.addEventListener("focus", () => {
  card.style.transform = "rotateY(180deg)";
});

cvvInput.addEventListener("blur", () => {
  card.style.transform = "rotateY(0deg)";
});

cvvInput.addEventListener("input", () => {
  document.getElementById("card-cvv").textContent = cvvInput.value || "###";
});

/* Luhn Algorithm (real card validation logic) */
function luhnCheck(num) {
  let arr = (num + '')
    .split('')
    .reverse()
    .map(x => parseInt(x));
  let sum = arr.reduce((acc, val, i) => {
    if (i % 2) {
      val *= 2;
      if (val > 9) val -= 9;
    }
    return acc + val;
  }, 0);
  return sum % 10 === 0;
}
