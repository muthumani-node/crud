const express = require('express');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const port = 3000;

app.use(bodyParser.json());

// POST method add users data
app.post('/api/users', (req,res) => {
    const {name, email, age} = req.body;

    if(!name || !email)
    {
        return res.status(400).json({error: 'Name and Email are mandatory !'});
    }

    if(age && isNaN(age)){
        return res.status(400).json({error : 'Age should be a number ! '});
    }

    const sql = `INSERT INTO users (name, email, age) VALUES (?, ?, ?)`;

    db.query(sql, [name, email, age], (err, result) => {
        if(err) {
            if(err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({error: 'Email already exists'});
            }
            return res.status(500).json({error: err.message});
        }

        res.status(201).json({
            message:'User created successfully',
            user_id: result.insertId
        });
    });
});

// GET method fetch users data
app.get('/api/users', (req,res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if(err) return res.status(500).json({error: err.message});
        res.json(results);
    });
});

// GET method fetch user data by ID
app.get('/api/users/:id', (req,res) => {
    db.query('SELECT * FROM users WHERE id = ?', [req.params.id], (err, result) => {
        if(err) return res.status(500).json({error: err.message});
        res.json(result);
    });
});

// PUT method update users data
app.put('/api/users/:id', (req, res) => {
    const {name, email, age} = req.body;

    if(!name || !email)
    {
        return res.status(400).json({error: 'Name and Email are mandatory !'});
    }

    if(age && isNaN(age)){
        return res.status(400).json({error : 'Age should be a number ! '});
    }

    const sql = `UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?`;

    db.query(sql, [name, email, age, req.params.id], (err, result) => {
        if(err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({error: 'Email already exists !'});
            }
            return res.status(500).json({error: err.message});
        }

        if(result.affectedRows === 0) {
            return res.status(404).json({error: 'User not found !'});
        }

        res.json({message : 'User Updated Successfully !'});
    });
});

// Delete method delete user data
app.delete('/api/users/delete/:id', (req, res) => {
    db.query('DELETE FROM users WHERE id = ?', [req.params.id], (err, result) => {
        if(err) return res.status(500).json({error: err.message});

        if(result.affectedRows === 0){
            return res.status(404).json({error: 'User not found'});
        }

        res.json({message: 'User deleted successfully !'});
    });
});

app.listen(port, () => {
    console.log('Server running on port 3000');
});

