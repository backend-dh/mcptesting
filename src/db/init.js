const { query } = require('./pool');

const initializeDatabase = async () => {
	await query(`
		create table if not exists users (
			id serial primary key,
			name varchar(100) not null,
			email varchar(255) not null unique,
			created_at timestamptz not null default now()
		)
	`);
};

module.exports = {
	initializeDatabase,
};