import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js'
import deckRoutes from './routes/deckRoutes.js'
import cardRoutes from './routes/cardRoutes.js'

const app = express();
const PORT = process.env.PORT || 3001;


app.use(express.json());
app.use(cors({origin: process.env.CLIENT_URL}));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log(`Kumo Is Successfully running: MongoDB`))
    .catch((err) => console.error(`Kumo failed at running: MongoDB`, err.message));




app.get('/api/health', (req, res) =>{
    res.json({status: 'ok'})
});

app.use('/api/users', userRoutes);

app.use('/api/decks', deckRoutes);

// card routes have their full paths inside: /decks/:deckId/cards
app.use('/api', cardRoutes);


app.listen(PORT, () =>{
    console.log(`Kumo server is running at http://localHost:${PORT}`);
});
