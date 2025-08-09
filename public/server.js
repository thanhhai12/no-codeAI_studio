const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors());
app.use(express.json()); // To parse JSON bodies

// PostgreSQL connection pool configuration
const pool = new Pool({
    connectionString: process.env.SPRING_DATASOURCE_URL || 'postgresql://db:5432/metastore',
    user: process.env.SPRING_DATASOURCE_USERNAME || 'hiveuser',
    password: process.env.SPRING_DATASOURCE_PASSWORD || 'hivepw',
});

// API endpoint to execute SQL queries
app.post('/query', async (req, res) => {
    const { sql } = req.body;

    try {
        const result = await pool.query(sql);
        res.json(result.rows); // Send the query results as JSON
    } catch (error) {
        console.error('Error executing query:', error);
        res.status(500).json({ error: 'Failed to execute query' });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
