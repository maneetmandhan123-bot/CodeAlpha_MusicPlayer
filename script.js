
const audio = document.getElementById("audio");

const playButton = document.getElementById("play");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

const songTitle = document.getElementById("song-title");
const artistName = document.getElementById("artist-name");
const coverImage = document.getElementById("cover-image");

const progress = document.getElementById("progress");
const currentTimeDisplay = document.getElementById("current-time");
const durationDisplay = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

const songs = [
    {
        title: "All the Stars",
        artist: "Kendrick Lamar & SZA",
        src: "Songs/Song1.mp3",
        cover: "images/cover1.jpg"
    },
    {
        title: "Little Bit More",
        artist: "Suriel Hess",
        src: "Songs/Song2.mp3",
        cover: "images/cover2.jpg"
    },
    {
        title: "Congratulations",
        artist: "Post Malone",
        src: "Songs/Song3.mp3",
        cover: "images/cover3.jpg"
    }
];

let currentSongIndex = 0;

function loadSong(index) {
    const song = songs[index];

    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    coverImage.src = song.cover;

    audio.src = song.src;
    audio.load();

    progress.value = 0;
    currentTimeDisplay.textContent = "0:00";
    durationDisplay.textContent = "0:00";

    updatePlaylist();
}

function playSong() {
    audio.play().catch(() => {
        playButton.textContent = "▶";
    });
}

function pauseSong() {
    audio.pause();
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;

    loadSong(currentSongIndex);
    playSong();
}

function previousSong() {
    currentSongIndex =
        (currentSongIndex - 1 + songs.length) % songs.length;

    loadSong(currentSongIndex);
    playSong();
}

function togglePlay() {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
}

function formatTime(time) {
    if (!Number.isFinite(time)) {
        return "0:00";
    }

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return minutes + ":" + seconds.toString().padStart(2, "0");
}

function updateProgress() {
    if (!Number.isFinite(audio.duration)) return;

    progress.value = (audio.currentTime / audio.duration) * 100;

    currentTimeDisplay.textContent = formatTime(audio.currentTime);
    durationDisplay.textContent = formatTime(audio.duration);
}

function changeProgress() {
    if (!Number.isFinite(audio.duration)) return;

    audio.currentTime = (progress.value / 100) * audio.duration;
}

function changeVolume() {
    audio.volume = Number(volume.value);
}

function updatePlaylist() {
    playlist.innerHTML = "";

    songs.forEach((song, index) => {
        const li = document.createElement("li");

        li.textContent = song.title;

        if (index === currentSongIndex) {
            li.classList.add("active");
        }

        li.addEventListener("click", () => {
            currentSongIndex = index;

            loadSong(currentSongIndex);
            playSong();
        });

        playlist.appendChild(li);
    });
}

playButton.addEventListener("click", togglePlay);

nextButton.addEventListener("click", nextSong);

previousButton.addEventListener("click", previousSong);

progress.addEventListener("input", changeProgress);

volume.addEventListener("input", changeVolume);

audio.addEventListener("timeupdate", updateProgress);

audio.addEventListener("loadedmetadata", updateProgress);

audio.addEventListener("ended", nextSong);

audio.addEventListener("play", () => {
    playButton.textContent = "⏸";
});

audio.addEventListener("pause", () => {
    playButton.textContent = "▶";
});

loadSong(currentSongIndex);

changeVolume();