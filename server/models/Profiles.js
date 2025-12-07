const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
    name: String,
    description: String,
    mbti: String,
    enneagram: String,
    variant: String,
    tritype: Number,
    socionics: String,
    sloan: String,
    psyche: String,
    image: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Profiles', ProfileSchema);