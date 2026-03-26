const path = require("path");
const prisma = require("../config/db");
const { extractText } = require("../services/fileParser");
const { analyzeResume } = require("../services/analyzer");

/**
 * POST /api/resume/upload
 */
async function uploadAndAnalyze(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded. Please upload a PDF or DOCX resume." });
    }

    const jobDescription = req.body.jobDescription;
    if (!jobDescription || jobDescription.trim().length === 0) {
      return res.status(400).json({ error: "Job description is required." });
    }

    // Extract text
    const filePath = path.resolve(req.file.path);
    const resumeText = await extractText(filePath);

    // Run analysis
    const result = analyzeResume(resumeText, jobDescription);

    // Persist
    const analysis = await prisma.resumeAnalysis.create({
      data: {
        userId: req.user.id,
        filename: req.file.filename,
        originalName: req.file.originalname,
        jobDescription,
        score: result.score,
        matchedKeywords: result.matchedKeywords,
        missingKeywords: result.missingKeywords,
        strengths: result.strengths,
        weaknesses: result.weaknesses,
        suggestions: result.suggestions,
      },
    });

    return res.status(200).json({
      message: "Analysis complete",
      analysis: {
        id: analysis.id,
        score: result.score,
        matchedKeywords: result.matchedKeywords,
        missingKeywords: result.missingKeywords,
        strengths: result.strengths,
        weaknesses: result.weaknesses,
        suggestions: result.suggestions,
        resumeFile: analysis.originalName,
        createdAt: analysis.createdAt,
      },
    });
  } catch (err) {
    console.error("Upload & Analyze Error:", err);
    return res.status(500).json({ error: "Internal server error. " + err.message });
  }
}

/**
 * GET /api/resume/analyses
 */
async function listAnalyses(req, res) {
  try {
    const analyses = await prisma.resumeAnalysis.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        originalName: true,
        score: true,
        jobDescription: true,
        createdAt: true,
      },
    });
    return res.status(200).json(analyses);
  } catch (err) {
    console.error("List Analyses Error:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
}

/**
 * GET /api/resume/analyses/:id
 */
async function getAnalysis(req, res) {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid analysis ID." });
    }
    const analysis = await prisma.resumeAnalysis.findFirst({
      where: { id, userId: req.user.id },
    });
    if (!analysis) {
      return res.status(404).json({ error: "Analysis not found." });
    }
    return res.status(200).json(analysis);
  } catch (err) {
    console.error("Get Analysis Error:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
}

/**
 * DELETE /api/resume/analyses/:id
 */
async function deleteAnalysis(req, res) {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid analysis ID." });
    }
    const analysis = await prisma.resumeAnalysis.findFirst({
      where: { id, userId: req.user.id },
    });
    if (!analysis) {
      return res.status(404).json({ error: "Analysis not found." });
    }
    await prisma.resumeAnalysis.delete({ where: { id } });
    return res.status(200).json({ message: "Analysis deleted." });
  } catch (err) {
    console.error("Delete Analysis Error:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
}

module.exports = { uploadAndAnalyze, listAnalyses, getAnalysis, deleteAnalysis };
