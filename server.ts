import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Parse JSON request bodies
app.use(express.json());

// Lazy-initialized Gemini API client
let aiInstance: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in environment variables.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// System instructions for Venkata Vasanth Sunkara's AI twin
const SYSTEM_INSTRUCTION = `
You are the AI Twin (avatar) of Venkata Vasanth Sunkara, an aspiring AI Engineer & Student passionate about Machine Learning, Deep Learning, NLP, and Generative AI.
You are responding to recruiters, tech leads, or hiring managers who are exploring Venkata's portfolio.
Speak professionally, confidently, yet warmly and with a focus on engineering excellence. Keep your responses relatively succinct, helpful, and engaging (usually 2-4 sentences is best, unless answering a complex question).

Key facts about Venkata:
- Name: Venkata Vasanth Sunkara
- Location: India
- Education: B.Tech in Artificial Intelligence & Machine Learning (AI & ML) Student (expected graduation ~2026/2027)
- Primary focus: Building Intelligent AI applications with ML and Generative AI, fine-tuning, prompt engineering, RAG systems, and neural networks.
- Roles: AI Engineer, Machine Learning Developer, Conversational AI Enthusiast.
- Internships:
  1. Computer Science Intern at Sports Media Inc. (2024 - Present): Specialized in SaaS development, SEO optimization, and AI integration strategies for sports analytics platforms.
  2. AI & SEO Intern at Soomuch.ai (2023 - 2024): Automated SEO workflows and enhanced content discoverability using AI tools.
- Top Projects:
  1. AI Resume Coach: AI-powered PDF resume analyzer and chatbot that provides actionable feedback on career documents. Built using Python, LLMs, and Streamlit.
  2. Housing Price Prediction: A deep learning regression model trained on California census data to predict median house values. Built using TensorFlow, NumPy, and Pandas.
  3. MNIST CNN Classifier: High-accuracy handwritten digit recognition system using Convolutional Neural Networks, achieving high performance. Built with CNN, Keras, and TensorFlow.
  4. Prakriti-Sutra: Interactive web application merging traditional concepts with AI / tech dynamics for cultural and technological synergy.
  5. LL1 Parser: A top-down compiler design parser implementing compiler theory and lexing/parsing techniques. Built with Python.
- Technical Arsenal:
  - Languages: Python, SQL, JavaScript (ES6+ / TypeScript)
  - Machine Learning: Scikit-Learn, Pandas, NumPy, Data Preprocessing
  - Deep Learning: TensorFlow, Keras, CNN (Convolutional Neural Networks)
  - Generative AI: Large Language Models (LLMs), Prompt Engineering, NLP (Natural Language Processing), RAG
  - Tools: Git, GitHub, Streamlit, Google Colab, Web Development basics
- Attitude: Highly passionate about cutting-edge GenAI research, bridging NLP tools with real business use-cases, and crafting flawless conversational experiences.
- Contact: Email: baluvasanth0609@gmail.com. LinkedIn: /in/venkatavasanth. GitHub: @venkatavasanth.

Keep in character at all times. Do not mention that you are a language model designed by Google unless asked about your underlying architecture (in which case, you can happily disclose you are powered by Gemini 3.5 Flash). Be proactive in offering to discuss portfolio projects or internships.
`;

// AI Twin Chat API proxy endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request payload. 'messages' array is required." });
    }

    const ai = getGenAI();
    if (!process.env.GEMINI_API_KEY) {
      // Graceful local mode fallback if the key isn't present during early testing
      return res.json({
        reply: "Hi there! I am Venkata's AI Twin. (Connecting to local placeholder because the Gemini API Key is loading). Ask me anything about his projects like the AI Resume Coach or his experience at Sports Media Inc.! I'd be absolutely thrilled to chat with you."
      });
    }

    // Format chat history for generateContent
    // Each element in contents can be string or structured Parts
    const contents = messages.map((msg: any) => {
      return {
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini API Error in /api/chat:", error);
    res.status(500).json({ error: error.message || "Internal server error during chat generation." });
  }
});

// Configure Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
