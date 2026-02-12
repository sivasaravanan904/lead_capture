const express = require("express");
const cors = require("cors");
const axios = require("axios");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

let leads = [];

// web url
const WEBHOOK_URL = "https://webhook.site/f39eca80-8737-4c18-8ec9-1a5acacd8ead";

// post
app.post("/leads", async (req, res) => {
  try {
    const newLead = {
      id: uuidv4(),
      ...req.body,
      created_at: new Date().toISOString(),
    };

    leads.push(newLead);
    
    await axios.post(WEBHOOK_URL, {
      name: newLead.name,
      email: newLead.email,
      source: newLead.source,
      created_at: newLead.created_at,
    });

    res.status(201).json(newLead);
  } catch (err) {
    res.status(500).json({ message: "Webhook failed", error: err.message });
  }
});

// get all
app.get("/leads", (req, res) => {
  res.json(leads);
});

// get by id
app.get("/leads/:id", (req, res) => {
  const lead = leads.find((l) => l.id === req.params.id);
  res.json(lead);
});

app.listen(5000, () => console.log("Server running on 5000"));