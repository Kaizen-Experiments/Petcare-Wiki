require('dotenv').config({ path: '../.env' });
const express = require('express');
const cors = require('cors');
const petsRouter = require('./routes/pets');
const chatRouter = require('./routes/chat');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.BACKEND_PORT || 3001;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.use('/api/pets', petsRouter);
app.use('/api/chat', chatRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`PawPedia API running on http://localhost:${PORT}`);
});
