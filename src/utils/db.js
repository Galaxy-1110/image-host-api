import { Pool } from "pg";

const pool = new Pool({
	user: process.env.DB_USER || "postgres",
	host: process.env.DB_HOST || "db",
	port: process.env.DB_PORT || 5432,
	database: process.env.DB_NAME || "image-host",
	password: process.env.DB_PASSWORD || "root",
});

export default {
	query: (text, params) => pool.query(text, params),
};
