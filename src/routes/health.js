const express = require('express');

const { query } = require('../db/pool');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await query(
      'select current_database() as database, current_user as user, now() as server_time'
    );

    res.json({
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      database: result.rows[0],
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: 'Database connection failed.',
      detail: error.message,
    });
  }
});

module.exports = router;