const express = require('express');
const path = require('path');

const app = express();

// підключення static файлів
app.use(express.static(path.join(__dirname, 'public')));

// головна сторінка
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// сторінка users
app.get('/users', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'users.html'));
});

// запуск сервера
app.listen(3000, () => {
    console.log('server running on port 3000');
});