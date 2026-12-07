import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors({origin: process.env.CLIENT_URL}));


app.get('/api/health', (req, res) =>{
    res.json({status: 'ok'})
});

app.listen(PORT, () =>{
    console.log(`Server is Kumoing at http://localHost:${PORT}`);
});