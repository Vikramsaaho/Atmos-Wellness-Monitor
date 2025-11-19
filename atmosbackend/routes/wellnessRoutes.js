// routes/wellnessRoutes.js
import express from "express";
import Wellness from "../models/Wellness.js";

const router = express.Router();

/* ===============================
   SAVE ALL DATA (wellness + pulse + kudos)
   POST /api/wellness/saveAll
================================ */
router.post("/saveAll", async (req, res) => {
  try {
    const { name, stressLevel, mood, pulses, kudos } = req.body;

    // Create new Wellness entry
    const newEntry = new Wellness({
      name,
      stressLevel,
      mood,
      pulses: Array.isArray(pulses) ? pulses : [],
      kudos: Array.isArray(kudos) ? kudos : [],
    });

    const saved = await newEntry.save();

    // Emit live update via socket.io
    const io = req.app.get("io");
    io.emit("newWellnessData", saved);

    return res.status(200).json({
      message: "Saved successfully!",
      newEntry: saved,
    });
  } catch (error) {
    console.error("❌ Error in /saveAll:", error);
    return res.status(500).json({ error: "Server error" });
  }
});

/* ===============================
   GET ALL ENTRIES (oldest first)
   GET /api/wellness
================================ */
router.get("/", async (req, res) => {
  try {
    const list = await Wellness.find().sort({ createdAt: 1 }); // oldest first
    res.json(list);
  } catch (error) {
    console.error("❌ Error fetching wellness data:", error);
    res.status(500).json({ error: "Error fetching data" });
  }
});

export default router;
