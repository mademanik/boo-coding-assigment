const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
    profileId: {type: mongoose.Schema.Types.ObjectId, ref: 'Profile'},
    userName: String,
    title: String,
    message: String,
    mbti: String,
    enneagram: String,
    zodiac: String,
    likes: {type: Number, default: 0},
    createdAt: {type: Date, default: Date.now},
});

module.exports = mongoose.model('Comments', CommentSchema);