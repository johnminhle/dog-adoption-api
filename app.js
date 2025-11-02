const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connect = require('./db');
const userRoutes = require('./routes/userRoutes');
const dogRoutes = require('./routes/dogRoutes');
const app = express();
const port = Number(process.env.PORT);

app.use(express.json());
app.use(cookieParser());
app.use(cors());

connect().then(() => app.listen(port));

app.use(userRoutes);
app.use(dogRoutes);