const express = require('express');

const healthRouter = require('./routes/health');
const usersRouter = require('./routes/users');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    name: 'mcptesting',
    message: 'Node backend is running.',
  });
});

app.use('/health', healthRouter);
app.use('/users', usersRouter);

module.exports = app;