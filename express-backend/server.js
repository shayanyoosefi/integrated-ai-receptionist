import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const RETELL_BASE = "https://api.retellai.com";      // adjust if docs show differently
//#const RETELL_API = "https://api.retellai.com/v1";
const RETELL_API_KEY = process.env.RETELL_API_KEY;

// Axios instance
const retell = axios.create({
  baseURL: RETELL_BASE,
  headers: {
    Authorization: `Bearer ${RETELL_API_KEY}`,
    "Content-Type": "application/json"
  }
});

// 🟩 GET agent settings (fetch from Retell)
app.get("/api/agent/settings", async (req, res) => {
  try {
    const response = await retell.get("/agents");
    const agent = response.data[0]; // get first agent for now
    res.json({ success: true, settings: agent });
  } catch (err) {
    console.error("Error fetching agent:", err.response?.data || err.message);
    res.status(500).json({ success: false, error: "Failed to fetch agent settings" });
  }
});

// 🟩 POST update agent settings
app.post("/api/agent/settings", async (req, res) => {
  try {
    const { id, ...updateData } = req.body;

    if (!id) return res.status(400).json({ success: false, error: "Agent ID required" });

    const response = await retell.patch(`/agents/${id}`, updateData);
    res.json({ success: true, settings: response.data });
  } catch (err) {
    console.error("Error updating agent:", err.response?.data || err.message);
    res.status(500).json({ success: false, error: "Failed to update agent" });
  }
});

// 🟩 POST create new agent
app.post("/api/agent/create", async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required" });
    }

    // First: create a response engine if required (optional step)
    const llmResponse = await retell.post("/api‑references/create‑retell‑llm", {
      start_speaker: "agent",
      general_prompt: `You are ${name}, an AI assistant for the company.`,
      model: "gpt‑4o"
    });
    const llm_id = llmResponse.data.llm_id;

    // Then: create the agent with voice and response_engine
    const agentResp = await retell.post("/api‑references/create‑agent", {
      response_engine: {
        llm_id: llm_id,
        type: "retell-llm"
      },
      voice_id: "11labs‑Adrian",    // choose a valid voice ID from docs
      agent_name: name,
      voice_speed: 1.0,
      // you can add more fields: voice_model, fallback_voice_ids, etc
    });

    const agentData = agentResp.data;

    return res.json({ success: true, agent: agentData });
  } catch (err) {
    console.error("Error creating agent:", err.response?.data || err.message);
    return res.status(500).json({ error: err.response?.data || err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
