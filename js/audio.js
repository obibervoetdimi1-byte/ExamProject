// --------------------------------
// AUDIO PLAYER
// plays teh audio story of a place
// used on the 3 place pagges
// based on the video Build a Music Player Vanilla JavaScript
// --------------------------------


// ----- 1 Elements -----

const audioPlayer = document.querySelector(".audio-player");

// only run when there is an audio player on this page
if (audioPlayer) {
    const audio = audioPlayer.querySelector("audio");
    const playButton = audioPlayer.querySelector(".audio-button");
    const progressBar = audioPlayer.querySelector(".audio-bar");
    const progress = audioPlayer.querySelector(".audio-progress");
    const timeText = audioPlayer.querySelector(".audio-time");


    // ----- 2 Functions -----

    // play the story
    function playStory() {
        audioPlayer.classList.add("playing");
        audio.play();
    }

    // pause the story
    function pauseStory() {
        audioPlayer.classList.remove("playing");
        audio.pause();
    }

    // turn seconds into a time like 1 05
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        let rest = Math.floor(seconds % 60);

        // add a 0 in front when it is less than 10 so 5 becomes 05
        if (rest < 10) {
            rest = "0" + rest;
        }

        return minutes + ":" + rest;
    }

    // show the length of the story
    function showLength() {
        timeText.textContent = formatTime(audio.duration);
    }

    // make the red bar grow and show the time while playing
    function updateProgress() {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = progressPercent + "%";
        timeText.textContent = formatTime(audio.currentTime);
    }

    // jump to a part of teh story when you click on the bar
    function setProgress(event) {
        const width = progressBar.clientWidth;
        const clickX = event.offsetX;
        audio.currentTime = (clickX / width) * audio.duration;
    }


    // ----- 3 Events -----

    // play or pause when you click the buton
    playButton.addEventListener("click", function () {
        const isPlaying = audioPlayer.classList.contains("playing");

        if (isPlaying) {
            pauseStory();
        } else {
            playStory();
        }
    });

    // show the length when the story is loaded
    audio.addEventListener("loadedmetadata", showLength);

    // update the bar while playing
    audio.addEventListener("timeupdate", updateProgress);

    // click on the bar to jump
    progressBar.addEventListener("click", setProgress);

    // go back to the start when the story is finished
    audio.addEventListener("ended", function () {
        pauseStory();
        progress.style.width = "0%";
        showLength();
    });


    // ----- 4 Start -----

    // teh story can already be loaded before this script runs
    if (audio.duration) {
        showLength();
    }
}
