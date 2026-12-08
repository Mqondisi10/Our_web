const heartLayer = document.getElementById("heartLayer");
const audio = document.getElementById("ourSong");
const playButton = document.getElementById("playButton");
const playIcon = document.getElementById("playIcon");
const musicStatus = document.getElementById("musicStatus");

function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.35 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${12 + Math.random() * 22}px`;
  heart.style.animationDuration = `${7 + Math.random() * 7}s`;
  heartLayer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}
setInterval(makeHeart, 650);

playButton.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      playIcon.textContent = "Ⅱ";
      musicStatus.textContent = "Playing our song ❤️";
    } catch (error) {
      musicStatus.textContent = "Add your MP3 file named song.mp3 to this folder, then refresh the page.";
    }
  } else {
    audio.pause();
    playIcon.textContent = "▶";
    musicStatus.textContent = "Paused — press play whenever you miss me.";
  }
});
audio.addEventListener("ended", () => {
  playIcon.textContent = "▶";
  musicStatus.textContent = "That one is for you, Mariam. ❤️";
});
