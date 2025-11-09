const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "agent_settings.json");
const DEFAULT_SETTINGS = {
  agentName: "Clover AI Assistant",
  greeting: "Hello! Welcome to The Green Kitchen. How may I help you today?",
  voiceType: "female-friendly",
  voiceSpeed: 1.0,
  language: "en-US",
  responseStyle: "professional",
  enabledFeatures: {
    orderTaking: true,
    reservations: true,
    menuInfo: true,
    hoursInfo: true,
    deliveryTracking: true
  },
  customPrompt: "You are a helpful AI receptionist for The Green Kitchen, a healthy food restaurant...",
  maxResponseTime: 3,
  fallbackToHuman: true
};

function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({settings: DEFAULT_SETTINGS, agents: []}, null, 2));
  }
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (e) {
    return {settings: DEFAULT_SETTINGS, agents: []};
  }
}

function writeData(obj) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(obj, null, 2));
}

const app = express();
app.use(cors());
app.use(bodyParser.json());

// GET settings
app.get("/api/agent/settings", (req, res) => {
  const data = readData();
  res.json({settings: data.settings});
});

// POST save settings
app.post("/api/agent/settings", (req, res) => {
  const payload = req.body;
  // optional: validate payload fields here
  const data = readData();
  data.settings = payload;
  writeData(data);
  res.json({success: true, settings: data.settings});
});

// POST create agent
app.post("/api/agent/create", (req, res) => {
  const {name, email, phone} = req.body || {};
  if (!name || !email) {
    return res.status(400).json({error: "name and email required"});
  }
  const data = readData();
  if (data.agents.some(a => a.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({error: "User with this email already exists"});
  }
  const newAgent = {
    id: data.agents.length + 1,
    name,
    email,
    phone: phone || "",
    agent_id: `agent_${data.agents.length + 1}`
  };
  data.agents.push(newAgent);
  // optionally set settings for new agent
  data.settings = {
    ...DEFAULT_SETTINGS,
    agentName: name,
    greeting: `Hello! I'm ${name}, your AI assistant. How can I help you today?`,
    customPrompt: `You are ${name}, an AI assistant. Contact: ${email}${phone ? ` | Phone: ${phone}` : ''}`
  };
  writeData(data);
  res.json({success: true, agent: newAgent, settings: data.settings});
});

// mock voices
app.get("/api/voices", (req, res) => {
  res.json({voices: [
    {id: "voice_1", name: "Adrian"},
    {id: "voice_2", name: "Sofia"}
  ]});
});

// mock test voice
app.post("/api/voice/test", (req, res) => {
  res.json({success: true, message: "Voice test triggered", payload: req.body});
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
