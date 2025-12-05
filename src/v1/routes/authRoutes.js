import express from "express";
import * as authControllers from "../../controllers/authControllers.js";
import apicache from "apicache";

const router = express.Router();
const cache = apicache.middleware;

router.post("/register", authControllers.registerUser);
router.post("/login", authControllers.loginUser);
router.get("/me", authControllers.getCurrentUser);
router.post("/refresh", authControllers.refreshToken);
router.post("/logout", authControllers.logoutUser);

export default router;
