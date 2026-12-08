import { isValidObjectId } from 'mongoose';
import Deck from '../models/Deck.js';
import Card from '../models/Card.js';

//this finds a deck and makes sure the logged in user owns it.
//if the user doesnt owner it it will send a 404, 403 and returns null.

export async function findOwnedDeck(deckId, req, res) {
    if (!isValidObjectId(deckId)) {
        res.status(404).json({ message: 'Kumo says there are no deck found with this id!' });
        return null;
    }
    const deck = await Deck.findById(deckId);
    if(!deck) {
        res.status(404).json({ message: 'Kumo says there are no deck found with this id!' });
        return null;
    }

    if (deck.owner.toString() !== req.user._id) {
        res.status(403).json({ message: 'Kumo says this deck is not yours.' });
        return null;
    }
    return deck;
}

//this finds a card and makes sure its deck belongs to the logged in user.
//it reuses findOwnedDeck, so a card that isn't yours gets a 403 too.

export async function findOwnedCard(cardId, req, res) {
    if (!isValidObjectId(cardId)) {
        res.status(404).json({ message: 'Kumo says there is no card with this id!' });
        return null;
    }
    const card = await Card.findById(cardId);
    if (!card) {
        res.status(404).json({ message: 'Kumo says there is no card with this id!' });
        return null;
    }

    const deck = await findOwnedDeck(card.deck, req, res);
    if (!deck) return null;

    return card;
}