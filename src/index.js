const express = require("express");
const bodyParser = require("body-parser");
const v1ImageHostRoutes = require("./v1/routes/imageHostRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/api/v1/", v1ImageHostRoutes);

app.use("/uploads", express.static("uploads"));

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
