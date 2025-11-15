import db from "../config/db.js";

export const uploadSingleImage = async (id, ext) => {
	try {
		const result = await db.query(
			"INSERT INTO IMAGE (id, ext) VALUES ($1, $2) RETURNING *",
			[id, ext]
		);
		return result.rows[0];
	} catch (error) {
		throw error;
	}
};
