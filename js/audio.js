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
    const waves = audioPlayer.querySelector(".audio-waves");
    const timeText = audioPlayer.querySelector(".audio-time");


    // make 40 litle waves
    for (let i = 0; i < 40; i++) {
        const wave = document.createElement("span");
        waves.appendChild(wave);
    }

    const allWaves = waves.querySelectorAll("span");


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

    // make the waves red while playing and show the time
    function colorWaves() {
        const part = audio.currentTime / audio.duration;
        const redWaves = Math.floor(part * allWaves.length);

        allWaves.forEach(function (wave, number) {
            if (number < redWaves) {
                wave.classList.add("played");
            } else {
                wave.classList.remove("played");
            }
        });

        timeText.textContent = formatTime(audio.currentTime);
    }

    // jump to a part of teh story when you click on the bar
    function jumpToClick(event) {
        const box = waves.getBoundingClientRect();
        const clickX = event.clientX - box.left;
        audio.currentTime = (clickX / box.width) * audio.duration;
        colorWaves();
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
    audio.addEventListener("timeupdate", colorWaves);

    // click on the bar to jump
    waves.addEventListener("click", jumpToClick);

    // go back to the start when the story is finished
    audio.addEventListener("ended", function () {
        pauseStory();
        allWaves.forEach(function (wave) {
            wave.classList.remove("played");
        });
        showLength();
    });


    // ----- 4 Start -----

    // teh story can already be loaded before this script runs
    if (audio.duration) {
        showLength();
    }
}
