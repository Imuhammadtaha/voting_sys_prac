import React, { useState } from "react";
import Layout from "../components/Layout/Layout";
import toast from "react-hot-toast";
import axios from "axios";
import { useAuth } from "../context/auth.js";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const [auth, setAuth] = useAuth();
  const navigate = useNavigate();

  const loginHandle = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);
      const res = await axios.post(`/api/v1/user/login`, formData, {
        headers: { "Content-Type": "application/json" },
      });
      if (res?.data?.success) {
        toast.success("Login Successfull");
        setAuth({
          ...auth,
          user: res.data.user,
          token: res.data.token,
        });
        localStorage.setItem("auth", JSON.stringify(res.data));
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error In Logging");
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

          <button
            type="submit"
            className="w-full pop bg-green-900 text-white py-2 rounded-lg hover:bg-green-800 transition duration-300"
            onClick={loginHandle}
          >
            Login
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default LoginPage;
