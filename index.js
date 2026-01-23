require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const connectDB = require('./config/db.js');

const clintRouter = require('./routes/clintRoute.js');
const doctorRoute = require('./routes/doctorRoute.js');

const app = express();

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT;

app.use('/', clintRouter);
app.use('/doctor', doctorRoute);

app.use((req, res) => {
    res.status(404).render('errPage')
})

app.listen(PORT, () => {
    console.log('Server started...');
    console.log(`http://localhost:${PORT}`);
});