const tracksContainer = document.getElementById('tracks');
const search = document.getElementById('search');
const player = document.getElementById('player');

let tracks = [];

async function loadTracks() {

    const response = await fetch('/tracks');

    tracks = await response.json();

    renderTracks(tracks);
}

function renderTracks(list) {

    tracksContainer.innerHTML = '';

    list.forEach(track => {

        const div = document.createElement('div');

        div.className = 'track';

        div.innerHTML = `
            <div class="track-info">
                <div class="track-title">${track.title}</div>
                <div class="track-artist">${track.artist}</div>
            </div>
        `;

        div.onclick = () => {

            player.src =
            `https://api.telegram.org/file/bot8980168121:AAFVXMqmgQL66RC9ixT0aGJgkHsXmTR_h0A/${track.file_id}`;

            player.play();
        };

        tracksContainer.appendChild(div);
    });
}

search.addEventListener('input', () => {

    const value = search.value.toLowerCase();

    const filtered = tracks.filter(track =>
        track.title.toLowerCase().includes(value) ||
        track.artist.toLowerCase().includes(value)
    );

    renderTracks(filtered);
});

loadTracks();