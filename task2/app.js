const express = require('express');

const app = express();

// перший middleware
app.use((req, res, next) => {
    console.log('перший middleware');
    next();
});

// другий middleware
app.use((req, res, next) => {
    console.log('другий middleware');
    next();
});

// головна сторінка
app.get('/', (req, res) => {
    res.send('<h1>hello from express</h1>');
});

// сторінка users
app.get('/users', (req, res) => {
    res.send(`
        <ul>
            <li>User 1</li>
            <li>User 2</li>
            <li>User 3</li>
        </ul>
    `);
});

// запуск сервера
app.listen(3000, () => {
    console.log('server running on port 3000');
});