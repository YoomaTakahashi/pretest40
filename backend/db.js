const mysql = require('mysql2')
const db = mysql.createPool({
    host:'mysql',
    user:'root',
    password:'1234',
    database:'pretest40'
})
module.exports = db.promise()