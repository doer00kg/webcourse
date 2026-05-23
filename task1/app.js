const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: false }));

// головна сторінка
app.get('/', (req, res) => {
    res.send(`
        <h1>Hello from Node.js</h1>

        <form action="/create-user" method="POST">
            <input type="text" name="username" placeholder="Enter username">
            <button type="submit">Create User</button>
        </form>
    `);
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

// обробка post запиту
app.post('/create-user', (req, res) => {

    // вивід username у консоль
    console.log(req.body.username);

    res.redirect('/');
});

// запуск сервера
app.listen(3000, () => {
    console.log('server running on port 3000');
});