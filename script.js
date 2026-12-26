
let songs = [];
let songId = 1;

const songForm = document.getElementById("songForm");
const songList = document.getElementById("songList");

songForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("songName").value.trim();
    const artist = document.getElementById("artistName").value.trim();

    if (name === "" || artist === "") {
        alert("Please enter song name and artist!");
        return;
    }

    const song = {
        id: songId++,
        name: name,
        artist: artist
    };

    songs.push(song);

    songForm.reset();
    displaySongs();
});

function displaySongs() {
    songList.innerHTML = "";

    if (songs.length === 0) {
        songList.innerHTML =
            '<p class="empty">Your playlist is empty. Add your first song!</p>';
        return;
    }

    songs.forEach(function(song, index) {
        const row = document.createElement("div");
        row.className = "song-row";

        const number = document.createElement("span");
        number.textContent = index + 1;

        const songName = document.createElement("span");
        songName.textContent = song.name;

        const artistName = document.createElement("span");
        artistName.textContent = song.artist;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            songs = songs.filter(function(item) {
                return item.id !== song.id;
            });

            displaySongs();
        });

        row.append(number, songName, artistName, deleteButton);
        songList.appendChild(row);
    });
}

displaySongs();
