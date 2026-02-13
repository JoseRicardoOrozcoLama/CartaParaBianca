const envelope = document.getElementById("envelope");
const container = document.getElementById("container");
const display = document.getElementById("display");
const music = document.getElementById("music");

envelope.addEventListener("click", () => {
  envelope.classList.add("open");

  setTimeout(() => {
    container.style.display = "none";
    display.classList.add("show");
    music.play();
  }, 800);
});
