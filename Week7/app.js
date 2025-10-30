const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
const port = 3000;

// Vulnerability 1: Hard-coded secret
const secretKey = 'mySuperSecretKey123'; // Hard-coded secret

// Vulnerability 2: SQL Injection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'test_db'
});

app.get('/user', (req, res) => {
    const userId = req.query.id; // Vulnerable to SQL injection
    const query = `SELECT * FROM users WHERE id = ${userId}`; // SQL Injection vulnerability
    connection.query(query, (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});