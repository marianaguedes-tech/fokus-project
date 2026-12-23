const toggle = document.querySelector("#toggle-music");

const music = new Audio("public/sounds/Luna Rise, Part One.mp3");
music.loop = true;

toggle.addEventListener("change", () => {
  if (toggle.checked) {
    music.play();
  } else {
    music.pause();
  }
});

