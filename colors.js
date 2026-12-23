let currentHue = 0;

function changeBackgroundColor() {
  currentHue = (currentHue + 1 + Math.floor(Math.random() * 359)) % 360;
  document.documentElement.style.setProperty("--games-background", `hsl(${currentHue} 65% 24%)`);
}

document.querySelector("#game-random-colors .mini-game__button")
  .addEventListener("click", changeBackgroundColor);
