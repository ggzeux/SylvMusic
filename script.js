// Rotating hero word
const words = ["ad-free", "lossless", "in sync", "yours"];
const rot = document.getElementById("rotator");
let w = 0;
setInterval(() => {
  rot.classList.add("out");
  setTimeout(() => { w = (w + 1) % words.length; rot.textContent = words[w]; rot.classList.remove("out"); }, 350);
}, 2400);

// Player: play/pause, progress bar, lyrics synced to the song
const audio = document.getElementById("audio");
const btn = document.getElementById("play");
const bar = document.getElementById("bar");
const fill = document.getElementById("fill");
const lines = [...document.querySelectorAll("#lyrics li")];

const highlight = (t) => {
  let cur = 0;
  lines.forEach((li, i) => { if (t >= +li.dataset.t) cur = i; });
  lines.forEach((li, i) => li.classList.toggle("on", i === cur));
};
highlight(0);

btn.addEventListener("click", () => {
  audio.paused ? audio.play().catch(() => alertMissing()) : audio.pause();
});
audio.addEventListener("play", () => { btn.textContent = "❚❚"; btn.setAttribute("aria-label", "Pause"); });
audio.addEventListener("pause", () => { btn.textContent = "▶"; btn.setAttribute("aria-label", "Play"); });
audio.addEventListener("timeupdate", () => {
  fill.style.width = (audio.currentTime / audio.duration) * 100 + "%";
  highlight(audio.currentTime);
});
// Tap the bar or a lyric line to jump there
bar.addEventListener("click", (e) => {
  if (audio.duration) audio.currentTime = (e.offsetX / bar.clientWidth) * audio.duration;
});
lines.forEach((li) => li.addEventListener("click", () => { audio.currentTime = +li.dataset.t; audio.play(); }));

function alertMissing() {
  document.querySelector(".meta span").textContent = "Add assets/song.mp3 to play";
}
