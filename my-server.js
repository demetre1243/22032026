/*-----------------1----------------
const express = require('express');
const app = express();

const PORT = 8080;
app.get('/Home', (req, res) => {
    res.send('მოგესალმებით ჩემს პირად გვერდზე');
});
app.get('/skills', (req, res) => {
    res.send('<ul><li>JavaScript</li><li>Node.js</li>\n<li>Express</li></ul>');
});
app.get('/contact', (req, res) => {
    res.send('დამიკავშირდით: email@example.com');
});
app.use((req, res) => {
    res.status(404).send("404 - გვერდი ვერ მოიძებნა");
});
app.listen(PORT, () => {
    console.log(`სერვერი გაეშვა მისამართზე: <http://localhost>:${PORT}`);
});
 */



/*------------------2------------------
const express = require("express");
const app = express();

const PORT = 8080;

app.get("/calc/:op/:num1/:num2", (req, res) => {
    const { op, num1, num2 } = req.params;

    const n1 = Number(num1);
    const n2 = Number(num2);

    let result;

    if (op === "add") {
        result = n1 + n2;
    } else if (op === "minus") {
        result = n1 - n2;
    } else if (op === "multi") {
        result = n1 * n2;
    } else {
        return res.send("არასწორი ოპერაცია");
    }

    res.send(`შედეგი არის ${result}`);
});

app.listen(PORT, () => {
    console.log(`სერვერი გაეშვა: http://localhost:${PORT}`);
});
 */

/*----------------------3----------------------
const express = require("express");
const app = express();

const PORT = 8080;

const products = [
    { id: 1, name: 'Samsung Galaxy', price: 900 },
    { id: 2, name: 'iPhone 15', price: 1200 },
    { id: 3, name: 'MacBook Pro', price: 2500 }
];

app.get("/products", (req, res) => {
    res.json(products);
});

app.get("/products/:id", (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).send("პროდუქტი ვერ მოიძებნა");
    }

    res.json(product);
});

app.use((req, res) => {
    res.status(404).send("404 - გვერდი ვერ მოიძებნა");
});

app.listen(PORT, () => {
    console.log(`სერვერი გაეშვა: http://localhost:${PORT}`);
});
 */


/*-----------------4--------------
const express = require("express");
const app = express();

const PORT = 8080;

const products = [
    { id: 1, name: 'Samsung Galaxy', price: 900 },
    { id: 2, name: 'iPhone 15', price: 1200 },
    { id: 3, name: 'MacBook Pro', price: 2500 }
];

app.get("/products", (req, res) => {
    const { maxPrice } = req.query;

    if (maxPrice) {
        const filtered = products.filter(p => p.price < Number(maxPrice));
        return res.json(filtered);
    }

    res.json(products);
});

app.get("/products/:id", (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).send("პროდუქტი ვერ მოიძებნა");
    }

    res.json(product);
});

app.listen(PORT, () => {
    console.log(`სერვერი გაეშვა: http://localhost:${PORT}`);
});
 */