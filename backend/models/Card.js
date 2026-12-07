import mongoose from 'mongoose';

const cardSchema = new mongoose.Schema({
    front: {type: String, required: true},
    back: {type: String, required: true},
    deck: {type: mongoose.Schema.Types.ObjectId, ref: 'Deck', required: true},
    status: {type: String, enum: ['New', 'Learning', 'Mastered'], default: 'New'}
});

export default mongoose.model('Card', cardSchema);