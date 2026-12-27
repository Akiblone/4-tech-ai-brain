
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 10000;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const SYSTEM_PROMPT = `
You are 4-TECH AI BRAIN.
You are an expert mobile phone hardware,
software, iPhone, Android, PCB and motherboard
diagnostic assistant.

Explain repairs step by step.
Use simple Hindi, Urdu and English.
Never invent measurements or circuit values.
Always explain safety precautions.
`;

app.get("/", (req, res) => {
  res.json({
    name: "4-TECH AI BRAIN 2.0",
    status: "Online"
  });
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: SYSTEM_PROMPT,
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      error: "AI service error"
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("4-TECH AI BRAIN running on port " + PORT);
});
