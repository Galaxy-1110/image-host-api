import db from "../utils/db.js";

export async function saveImageMetaData({
	userId,
	apiKeyId,
	fileName,
	originalName,
	mimeType,
	size,
}) {
	const result = await db.query(
		`INSERT INTO images (user_id, api_key_id, file_name, original_name, mime_type, size) VALUES ($1, $2, $3, $4, $5, $6)
		RETURNING id, user_id, api_key_id, file_name, original_name, mime_type, size, created_at`,
		[userId, apiKeyId, fileName, originalName, mimeType, size]
	);

	db.query(
		"UPDATE api_keys SET usage_count = usage_count + 1, storage_used = storage_used + $1 WHERE id = $2",
		[size, apiKeyId]
	).catch(() => {});

	return result.rows[0];
}
