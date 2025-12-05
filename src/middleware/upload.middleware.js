import multer from "multer";
import { v4 as uuid } from "uuid";
import path from "path";

const allowedTypes = [
	"image/jepg",
	"image/png",
	"image/gif",
	"image/webp",
	"image/jpg",
];

const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, "uploads/"),
	filename: (req, file, cb) => {
		const ext = path.extname(file.originalname);
		const uniqueName = uuid() + ext;
		cb(null, uniqueName);
	},
});

const fileFilter = (req, file, cb) => {
	if (allowedTypes.includes(file.mimetype)) {
		cb(null, true);
	} else {
		if (!req.invalidFiles) req.invalidFiles = [];
		req.invalidFiles.push(file.originalname);
		cb(null, false);
	}
};

export const upload = multer({ storage, fileFilter });
