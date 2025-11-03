import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const conncectDB = async () => {
  try {
    const con = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Congratulations Database Connected at ${con.connection.host}`);
  } catch (error) {
    console.log(`Error  in Connecting DB ${error}`);
  }
};

export default conncectDB;
