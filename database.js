const mysql = require('mysql2');

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password: '',
    database: 'trainee_app'
});

db.connect(err =>{
    if(err) {
        console.error('Database Connection failed : ', err);
    }
});

module.exports = db;