let btn = document.querySelector(".increment_btn");
let pressedDisplay = document.querySelector(".increment_pressed");
let countDisplay = document.querySelector(".increment_count");

let pressCount = 0;
let triggerCount = 0;

const myThrottle = (cb, time) => {
  let last = 0;
  return function (...args) {
    const now = new Date().getTime();
    if (now - last < time) return;
    last = now;
    return cb(...args);
  };
};
const throttelCount = myThrottle(() => {
  countDisplay.innerHTML = ++triggerCount;
  console.log("Send data to backend");
}, 2000);
btn.addEventListener("click", () => {
  pressedDisplay.innerHTML = ++pressCount;
  throttelCount();
});
