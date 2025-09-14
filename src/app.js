const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

// Permite requisições do frontend
app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);
app.use('/courses', courseRoutes)

module.exports = app;
