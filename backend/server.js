const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/projects', require('./routes/projects'));
app.use('/api/families', require('./routes/families'));
app.use('/api/modules', require('./routes/modules'));
app.use('/api/mccs', require('./routes/mccs'));
app.use('/api/wires', require('./routes/wires'));
app.use('/api/import', require('./routes/import'));
app.use('/api/print', require('./routes/print'));

// Error handling middleware
app.use(require('./middleware/errorHandler'));

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});