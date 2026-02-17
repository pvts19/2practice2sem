const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

let jewelry = [
    { id: 1, name: 'Золотое кольцо', price: 15000 },
    { id: 2, name: 'Серебряная цепочка', price: 5000 },
    { id: 3, name: 'Бриллиантовые серьги', price: 45000 }
];

app.get('/', (req, res) => {
    res.send('API магазина украшений 💎');
});

app.get('/products', (req, res) => {
    res.json(jewelry);
});

app.get('/products/:id', (req, res) => {
    const product = jewelry.find(item => item.id == req.params.id);

    if (!product) {
        return res.status(404).json({ message: 'Украшение не найдено' });
    }

    res.json(product);
});

app.post('/products', (req, res) => {
    const { name, price } = req.body;

    if (!name || price === undefined) {
        return res.status(400).json({
            message: 'Название и стоимость обязательны'
        });
    }

    const newProduct = {
        id: Date.now(),
        name,
        price
    };

    jewelry.push(newProduct);

    res.status(201).json(newProduct);
});

app.patch('/products/:id', (req, res) => {
    const product = jewelry.find(item => item.id == req.params.id);

    if (!product) {
        return res.status(404).json({ message: 'Украшение не найдено' });
    }

    const { name, price } = req.body;

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;

    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const index = jewelry.findIndex(item => item.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: 'Украшение не найдено' });
    }

    jewelry.splice(index, 1);

    res.json({ message: 'Украшение удалено' });
});

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});
