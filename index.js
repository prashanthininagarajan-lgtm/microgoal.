const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const connectDB = require('./config/db');
const goalRoutes = require('./routes/goalRoutes');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// DB connect
connectDB();

// Routes
app.use('/goals', goalRoutes);

// Server start
app.listen(5000, () => console.log("Server running on port 5000"));
