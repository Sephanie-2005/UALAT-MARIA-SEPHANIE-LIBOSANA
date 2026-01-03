//Package import using commonJS
const express = require('express');
const mysql = require('mysql2');

//Server setup
const app = express();
const port = 3005;

app.listen(port, () => {
console.log('Server is running with port:', port);
});

app.use(express.json());
app.use(express.urlencoded({extended: true}));

//Database setup
const database = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'ualat_database'
});

database.connect((error) => {
    if (error) throw error;
    console.log('DB connected!');
});


//CRUD METHODS
//READ
//Products
app.get('/api/products', (req, res) => {
    database.query("SELECT * FROM products", (error, result) => {
        if (error) throw error;
        console.log(result);
        res.json({message: "All Products!", result});
    });
});

app.get('/api/products/:id', (req, res) => {
    const id = req.params.id;
    database.query("SELECT * FROM products WHERE id = ?", [id], (error, result) => {
        if (error) throw error;
        console.log(result);
        res.json({message: "Product!", result});
    });
});

//CREATE
app.post('/api/products', (req, res) => {
    const {name, description, price, stock} = req.body;
    const sql = "INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)";
    database.query(sql, [name, description, price, stock], (error, result) => {
        if (error) throw error;
        console.log(result)
        res.json({message: "Product successfully created!", result});
    });
});

//UPDATE
app.put('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const {name, description, price, stock} = req.body;
    const sql = "UPDATE products SET name = ?, description = ?, price = ?, stock = ? WHERE id = ?" ;
    database.query(sql, [name, description, price, stock, id], (error, result) => {
        if (error) throw error;
        console.log(result)
        res.json({message: "Product update!", result});
    });
});

//DELETE
app.delete('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM products WHERE id = ?";
    database.query(sql, id, (error, result) => {
        if (error) throw error;
        console.log(result)
        res.json({message: "Product deleted!", result});
    });
});

//CRUD method
//Users
app.get('/api/users', (req, res) => {
    database.query("SELECT * FROM users", (error, result) => {
        if (error) throw error;
        console.log(result);
        res.json({message: "All Users!", result});
    });
});

app.get('/api/users/:id', (req, res) => {
    const id = req.params.id;
    database.query("SELECT * FROM users WHERE id = ?", [id], (error, result) => {
        if (error) throw error;
        console.log(result);
        res.json({message: "User:", result});
    });
});

//CREATE
app.post('/api/users', (req, res) => {
    const {name, email, password} = req.body;
    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    database.query(sql, [name, email, password], (error, result) => {
        if (error) throw error;
        console.log(result)
        res.json({message: "User successfully created!", result});
    });
});

//UPDATE
app.put('/api/users/:id', (req, res) => {
    const id = req.params.id;
    const {name, email, password} = req.body;
    const sql = "UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?" ;
    database.query(sql, [name, email, password, id], (error, result) => {
        if (error) throw error;
        console.log(result)
        res.json({message: "User update!", result});
    });
});

//DELETE
app.delete('/api/users/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM users WHERE id = ?";
    database.query(sql, id, (error, result) => {
        if (error) throw error;
        console.log(result)
        res.json({message: "User deleted!", result});
    });
});