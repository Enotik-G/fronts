function changeBackgroundColor() {
  const hue = Math.floor(Math.random() * 360);
  document.documentElement.style.setProperty("--games-background", `hsl(${hue} 65% 24%)`);
}

document.querySelector("#game-random-colors .mini-game__button")
  .addEventListener("click", changeBackgroundColor);
