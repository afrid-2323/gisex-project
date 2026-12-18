const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// HOME API
app.get('/', (req, res) => {
    res.send('Welcome to GISEX Application!');
});

// HEALTH API
app.get('/health', (req, res) => {
    res.json({ status: 'UP' });
});

// GET ALL USERS
app.get('/users', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM users ORDER BY id'
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Database error' });
    }
});

// CREATE USER
app.post('/users', async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                error: 'Name and email are required'
            });
        }

        const result = await pool.query(
            'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
            [name, email]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Could not create user' });
    }
});

// UPDATE USER
app.put('/users/:id', async (req, res) => {
    try {
        const { name, email } = req.body;
        const { id } = req.params;

        const result = await pool.query(
            'UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *',
            [name, email, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'User not found'
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Could not update user' });
    }
});

// DELETE USER
app.delete('/users/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM users WHERE id=$1 RETURNING *',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'User not found'
            });
        }

        res.json({
            message: 'User deleted successfully',
            user: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Could not delete user' });
    }
});

// START SERVER
app.listen(PORT, '0.0.0.0', () => {
    console.log(`GISEX Backend running on port ${PORT}`);
});
