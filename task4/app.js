const express = require('express');

const app = express();

// головна сторінка
app.get('/', (req, res) => {
    res.send(`
        <h1>home page</h1>

        <form>
            <input type="text" placeholder="enter your name">
            <button type="submit">send</button>
        </form>
    `);
});

// сторінка users
app.get('/users', (req, res) => {
    res.send(`
        <ul>
            <li>Denis</li>
            <li>User 2</li>
            <li>User 3</li>
        </ul>
    `);
});

// запуск сервера
app.listen(3000, () => {
    console.log('server running on port 3000');
});