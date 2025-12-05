import jwt from "jsonwebtoken";

export const generateAccessToken = (user) => {
	return jwt.sign(
		{ id: user.id, username: user.username },
		process.env.JWT_SECRET,
		{ expiresIn: "15m" }
	);
};

export const generateRefreshToken = (user) => {
	return jwt.sign(
		{ id: user.id, username: user.username },
		process.env.JWT_REFRESH_SECRET,
		{
			expiresIn: "7d",
		}
	);
};

export const verifyRefreshToken = (token) => {
	return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
};

export const verifyAccessToken = (token) => {
	return jwt.verify(token, process.env.JWT_SECRET);
};
