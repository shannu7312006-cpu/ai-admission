import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { analyzeEssay, DEFAULT_WEIGHTS } from "./src/lib/scorer";
import { runDatasetEvaluation } from "./src/lib/evaluator";
import { BENCHMARK_DATASET } from "./src/data/benchmarkDataset";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "AI Admissions Essay Detector", timestamp: new Date().toISOString() });
  });

  // Analyze endpoint
  app.post("/api/analyze", (req, res) => {
    try {
      const { essayText, weights } = req.body;
      if (!essayText || typeof essayText !== "string") {
        return res.status(400).json({ error: "Missing or invalid essayText" });
      }

      const activeWeights = { ...DEFAULT_WEIGHTS, ...(weights || {}) };
      const report = analyzeEssay(essayText, activeWeights);
      res.json(report);
    } catch (err: unknown) {
      console.error("Analysis Error:", err);
      res.status(500).json({ error: "Failed to analyze essay", details: err instanceof Error ? err.message : String(err) });
    }
  });

  // Evaluation endpoint
  app.get("/api/evaluate", (req, res) => {
    try {
      const evaluation = runDatasetEvaluation(BENCHMARK_DATASET);
      res.json(evaluation);
    } catch (err: unknown) {
      console.error("Evaluation Error:", err);
      res.status(500).json({ error: "Failed to run evaluation", details: err instanceof Error ? err.message : String(err) });
    }
  });

  // Dataset endpoint
  app.get("/api/dataset", (req, res) => {
    res.json(BENCHMARK_DATASET);
  });

  // Documentation endpoint
  app.get("/api/docs/:docName", (req, res) => {
    const docName = req.params.docName.toUpperCase();
    const allowedDocs = ["README", "ARCHITECTURE", "DATASET", "MODEL", "TESTING", "LIMITATIONS"];
    
    if (!allowedDocs.includes(docName)) {
      return res.status(404).json({ error: "Document not found" });
    }

    const filePath = path.join(process.cwd(), `${docName}.md`);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf-8");
      res.json({ docName, content });
    } else {
      res.status(404).json({ error: "File not found on disk" });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
