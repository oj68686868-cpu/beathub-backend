const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
    title: { type: String, required: true },
    duration: { type: Number, required: true }, // in seconds
    album: { type: mongoose.Schema.Types.ObjectId, ref: 'Album', required: true },
    artist: { type: mongoose.Schema.Types.ObjectId, ref: 'Artist', required: true }
});

module.exports = mongoose.model('Song', songSchema);
