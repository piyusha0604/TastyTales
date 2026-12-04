const express = require('express');
const connectMongo = require('./db/db_config');
const recipeRoutes = require('./routes/recipeRoutes');
const authRoutes = require('./routes/authRoutes');

const session = require('express-session');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || 'development-secret',
    resave: false,
    saveUninitialized: false
}));

// Connect to MongoDB before handling API requests
app.use(async (req, res, next) => {
    try {
        await connectMongo();
        next();
    } catch (error) {
        console.error('Database connection failed:', error);
        res.status(500).json({ message: 'Database connection failed' });
    }
});

// Routes
app.use('/recipes', recipeRoutes);
app.use('/auth', authRoutes);

// Local development
if (require.main === module) {
    app.listen(4000, () => {
        console.log('Server running on port 4000');
    });
}

module.exports = app;
