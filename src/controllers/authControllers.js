import * as authService from "../services/authService.js";
import {
	generateAccessToken,
	generateRefreshToken,
	verifyAccessToken,
	verifyRefreshToken,
} from "../utils/jwt.js";

export const registerUser = async (req, res) => {
	if (!req.body) {
		return res.status(400).json({
			status: "FAILED",
			data: { error: "No data provided" },
		});
	}

	const { username, email, password } = req.body;

	if (!username || !email || !password) {
		return res.status(400).json({
			status: "FAILED",
			data: { error: "Username, email and password are required" },
		});
	}

	try {
		const user = await authService.createUser({ username, email, password });

		return res.status(201).json({
			status: "SUCCESS",
			data: {
				user,
			},
		});
	} catch (err) {
		return res.status(500).json({
			status: "FAILED",
			data: { error: err?.message || "Error Creating User" },
		});
	}
};

export const loginUser = async (req, res) => {
	const { email, password } = req.body;

	if (!email || !password) {
		return res.status(400).json({
			status: "FAILED",
			data: { error: "Email and password are required" },
		});
	}

	try {
		const user = await authService.authenticateUser({ email, password });

		if (!user) {
			return res.status(401).json({
				status: "FAILED",
				data: { error: "Invalid email or password" },
			});
		}

		const accessToken = generateAccessToken(user);
		const refreshToken = generateRefreshToken(user);

		res.cookie("refreshToken", refreshToken, {
			httpOnly: true,
			sameSite: "strict",
			secure: false,
			maxAge: 7 * 24 * 60 * 60 * 1000,
		});
		return res.status(200).json({
			status: "SUCCESS",
			data: {
				accessToken: accessToken,
				user,
			},
		});
	} catch (err) {
		return res.status(500).json({
			status: "FAILED",
			data: { error: err?.message || "Error Logging In User" },
		});
	}
};

export function getCurrentUser(req, res) {
	const authHeader = req.headers["authorization"];
	const token = authHeader && authHeader.split(" ")[1];

	if (!token) return res.status(401);

	const payload = verifyAccessToken(token);

	return res.status(200).json({
		status: "SUCCESS",
		data: {
			id: payload.id,
			username: payload.username,
		},
	});
}

export async function refreshToken(req, res) {
	const token = req.cookies.refreshToken;
	if (!token)
		return res
			.status(401)
			.json({ status: "FAILED", data: { error: "No Token" } });

	try {
		const payload = verifyRefreshToken(token);
		console.log(payload);
		const accessToken = generateAccessToken(
			{
				id: payload.id,
				username: payload.username,
			},
			process.env.JWT_SECRET,
			{ expiresIn: "15m" }
		);
		return res.status(200).json({ status: "SUCCESS", data: { accessToken } });
	} catch {
		return res
			.status(403)
			.json({ status: "FAILED", data: { error: "Invalid Token" } });
	}
}

export async function logoutUser(req, res) {
	res.clearCookie("refreshToken");
	res.json({ message: "Logged Out" });
}
