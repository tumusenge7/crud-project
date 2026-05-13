// const express = require('express')
// const bcrypt = require('bcrypt')
// const cors = require('cors')
// const db = require('./db')
// const app = express()
// app.use(express.json())
// app.use(cors())
// app.post("/register", async (req, res) => {
//     const { name, email, password } = req.body;
//     try {
//         const hashed = await bcrypt.hash(password, 10)
//         const values = [name, email, hashed]

//         const sql = "INSERT INTO users VALUES(?,?,?)"
//         db.query(sql, values, (err, data) => {
//             if (err) return res.json(err)

//             return res.json(data)
//         })
//     }
//     catch (err) {
//         console.log(err)
//     }
// })
// app.post('/login', (req, res) => {
//     const { email, password } = req.body
//     const sql = "SELECT * FROM users WHERE email=? "
//     db.query(sql, [email], async (err, data) => {
//         if (err) return res.status(500).send('server error')
//         if (data.length === 0) {
//             return res.status(404).send('user not found')
//         }
//         const user = data[0]
//         const match = await bcrypt.compare(password, user.password)
//         if (!match) {
//             return res.status(401).send('password not match')
//         }
//         return res.status(200).send('login success')
//     })
// })
// //stock
// app.post("/stock", (req, res) => {
//     const { product_name, quantity, price } = req.body;
//     const values = [product_name, quantity, price]
//     const sql = "INSERT INTO stock(product_name,quantity,price) VALUES(?,?,?)"
//     db.query(sql, values, (err, data) => {
//         if (err) return res.json(err)
//         return res.json(data)
//     })
// })
// app.get("/stock", (req, res) => {

//     const sql = "SELECT * FROM stock"
//     db.query(sql, (err, data) => {
//         if (err) return res.json(err)
//         return res.json(data)
//     })
// })


// app.listen(4000, () => {
//     console.log('server listening')
// })
const express = require('express')
const mysql = require('mysql2')
const bcrypt = require('bcrypt')
const app = express()
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: "stock_test"
})
app.post('/register', async (req, res) => {
    const { fname, lname, email, password } = req.body;

    try {
        const sql = "INSERT INTO users(fname,lname,email,password) VALUES(?,?,?)"
        const hashPassword = await bcrypt.hash(password, 10)
        const values = [fname, lname, email, hashPassword]
        connection.query(sql, values, (err, data) => {
            if (err) return res.json(err)
            return res.json(data)
        })
    }
    catch (err) {
        console.log(err)
    }
})
app.listen(5000, () => {
    console.log('server listening')
})