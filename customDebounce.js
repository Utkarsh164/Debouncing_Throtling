let btn = document.querySelector(".increment_btn");
let pressedDisplay = document.querySelector(".increment_pressed");
let countDisplay = document.querySelector(".increment_count");

let pressCount = 0;
let triggerCount = 0;

const myDebounce = (cb, time) => {
  let timer;
  return function (...args) {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      cb(...args);
    }, time);
  };
};

const debouncedCount = myDebounce((val) => {
  console.log(val);
  countDisplay.innerHTML = ++triggerCount;
}, 800);
btn.addEventListener("click", () => {
  pressedDisplay.innerHTML = ++pressCount;
  debouncedCount("Print ho gaya");
});
