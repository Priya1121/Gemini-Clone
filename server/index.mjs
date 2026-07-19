import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

console.log(
  "Server cwd:",
  process.cwd(),
  "GEMINI key present:",
  Boolean(process.env.GEMINI_API_KEY)
);

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    hasKey: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Gemini Endpoint
app.post("/api/gemini", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        error: "Prompt is required",
      });
    }

    const response = await ai.models.generateContent({
      model: "models/gemini-3-flash-preview",
      contents: prompt,
    });

    res.json({
      text: response.text,
    });
    console.log(res)
  } catch (err) {
    console.error("Gemini Error:", err);

    res.status(500).json({
      error: err.message,
      status: err.status,
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});