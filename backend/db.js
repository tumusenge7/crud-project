const mysql = require('mysql2')
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'stock_test'
})
db.connect((err) => {
    if (err) throw (err)
    console.log('connected')

})
module.exports = db