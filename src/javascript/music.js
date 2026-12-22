const toggle = document.querySelector("#toggle-music");

const music = new Audio("public/sounds/Intra-Neural.mp3");
music.loop = true;

toggle.addEventListener("change", () => {
  if (toggle.checked) {
    music.play();
  } else {
    music.pause();
  }
});
