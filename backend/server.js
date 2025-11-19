

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config(); 


const authRoutes = require('./routes/auth.routes');
const courseRoutes = require('./routes/course.routes');

const app = express();
const PORT = process.env.PORT || 5000;


mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected successfully!'))
    .catch(err => {
        console.error('MongoDB connection error:', err.message);
        process.exit(1); 
    });


app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173', 
    credentials: true,
}));

app.use(express.json()); 


app.use('/api/auth', authRoutes); 

app.use('/api/courses', courseRoutes); 


app.get('/api/test', (req, res) => {
    res.status(200).json({ 
        message: 'Server is running!',
        database: mongoose.connection.readyState === 1 ? 'MongoDB Connected' : 'MongoDB Disconnected'
    });
});


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});