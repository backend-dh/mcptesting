const app = require('./app');
const { port } = require('./config/env');
const { initializeDatabase } = require('./db/init');

let server;

const startServer = async () => {
	await initializeDatabase();

	server = app.listen(port, () => {
		console.log(`Server listening on http://localhost:${port}`);
	});
};

const shutdown = (signal) => {
	console.log(`${signal} received. Shutting down...`);
	if (!server) {
		process.exit(0);
	}

	server.close(() => {
		process.exit(0);
	});
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer().catch((error) => {
	console.error('Failed to start server:', error.message);
	process.exit(1);
});