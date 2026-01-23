const express = require('express');

const app = express();
const port = 3000;

const db = require('./database');
// const { cache } = require('react');
app.use(express.json());

app.get('/users', async(req, res)=>{
    try{
        const users = await db('users')
        .select('id', 'name')
        .where({name:'mani'})
        res.json(users);
    } catch(err){
        res.status(500).json({error: err.message});
    }
});

app.get('/users/search', async(req, res)=>{
    const {name, email} = req.query;

    try{
        const query = db('users').select('*');

        if(name){
            query.where('name', 'like', `%${name}%`);
        }
        if(email){
            query.where('email', email);
        }
        const users = await query;
        res.json(users);
    } catch(err){
        res.status(500).json({error:err.message});
    }
});

app.post('/users', async(req, res) => {
    try{
        const {name, email} = req.body;
        const [id] = await db('users').insert({
            name,email, age
        });
        res.json({message:'User Added', userid: id});
    } catch(err){
        res.status(500).json({error:err.message});
    }
});

app.put('/users/:id', async(req, res)=>{
    try{
        const updated = await db('users')
        .where({id:req.params.id})
        .update(req.body);
        res.json({updated});
    } catch(err){
        res.status(500).json({error:err.message});
    }
});

app.delete('/users/:id', async(req, res) => {
    try{
        await db('users')
        .where({id:req.params.id})
        .del();
        res.json({message:'User Deleted'});
    } catch(err){
        res.status(500).json({error:err.message});
    }
});

app.listen(port, () => {
    console.log(`Server running on port : ${port}`);
});
