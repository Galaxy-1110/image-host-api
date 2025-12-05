import * as imageHostService from "../services/imageHostService.js";

export const uploadImage = async (req, res) => {
	const apiKey = req.user.api_key_id
		? { id: req.user.api_key_id, userId: req.user.id }
		: null;

	if (!apiKey)
		return res.status(401).json({
			status: "FAILED",
			data: { error: "API key missing" },
		});

	const invalidFiles = req.invalidFiles || [];
	const validFiles = req.files || [];

	if (validFiles.length === 0) {
		return res.status(400).json({
			status: "FAILED",
			data: { error: "No valid image files were uploaded." },
			invalidFiles,
		});
	}

	if (req.files.length > 10) {
		return res.status(400).json({
			status: "FAILED",
			data: { error: "Maximum upload limit is 10 images" },
		});
	}
	try {
		const baseURL = req.protocol + "://" + req.get("host");
		const results = [];

		for (const file of validFiles) {
			const fileName = file.filename;
			const original = file.originalname;
			const mime = file.mimetype;
			const size = file.size;

			const saved = await imageHostService.saveImageMetaData({
				userId: apiKey.userId,
				apiKeyId: apiKey.id,
				fileName,
				originalName: original,
				mimeType: mime,
				size,
			});
			results.push({
				id: saved.id,
				originalName: saved.original_name,
				mimeType: saved.mime_type,
				size: saved.size,
				createdAt: saved.created_at,
				url: `${baseURL}/uploads/${fileName}`,
			});
		}

		return res.status(200).json({
			status: "SUCCESS",
			data: results,
			count: results.length,
			invalidFiles,
		});
	} catch (error) {
		console.error("Upload Image Error: ", error);
		return res.status(error?.status || 500).json({
			status: "FAILED",
			data: { error: error?.message || "Error uploading file" },
		});
	}
};
