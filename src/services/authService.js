import db from "../utils/db.js";
import bcrypt from "bcrypt";

export async function createUser({ username, email, password }) {
	const hashedPassword = await bcrypt.hash(password, 10);
	const result = await db.query(
		"INSERT INTO users (username, email, password) VALUES ($1,$2,$3) RETURNING id, email",
		[username, email, hashedPassword]
	);

	return result.rows[0];
}

export async function authenticateUser({ email, password }) {
	const result = await db.query(
		"SELECT id, username, email, password FROM users WHERE email = $1",
		[email]
	);

	const user = result.rows[0];
	if (!user) {
		return null;
	}

	const isPasswordValid = await bcrypt.compare(password, user.password);
	if (!isPasswordValid) {
		return null;
	}

	return {
		id: user.id,
		username: user.username,
		email: user.email,
	};
}
