import db from "../config/db";

export async function getUserById(userId) {
	const result = await db.query(
		"SELECT id, username, email, plan, created_at FROM users WHERE id = $1",
		[userId]
	);

	return result.rows[0];
}

export async function getUserByEmail(email) {
	const result = await db.query(
		"SELECT id, username, email, password_hash, plan, created_at FROM users WHERE email = $1",
		[email]
	);
	return result.rows[0];
}

export async function updateUserPlan(userId, newPlan) {
	await db.query("UPDATE users SET plan = $1 WHERE id = $2", [newPlan, userId]);
}

export async function createUser(username, email, passwordHash) {
	const result = await db.query(
		`INSERT INTO users(username, email, password_hash) VALUES ($1, $2, $3)`,
		[username, email, passwordHash]
	);
	return result.rows[0];
}

export async function deleteUser(userId) {
	await db.query("DELETE FROM users WHERE id = $1", [userId]);
}

export async function getUserApiKeys(userId) {
	const result = await db.query(
		"SELECT id, name, created_at, last_used_at, usage_count, storage_used FROM api_keys WHERE user_id = $1",
		[userId]
	);
	return result.rows[0];
}

export async function revokeApiKey(apiKeyId, userId) {
	await db.query("DELETE FROM api_keys WHERE id = $1 AND user_id = $2", [
		apiKeyId,
		userId,
	]);
}
