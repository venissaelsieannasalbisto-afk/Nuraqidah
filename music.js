
/* ==========================================
ABBY'S MAGICAL DREAMY PLAYLIST ♡
AURORA + SPARKS + PASTEL POLAROID
========================================== */

/* SONG LIST */

const songs = [
{
title: "Cigarettes Smoke ",
artist: "Olivia Rodrigo",
file: "Olivia Rodrigo - cigarette smoke.mp3",

},
{
title: "Expectations",
artist: "Olivia Rodrigo",
file: "Olivia Rodrigo - expectations.mp3",

},
{
title: "Ain't in LA",
artist: "Adele",
file: "ADÉLA - Aint In LA.mp3",

}
];


/* MUSIC PLAYER ELEMENTS */

const audio = document.getElementById("musicAudio");

const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const songMood = document.getElementById("songMood");

const playPause = document.getElementById("playPause");
const previousSong = document.getElementById("previousSong");
const nextSong = document.getElementById("nextSong");

const progress = document.getElementById("songProgress");
const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("songDuration");

const disc = document.getElementById("magicDisc");

let songIndex = 0;


/* LOAD SONG */

function loadSong(index) {

songIndex = (index + songs.length) % songs.length;

const song = songs[songIndex];

audio.src = song.file;

songTitle.textContent = song.title;
songArtist.textContent = song.artist;
songMood.textContent = song.mood;

progress.value = 0;
currentTimeText.textContent = "0:00";
durationText.textContent = "0:00";
}


/* PLAY MUSIC */

async function playMusic() {

try {
await audio.play();
} catch (error) {

console.error("Music error:", error);

if (error.name !== "AbortError") {
alert(
"Cannot play this song.\n\n" +
"Please check the MP3 filename:\n" +
songs[songIndex].file
);
}
}
}


/* PAUSE MUSIC */

function pauseMusic() {
audio.pause();
}


/* PLAY / PAUSE BUTTON */

playPause.addEventListener("click", function() {

if (audio.paused) {
playMusic();
} else {
pauseMusic();
}
});


/* PREVIOUS SONG */

previousSong.addEventListener("click", function() {
changeSong(-1);
});


/* NEXT SONG */

nextSong.addEventListener("click", function() {
changeSong(1);
});


/* CHANGE SONG */

function changeSong(direction) {

const wasPlaying = !audio.paused;

audio.pause();

loadSong(songIndex + direction);

if (wasPlaying) {
playMusic();
}
}


/* AUTOMATIC NEXT SONG */

audio.addEventListener("ended", function() {
loadSong(songIndex + 1);
playMusic();
});


/* ==========================================
MAGICAL SPARKLE SYSTEM
========================================== */

const sparkleLayer = document.createElement("div");

sparkleLayer.className = "dreamy-sparkles";
sparkleLayer.setAttribute("aria-hidden", "true");

document.body.appendChild(sparkleLayer);

let sparkleTimer = null;


/* CREATE ONE SPARK */

function createMagicSpark() {

if (audio.paused) return;

const star = document.createElement("span");

star.className = "dreamy-star";

const shapes = ["✦", "✧", "⋆", "✳"];

star.textContent =
shapes[Math.floor(Math.random() * shapes.length)];

const colors = [
"#c58af4",  // Lavender
"#f4a6c8",  // Pink
"#8ecdf4",  // Baby blue
"#a8dfc4",  // Mint
"#ffd58f",  // Butter yellow
"#ffffff"   // White
];

star.style.color =
colors[Math.floor(Math.random() * colors.length)];

// Keep sparks mainly around screen edges
// so they don't cover the biography.

let x;
let y;

const side = Math.floor(Math.random() * 4);

if (side === 0) {
x = Math.random() * 17;
y = Math.random() * 100;
} else if (side === 1) {
x = 83 + Math.random() * 17;
y = Math.random() * 100;
} else if (side === 2) {
x = Math.random() * 100;
y = Math.random() * 14;
} else {
x = Math.random() * 100;
y = 86 + Math.random() * 14;
}

star.style.left = x + "%";
star.style.top = y + "%";

star.style.fontSize =
(12 + Math.random() * 15) + "px";

const duration = 1000 + Math.random() * 900;

star.style.animationDuration =
duration + "ms";

sparkleLayer.appendChild(star);

setTimeout(function() {
star.remove();
}, duration);
}


/* START SPARKLES */

function startMagicSparks() {

stopMagicSparks();

if (window.matchMedia(
"(prefers-reduced-motion: reduce)"
).matches) {
return;
}

for (let i = 0; i < 5; i++) {
createMagicSpark();
}

sparkleTimer = setInterval(function() {
createMagicSpark();
createMagicSpark();
}, 400);
}


/* STOP SPARKLES */

function stopMagicSparks() {

if (sparkleTimer !== null) {
clearInterval(sparkleTimer);
sparkleTimer = null;
}

sparkleLayer.innerHTML = "";
}


/* ==========================================
WHEN MUSIC STARTS
========================================== */

audio.addEventListener("play", function() {

playPause.innerHTML = "&#10074;&#10074;";
playPause.setAttribute("aria-label", "Pause song");

disc.classList.add("playing");

document.body.classList.add("music-playing");

startMagicSparks();
});


/* WHEN MUSIC PAUSES */

audio.addEventListener("pause", function() {

playPause.innerHTML = "&#9654;";
playPause.setAttribute("aria-label", "Play song");

disc.classList.remove("playing");

document.body.classList.remove("music-playing");

stopMagicSparks();
});


/* WHEN MUSIC ENDS */

audio.addEventListener("ended", function() {

document.body.classList.remove("music-playing");

disc.classList.remove("playing");

stopMagicSparks();
});


/* UPDATE PROGRESS */

audio.addEventListener("timeupdate", function() {

if (
Number.isFinite(audio.duration) &&
audio.duration > 0
) {
progress.value =
(audio.currentTime / audio.duration) * 100;
}

currentTimeText.textContent =
formatTime(audio.currentTime);
});


/* SONG DURATION */

audio.addEventListener("loadedmetadata", function() {

durationText.textContent =
formatTime(audio.duration);
});


/* SEEK THROUGH SONG */

progress.addEventListener("input", function() {

if (
Number.isFinite(audio.duration) &&
audio.duration > 0
) {
audio.currentTime =
(progress.value / 100) * audio.duration;
}
});


/* FORMAT TIME */

function formatTime(seconds) {

if (!Number.isFinite(seconds)) {
return "0:00";
}

const minutes = Math.floor(seconds / 60);
const remaining = Math.floor(seconds % 60);

return minutes + ":" +
String(remaining).padStart(2, "0");
}

loadSong(0);
