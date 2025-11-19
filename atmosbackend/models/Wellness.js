import mongoose from "mongoose";

const WellnessSchema = new mongoose.Schema({
  name: { type: String, required: true },
  stressLevel: { type: Number, required: true },
  mood: { type: String, required: true },

  pulses: [
    {
      value: { type: Number, required: true },
      createdAt: { type: Date, default: Date.now },
    },
  ],

  kudos: [
    {
      message: { type: String, required: true },
      createdAt: { type: Date, default: Date.now },
    },
  ],

  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Wellness", WellnessSchema);