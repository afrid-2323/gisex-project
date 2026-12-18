const pool = require('./db');

async function testUsers() {
    try {
        // Insert a user
        const email = `afrid${Date.now()}@example.com`;

        const result = await pool.query(
            'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
            ['Afrid', email]
        );

        console.log('User inserted successfully!');
        console.log(result.rows[0]);

        // Retrieve users
        const users = await pool.query('SELECT * FROM users');

        console.log('Users retrieved successfully!');
        console.log(users.rows);

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await pool.end();
    }
}

testUsers();
