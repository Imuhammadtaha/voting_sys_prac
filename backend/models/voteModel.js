import mongoose from "mongoose";

const voteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    paCandidate: {
      type: String,
      required: true,
    },
    naCandidate: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Vote", voteSchema);
