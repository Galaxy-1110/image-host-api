import express from "express";
import v1ImageHostRoutes from "./v1/routes/imageHostRoutes.js";
import authRoutes from "./v1/routes/authRoutes.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(cookieParser());

app.use("/api/v1/", v1ImageHostRoutes);

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
