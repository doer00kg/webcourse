const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: false }));

const users = [];

// головна сторінка
app.get('/', (req, res) => {
    res.send(`
        <h1>home page</h1>

        <form action="/add-user" method="POST">
            <input type="text" name="username" placeholder="enter your name">
            <button type="submit">send</button>
        </form>
    `);
});

// обробка форми
app.post('/add-user', (req, res) => {
    const username = req.body.username;

    if (username) {
        users.push(username);
        console.log(username);
    }

    res.redirect('/users');
});

// сторінка users
app.get('/users', (req, res) => {
    if (users.length === 0) {
        return res.send('<h1>no users added</h1>');
    }

    const usersList = users.map(user => `<li>${user}</li>`).join('');

    res.send(`
        <h1>users page</h1>

        <ul>
            ${usersList}
        </ul>
    `);
});

// запуск сервера
app.listen(3000, () => {
    console.log('server running on port 3000');
});