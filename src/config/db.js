const { Pool } = require("pg");

const pool = new Pool({
	user: "postgres",
	host: "db",
	port: 5432,
	database: "image-host",
	password: "root",
});

module.exports = {
	query: (text, params) => pool.query(text, params),
};
