const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Event = require('./models/Event');

const app = express();
app.use(cors());
app.use(express.json());

// 2. Local Connection
mongoose.connect("mongodb://127.0.0.1:27017/calendarDB")
  .then(() => console.log("✅ Local MongoDB Connected"))
  .catch(err => console.error("❌ Connection Error:", err.message));

// 3. Routes
app.get('/api/events', async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/events', async (req, res) => {
  try {
    const newEvent = new Event(req.body);
    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = 5000;
app.listen(PORT, "127.0.0.1", () => {
  console.log(`🚀 Local Server running at http://127.0.0.1:${PORT}`);
});