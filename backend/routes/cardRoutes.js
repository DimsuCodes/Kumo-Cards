import { Router } from 'express';
import Card from '../models/Card.js';
import { authMiddleware } from '../utils/auth.js';
import { findOwnedDeck, findOwnedCard } from '../utils/ownership.js';

const router = Router();
router.use(authMiddleware);   // 

// POST /api/decks/:deckId/cards  → add a card to MY deck
router.post('/decks/:deckId/cards', async (req, res) => {
  try {
    const deck = await findOwnedDeck(req.params.deckId, req, res);
    if (!deck) return;

    const card = await Card.create({
      front: req.body.front,
      back: req.body.back,
      status: req.body.status,
      deck: deck._id,
    });
    res.status(201).json(card);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/decks/:deckId/cards  → list the cards in MY deck
router.get('/decks/:deckId/cards', async (req, res) => {
  try {
    const deck = await findOwnedDeck(req.params.deckId, req, res);
    if (!deck) return;

    const cards = await Card.find({ deck: deck._id });
    res.json(cards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/cards/:id  → edit a card (front, back, or status)
router.put('/cards/:id', async (req, res) => {
  try {
    const card = await findOwnedCard(req.params.id, req, res);
    if (!card) return;

    // only these can change, so nobody can move a card into someone else's deck
    if (req.body.front !== undefined) card.front = req.body.front;
    if (req.body.back !== undefined) card.back = req.body.back;
    if (req.body.status !== undefined) card.status = req.body.status;

    await card.save();
    res.json(card);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/cards/:id  → delete one card
router.delete('/cards/:id', async (req, res) => {
  try {
    const card = await findOwnedCard(req.params.id, req, res);
    if (!card) return;

    await card.deleteOne();
    res.json({ message: 'Card deleted!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;