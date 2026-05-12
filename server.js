const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const cors = require('cors'); // Обязательно установи: npm install cors
const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.post('/send-message', (req, res) => {
    const { name, email, message } = req.body;
    const csvLine = `${new Date().toLocaleString()}, "${name}", "${email}", "${message}"\n`;

    fs.appendFile('messages.csv', csvLine, (err) => {
        if (err) {
            console.error('Ошибка записи:', err);
            return res.sendStatus(500);
        }
        // Отправляем просто статус успеха без контента
        res.sendStatus(200); 
    });
});

app.listen(PORT, () => console.log(`Сервер на порту ${PORT}`));