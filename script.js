let btn = document.querySelector(".increment_btn");
let pressedDisplay = document.querySelector(".increment_pressed");
let countDisplay = document.querySelector(".increment_count");

let pressCount = 0;
let triggerCount = 0;

const debouncedCount = _.debounce(() => {
  countDisplay.innerHTML = ++triggerCount;
}, 2000);
btn.addEventListener("click", () => {
  pressedDisplay.innerHTML = ++pressCount;
  debouncedCount();
});
