import userModel from "../models/userModel.js";
import { comparePassword, hashPassword } from "../helpers/authHelper.js";
import JWT from "jsonwebtoken";

export const SignUpController = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    const alreadyExist = await userModel.findOne({ email });
    if (alreadyExist) {
      return res.status(300).send({
        success: true,
        message: "Email is already registered",
      });
    }
    if (!name || !email || !password || !phone || !address) {
      return res.status(409).send({
        success: false,
        message: "Every field is mandatory",
      });
    }

    const hashedPassword = await hashPassword(password);

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
    });
    await newUser.save();
    res.status(201).send({
      success: true,
      message: "User Registered Successfully",
      newUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Your Registration",
      error: error.message,
    });
  }
};

export const LoginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(409).send({
        success: false,
        message: "Email or Password is missing",
      });
    }
    const exist = await userModel.findOne({ email });
    if (!exist) {
      return res.status(204).send({
        success: false,
        message: "User With This Emil Doesn't Exist",
      });
    }
    const match = await comparePassword(password, exist.password);
    if (!match) {
      return res.status(204).send({
        success: false,
        message: "Email or Password is Incorrect",
      });
    }
    const token = JWT.sign({ _id: exist._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.status(201).send({
        success:true,
        message:"Login Successfull",
        token,
        user:{
            _id:exist._id,
            name:exist.name,
            email:exist.email,
            phone:exist.phone,
            address:exist.address,
        }
    })
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In Logging",
      error: error.message,
    });
  }
};
