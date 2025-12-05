import crypto from "crypto";
import { v4 as uuid } from "uuid";
import bcrypt from "bcrypt";
import db from "./db.js";

export async function createApiKeyForUser(
	userId,
	name = "Default",
	options = {}
) {
	const keyId = uuid();
	const secret = crypto.randomBytes(32).toString("hex");
	const hashedSecret = await bcrypt.hash(secret, 10);
	const plainKey = `${keyId}.${secret}`;

	try {
		const result = await db.query(
			`INSERT INTO api_keys (id, user_id, api_key, name, created_at) VALUES ($1, $2, $3, $4, NOW()) 
            RETURNING id, user_id, name, created_at, last_used_at`,
			[keyId, userId, hashedSecret, name]
		);

		return { apiKey: plainKey, meta: result.rows[0] };
	} catch (error) {
		throw error;
	}
}

// Helper function to split the incoming api key into [keyId, secret]
export function parseApiKey(rawKey) {
	if (!rawKey || typeof rawKey !== "string") return null;
	const [keyId, secret] = rawKey.split(".", 2);
	if (!keyId || !secret) return null;
	return { keyId, secret };
}
