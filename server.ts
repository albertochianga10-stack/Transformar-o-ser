import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Parse JSON request bodies
app.use(express.json());

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("⚠️ GEMINI_API_KEY não encontrada no ambiente. O aplicativo usará o banco de dados embutido como fallback.");
}

// API Routes
app.post("/api/explain", async (req, res) => {
  const { reference, text } = req.body;

  if (!reference || !text) {
    return res.status(400).json({ error: "Parâmetros 'reference' e 'text' são obrigatórios." });
  }

  // If Gemini client is not initialized, return offline status so frontend uses local fallback
  if (!ai) {
    return res.status(503).json({ 
      error: "Serviço de IA temporariamente indisponível. Usando conteúdo embutido.",
      useFallback: true 
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Explique o versículo ${reference} — "${text}". Forneça uma explicação em português que seja calorosa, espiritualmente profunda e pastoral.`,
      config: {
        systemInstruction: "Você é um estudioso bíblico cristão e pastor. Responda sempre em português. Seja claro, acolhedor, edificante e teologicamente preciso.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            explanation: {
              type: Type.STRING,
              description: "Uma explicação detalhada do significado espiritual do versículo, dividida em 2 a 3 parágrafos."
            },
            practicalApplication: {
              type: Type.STRING,
              description: "Aplicações práticas para a vida do leitor no dia a dia hoje, escrita em 1 a 2 parágrafos de forma inspiradora."
            },
            historicalContext: {
              type: Type.STRING,
              description: "Contexto histórico resumido: quem escreveu, para quem foi escrito, por que e as circunstâncias da época (1 parágrafo)."
            }
          },
          required: ["explanation", "practicalApplication", "historicalContext"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Resposta da IA vazia.");
    }

    // Parse and return the JSON
    const parsedResult = JSON.parse(resultText);
    res.json(parsedResult);
  } catch (error) {
    console.error("Erro na chamada da API do Gemini:", error);
    res.status(500).json({ 
      error: "Falha ao gerar explicação por IA. Usando conteúdo embutido.",
      useFallback: true 
    });
  }
});

// Setup Vite Dev Server / Static Assets
async function initServer() {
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
    console.log(`🚀 Servidor de Estudo Bíblico rodando em http://localhost:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Erro ao iniciar o servidor:", err);
});
