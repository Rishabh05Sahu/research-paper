import mongoose, { Schema } from "mongoose";

const PaperSchema = new Schema(
  {
    title: { type: String, required: true },
    firstAuthor: { type: String, required: true },
    researchDomain: {
      type: String,
      enum: [
        "Computer Science",
        "Biology",
        "Physics",
        "Chemistry",
        "Mathematics",
        "Social Sciences",
      ],
      required: true,
    },
    readingStage: {
      type: String,
      enum: [
        "Abstract Read",
        "Introduction Done",
        "Methodology Done",
        "Results Analyzed",
        "Fully Read",
        "Notes Completed",
      ],
      required: true,
    },
    citationCount: { type: Number, default: 0 },
    impactScore: {
      type: String,
      enum: ["High Impact", "Medium Impact", "Low Impact", "Unknown"],
      required: true,
    },
    dateAdded: { type: Date, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Paper ||
  mongoose.model("Paper", PaperSchema);
