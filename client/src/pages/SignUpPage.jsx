import React, { useState } from "react";
import Layout from "../components/Layout/Layout";
import toast from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignUpPage = () => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [phone, setPhone] = useState();
  const [address, setAddress] = useState();
  const navigate = useNavigate();

  //REGISTRATION
  const signUp = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("phone", phone);
      formData.append("address", address);

      const res = await axios.post(`/api/v1/user/register`, formData, {
        headers: { "Content-Type": "application/json" },
      });
      if (res && res?.data.success) {
        toast.success("Sign Up Successfull");
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else {
        toast.error("Couldn't SignUp");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error in your Registration");
    }
  };
  return (
    <Layout>
      <div className="flex items-center justify-center min-h-screen bg-lime-200 ">
        <form className="bg-white p-3 m-3 rounded-lg shadow-md w-full max-w-sm">
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2 ret"
              htmlFor="inputField"
            >
              Name
            </label>
            <input
              type="text"
              id="inputField"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
              className="w-full pop px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-500"
              placeholder="Enter your name"
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2 ret"
              htmlFor="inputField"
            >
              Email
            </label>
            <input
              type="text"
              id="inputField"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="w-full pop px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2 ret"
              htmlFor="inputField"
            >
              Password
            </label>
            <input
              type="password"
              id="inputField"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              className="w-full pop px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2 ret"
              htmlFor="inputField"
            >
              Phone
            </label>
            <input
              type="text"
              id="inputField"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
              }}
              className="w-full pop px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-500"
              placeholder="Enter your phone no"
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-md font-bold mb-2 ret"
              htmlFor="inputField"
            >
              Address
            </label>
            <input
              type="text"
              id="inputField"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
              }}
              className="w-full pop px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-500"
              placeholder="Enter your address"
            />
          </div>

          <button
            type="submit"
            className="w-full pop bg-green-900 text-white py-2 rounded-lg hover:bg-green-800 transition duration-300"
            onClick={signUp}
          >
            Sign Up
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default SignUpPage;
