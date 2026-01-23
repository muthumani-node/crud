// const mysql = require('mysql2');

// const db = mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password: '',
//     database: 'trainee_app'
// });

// db.connect(err =>{
//     if(err) {
//         console.error('Database Connection failed : ', err);
//     }
// });

const knex = require('knex');
const db = knex({
    client:'mysql2',
    connection:{
        host:'localhost',
        user:'root',
        password: '',
        database: 'trainee_app'
    }
});

module.exports = db;