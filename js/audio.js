// ===== AUDIO PLAYER =====
// Based on the video "Build a Music Player | Vanilla JavaScript"

const audioPlayer = document.querySelector(".audio-player");

// Only run when there is an audio player on this page
if (audioPlayer) {
    const audio = audioPlayer.querySelector("audio");
    const playButton = audioPlayer.querySelector(".audio-button");
    const progressBar = audioPlayer.querySelector(".audio-bar");
    const progress = audioPlayer.querySelector(".audio-progress");
    const timeText = audioPlayer.querySelector(".audio-time");

    // Play the story
    function playStory() {
        audioPlayer.classList.add("playing");
        audio.play();
    }

    // Pause the story
    function pauseStory() {
        audioPlayer.classList.remove("playing");
        audio.pause();
    }

    // Turn seconds into a time like 1:05
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        let rest = Math.floor(seconds % 60);

        // Add a 0 in front when it is less than 10, so 5 becomes 05
        if (rest < 10) {
            rest = "0" + rest;
        }

        return minutes + ":" + rest;
    }

    // Make the red bar grow and show the time while playing
    function updateProgress() {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = progressPercent + "%";
        timeText.textContent = formatTime(audio.currentTime);
    }

    // Jump to a part of the story when you click on the bar
    function setProgress(event) {
        const width = progressBar.clientWidth;
        const clickX = event.offsetX;
        audio.currentTime = (clickX / width) * audio.duration;
    }

    // Play or pause when you click the button
    playButton.addEventListener("click", function () {
        const isPlaying = audioPlayer.classList.contains("playing");

        if (isPlaying) {
            pauseStory();
        } else {
            playStory();
        }
    });

    // Show the length of the story
    function showLength() {
        timeText.textContent = formatTime(audio.duration);
    }

    // When the story is loaded, or right away if it is already loaded
    audio.addEventListener("loadedmetadata", showLength);

    if (audio.duration) {
        showLength();
    }

    // Update the bar while playing
    audio.addEventListener("timeupdate", updateProgress);

    // Click on the bar
    progressBar.addEventListener("click", setProgress);

    // Go back to the start when the story is finished
    audio.addEventListener("ended", function () {
        pauseStory();
        progress.style.width = "0%";
        timeText.textContent = formatTime(audio.duration);
    });
}
