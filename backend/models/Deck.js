import mongoose from 'mongoose';

const deckSchema = new mongoose.Schema({
    owner: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    title: {type: String, required: true}
});

export default mongoose.model('Deck', deckSchema)