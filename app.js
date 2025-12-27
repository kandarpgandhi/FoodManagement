const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')
require('dotenv').config();

const bodyParser = require('body-parser')
const mongoose = require('mongoose')
const morgan = require('morgan')

const userRoutes = require('./routes/userRoutes')
const profileRoutes = require('./routes/profileRoutes');
const donationRoutes = require('./routes/donationRoutes');
const indexRoutes = require('./routes/indexRoutes');
const forgetPasswordRoutes = require('./routes/forgetPasswordRoutes');

const app = express()

const accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' })
app.use(morgan('combined', { stream: accessLogStream }))

app.use(cors())
app.use(express.json())

app.use(bodyParser.urlencoded({ extended: false }))
app.use(express.static(path.join(__dirname, 'public')))

app.use('/user', userRoutes)
app.use('/api/profile', profileRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/index', indexRoutes);
app.use('/password', forgetPasswordRoutes);

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'signup.html'))
})

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'))
})

app.get('/home', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.get('/profile', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'profile.html'));
});

app.get('/donate', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'donate.html'));
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

const PORT = process.env.PORT || 3000

mongoose
    .connect(process.env.MONGODB_URI)
    .then(result => {
        console.log('Server is running')
        app.listen(PORT)
    }).catch(err => {
        console.log(err)
    })
