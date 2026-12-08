import { Router } from 'express';
import Deck from '../models/Deck.js';
import { authMiddleware } from '../utils/auth.js';

const router = Router();
router.use(authMiddleware); //Gaudes every deck route.

// Post / api / decks → makes a deck.

router.post('/', async (req, res) => {
    try {
        const deck = await Deck.create({ ...req.body, owner: req.user._id });
        res.status(201). json(deck);
    } catch (err) {
        res.status(400).json ({ message: err.message });
    }
});

// GET / api / decks → list MY decks only

router.get ('/', async (req, res) => {
    try {
        const decks = await Deck.find({ owner: req.user._id});
    res.json(decks);
    } catch (err) {
        res.status(500).json({ message: err.message});
    }
});

export default router;