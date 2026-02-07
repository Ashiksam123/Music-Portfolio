const songs = {
    song1: {
        file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        title: "Album One - Track 1",
        lyrics: "Sample lyrics for song one. Replace with real lyrics..."
    },
    song2: {
        file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        title: "Album Two - Track 1",
        lyrics: "Sample lyrics for song two. Replace with real lyrics..."
    }
};

function playSong(songKey) {
    const player = document.getElementById("audioPlayer");
    const source = document.getElementById("audioSource");

    source.src = songs[songKey].file;
    player.load();
    player.play();

    document.getElementById("lyricsTitle").innerText = songs[songKey].title;
    document.getElementById("lyricsText").innerText = songs[songKey].lyrics;
}
