import voteModel from "../models/voteModel.js";

export const castVote = async (req, res) => {
  try {
    const userId = req.user._id;
    const { paCandidate, naCandidate } = req.body;

    if (!paCandidate || !naCandidate) {
      return res.status(400).send({
        success: false,
        message: "To cast a vote, both PA and NA candidates are required.",
      });
    }

    if (!userId) {
      return res.status(400).send({
        success: false,
        message: "User should be registered to cast a vote.",
      });
    }

    // Check if the user has already voted
    const alreadyVoted = await voteModel.findOne({ user: userId });
    if (alreadyVoted) {
      return res.status(400).send({
        success: false,
        message: "You have already voted.",
      });
    }

    // Cast the new vote
    const newVote = new voteModel({
      user: userId,
      paCandidate,
      naCandidate,
    });

    await newVote.save();

    res.status(201).send({
      success: true,
      message: "Vote cast successfully.",
      vote: newVote,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error in casting vote.",
      error: error.message,
    });
  }
};
