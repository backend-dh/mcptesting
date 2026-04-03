const express = require('express');

const { query } = require('../db/pool');

const router = express.Router();

router.get('/', async (req, res) => {
	try {
		const result = await query(`
			select id, name, email, created_at
			from users
			order by id asc
		`);

		res.json({
			count: result.rows.length,
			users: result.rows,
		});
	} catch (error) {
		res.status(500).json({
			message: 'Failed to fetch users.',
			detail: error.message,
		});
	}
});

module.exports = router;