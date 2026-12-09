import { Router } from 'express';
import Deck from '../models/Deck.js';
import { authMiddleware } from '../utils/auth.js';
import { findOwnedDeck } from '../utils/ownership.js';
import Card from '../models/Card.js';

const router = Router();
router.use(authMiddleware); //Gaudes every deck route.

// Post / api / decks → makes a deck.

router.post('/', async (req, res) => {
    try {
        const deck = await Deck.create({ ...req.body, owner: req.user._id });
        res.status(201).json(deck);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET / api / decks → list MY decks only

router.get('/', async (req, res) => {
    try {
        const decks = await Deck.find({ owner: req.user._id });
        res.json(decks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// sees one deck

router.get('/:id', async (req, res) => {
    try {
        const deck = await findOwnedDeck(req.params.id, req, res);
        if (!deck) return;
        res.json(deck);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//renames a deck

router.put('/:id', async (req, res) => {
    try {
        const deck = await findOwnedDeck(req.params.id, req, res);
        if (!deck) return;

        //only ttitle is changeable, nobody can switch the owner.
        if (req.body.title !== undefined) deck.title = req.body.title;
        if (req.body.description !== undefined) deck.description = req.body.description;

        await deck.save();
        res.json(deck);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


//deletes a deck and its cards
router.delete('/:id', async (req, res) => {
    try {
        const deck = await findOwnedDeck(req.params.id, req, res);
        if (!deck) return;

        await Card.deleteMany({ deck: deck._id });   // no leftover cards
        await deck.deleteOne();
        res.json({ message: 'Deck and its cards deleted!' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
export default router;