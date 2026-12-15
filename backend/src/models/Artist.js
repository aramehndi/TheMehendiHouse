const mongoose = require("mongoose");

const artistSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    bio: { type: String, default: "", maxlength: 2000 },
    city: { type: String, required: true, trim: true },
    experienceYears: { type: Number, min: 0, default: 0 },
    startingPrice: { type: Number, min: 0, required: true },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    specialties: [{ type: String, trim: true }],
    portfolioImages: [{ type: String, trim: true }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

artistSchema.index({ city: 1, isActive: 1 });
module.exports = mongoose.model("Artist", artistSchema);
