const imageHostService = require("../services/imageHostService");
const path = require("path");

const uploadSingleImage = async (req, res) => {
	if (!req.file) {
		return res.status(400).send({
			status: "FAILED",
			data: { error: "No file uploaded" },
		});
	}

	try {
		const fileName = path.parse(req.file.filename).name;
		const fileExt = path.parse(req.file.filename).ext.slice(1);

		const savedImage = await imageHostService.uploadSingleImage(
			fileName,
			fileExt
		);

		const baseURL = req.protocol + "://" + req.get("host");

		return res.status(200).send({
			status: "SUCCESS",
			data: {
				id: savedImage.id,
				url: `${baseURL}/uploads/${fileName}.${fileExt}`,
			},
		});
	} catch (error) {
		return res.status(error?.status || 500).json({
			status: "FAILED",
			data: { error: error?.message || "Error uploading file" },
		});
	}
};

const uploadMultipleImages = async (req, res) => {};
module.exports = {
	uploadSingleImage,
	uploadMultipleImages,
};
