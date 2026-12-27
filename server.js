import express from 'express';
import { pool } from './db.js';
const app = express();
import pg from 'pg';
const PORT = 3000;

app.get('/health',(req,res) => {
    res.status(200).json({
        status:"oK",
        message : "Health verified"
    })
})

app.listen(PORT,async() => {
    console.log(`Server is running on port ${PORT}`);

    try {
        const check = await pool.query('SELECT NOW()');
        console.log('server connected sucessfully,Server Time:',check.rows[0].now);
    } catch (err) {
        console.log('Database connection failed:',err.message);
    }
});