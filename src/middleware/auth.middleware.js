import bcrypt from "bcrypt";
import db from "../utils/db.js";
import { parseApiKey } from "../utils/apiKeyManagement.js";
import jwt from "jsonwebtoken";

export async function auth(req, res, next) {
	try {
		// API KEY AUTH
		const apiKey = req.headers["x-api-key"];

		if (!apiKey)
			return res.status(401).json({
				status: "FAILED",
				data: { error: "API key missing!" },
			});

		const parsedKey = parseApiKey(apiKey);
		if (!parsedKey)
			return res.status(401).json({
				status: "FAILED",
				data: { error: "Invalid API key format!" },
			});

		const { keyId, secret: apiKeySecret } = parsedKey;
		const result = await db
			.query(
				"SELECT api_keys.*, users.id AS user_id FROM api_keys JOIN users ON api_keys.user_id = users.id WHERE id = $1",
				[keyId]
			)
			.catch((error) => {
				return res.status(401).json({
					status: "FAILED",
					data: { error: "Invalid API Key." },
				});
			});

		const keyRow = result.rows[0];
		if (!keyRow)
			return res
				.status(401)
				.json({ status: "FAILED", data: { error: "API key not found!" } });

		const ok = await bcrypt.compare(apiKeySecret, keyRow.api_key);
		if (!ok)
			return res
				.status(401)
				.json({ status: "FAILED", data: { error: "Invalid API key!" } });

		req.user = {
			api_key_id: keyRow.key_id,
			via: "api_key",
			id: keyRow.user_id,
		};
		return next();

		// JWT AUTH
		//
		// const authHeader = req.headers.authorization;
		// if (authHeader?.startsWith("Bearer ")) {
		// 	const token = authHeader.split(" ")[1];

		// 	try {
		// 		const decoded = jwt.verify(token, process.env.JWT_SECRET);

		// 		req.user = {
		// 			id: decoded.id,
		// 			email: decoded.email,
		// 			via: "jwt",
		// 		};

		// 		return next();
		// 	} catch (error) {
		// 		return res
		// 			.status(403)
		// 			.json({ status: "FAILED", data: { error: "Invalid/Expired Token" } });
		// 	}
		// }
	} catch (error) {
		console.error("API key Auth Error: ", error);
		return res
			.status(500)
			.json({ status: "FAILED", data: { error: "Internal Auth Error" } });
	}
}
