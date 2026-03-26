const express = require("express");
const upload = require("../middleware/upload");
const { authenticate } = require("../middleware/auth");
const {
  uploadAndAnalyze,
  listAnalyses,
  getAnalysis,
  deleteAnalysis,
} = require("../controllers/resumeController");

const router = express.Router();

// All resume routes require authentication
router.use(authenticate);

router.post("/upload", upload.single("resume"), uploadAndAnalyze);
router.get("/analyses", listAnalyses);
router.get("/analyses/:id", getAnalysis);
router.delete("/analyses/:id", deleteAnalysis);

module.exports = router;
