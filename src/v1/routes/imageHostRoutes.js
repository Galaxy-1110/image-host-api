const express = require("express");
const apicache = require("apicache");
const router = express.Router();
const imageHostControllers = require("../../controllers/imageHostControllers");

const { upload } = require("../../middleware/upload.middleware");
const cache = apicache.middleware;

// router.get("/", cache("2 minutes"), workoutController.getAllWorkouts);
// router.get("/", workoutController.getAllWorkouts);
// router.get("/:workoutId", workoutController.getOneWorkout);
// router.get("/:workoutId/record", recordController.getRecordForWorkout);
// router.post("/", workoutController.createNewWorkout);
// router.patch("/:workoutId", workoutController.updateWorkout);
// router.delete("/:workoutId", workoutController.deleteOneWorkout);

router.post(
	"/upload",
	upload.single("image"),
	imageHostControllers.uploadSingleImage
);

router.post(
	"/upload-multiple",
	upload.array("images", 10),
	imageHostControllers.uploadMultipleImages
);
module.exports = router;
