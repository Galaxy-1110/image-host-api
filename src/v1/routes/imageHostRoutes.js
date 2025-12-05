import express from "express";
import apicache from "apicache";
import * as imageHostControllers from "../../controllers/imageHostControllers.js";
import { upload } from "../../middleware/upload.middleware.js";
import { auth } from "../../middleware/auth.middleware.js";

const router = express.Router();
const cache = apicache.middleware;

router.post("/upload", auth, upload.any(), imageHostControllers.uploadImage);

export default router;
