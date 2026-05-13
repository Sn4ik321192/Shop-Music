const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const fs = require('fs');
const cors = require('cors');

const TOKEN = '8980168121:AAFVXMqmgQL66RC9ixT0aGJgkHsXmTR_h0A';

const bot = new TelegramBot(TOKEN, {
    polling: true
});

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('web'));

const TRACKS_FILE = './tracks.json';

function loadTracks() {
    return JSON.parse(fs.readFileSync(TRACKS_FILE));
}

function saveTracks(tracks) {
    fs.writeFileSync(TRACKS_FILE, JSON.stringify(tracks, null, 2));
}

bot.on('channel_post', (msg) => {

    if (!msg.audio) return;

    const tracks = loadTracks();

    const track = {
        id: Date.now(),
        title: msg.audio.title || 'Unknown',
        artist: msg.audio.performer || 'Unknown',
        file_id: msg.audio.file_id,
        duration: msg.audio.duration
    };

    tracks.unshift(track);

    saveTracks(tracks);

    console.log('Трек добавлен:', track.title);
});

app.get('/tracks', (req, res) => {
    res.json(loadTracks());
});

app.listen(3000, () => {
    console.log('SERVER STARTED');
});