import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import Navbar from "../section-2/navbar";
import { Profileinfo } from "../Allcontext/Profileinfo";

function Register() {
  const [userName, setUserName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [bioData, setBioData] = useState("");

  const { addProfile } = useContext(Profileinfo);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!userName || !phoneNumber || !emailId || !password || !confirmPassword || !bioData) {
      alert("⚠️ Please fill all the fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    const newProfile = {
      username: userName,
      phonenumber: phoneNumber,
      emailid: emailId,
      biodata: bioData, // ✅ fixed key name
    };

    addProfile(newProfile);

    alert(`❤️ Welcome to Organic Indoor Plant Shop, ${userName}!`);

    // Reset form
    setUserName("");
    setPhoneNumber("");
    setEmailId("");
    setBioData("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center min-h-screen bg-linear-to-r from-[#f1fff0] to-[#d8ffd2]">
        <div className="w-[90%] sm:w-[400px] flex flex-col items-center justify-center bg-[#D7FFCD] rounded-3xl shadow-lg p-10 hover:shadow-green-200 transition-all duration-300 ease-in-out">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full text-left">
            {/* Username */}
            <label htmlFor="username" className="text-black font-semibold hover:text-[#5f8751] transition-all duration-300">
              Username:
            </label>
            <input
              type="text"
              id="username"
              placeholder="Username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="rounded-3xl border-2 border-[#27870a] p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300"
            />

            {/* Phone */}
            <label htmlFor="pnumber" className="text-black font-semibold hover:text-[#5f8751] transition-all duration-300">
              Phone Number:
            </label>
            <input
              type="number"
              id="pnumber"
              placeholder="Phone Number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="rounded-3xl border-2 border-[#27870a] p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300"
            />

            {/* Email */}
            <label htmlFor="email" className="text-black font-semibold hover:text-[#5f8751] transition-all duration-300">
              Email Id:
            </label>
            <input
              type="email"
              id="email"
              placeholder="Email Id"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              className="rounded-3xl border-2 border-[#27870a] p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300"
            />

            {/* Password */}
            <label htmlFor="password" className="text-black font-semibold hover:text-[#5f8751] transition-all duration-300">
              Password:
            </label>
            <input
              type="password"
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-3xl border-2 border-[#27870a] p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300"
            />

            {/* Confirm Password */}
            <label htmlFor="confirm-password" className="text-black font-semibold hover:text-[#5f8751] transition-all duration-300">
              Confirm Password:
            </label>
            <input
              type="password"
              id="confirm-password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="rounded-3xl border-2 border-[#27870a] p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300"
            />

            {/* Bio */}
            <label htmlFor="biodata" className="text-black font-semibold hover:text-[#5f8751] transition-all duration-300">
              Brand Details:
            </label>
            <input
              type="text"
              id="biodata"
              placeholder="Enter your Brand details"
              value={bioData}
              onChange={(e) => setBioData(e.target.value)}
              className="rounded-3xl border-2 border-[#27870a] p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300"
            />

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#3eea05] hover:bg-[#3c9e1c] text-black font-bold py-2 rounded-3xl transition-transform transform hover:scale-105 duration-300"
            >
              Register
            </button>
          </form>

          {/* Forget + Remember */}
          <div className="flex items-center justify-between w-full mt-3 text-sm text-black">
            <button className="hover:text-[#027211] transition-all duration-300">Forget Password?</button>
            <label htmlFor="remember-me" className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" id="remember-me" className="accent-green-600" />
              Remember me
            </label>
          </div>

          {/* Social Login */}
          <div className="mt-5 flex flex-col gap-3 w-full">
            <div className="bg-white rounded-3xl h-10 flex items-center justify-center shadow hover:shadow-green-300 transition-all duration-300 cursor-pointer">
              <img src=""
              alt=""
               className="w-5 h-5 mr-2" />
              <p className="text-black font-semibold">Register with Google</p>
            </div>
            <div className="bg-white rounded-3xl h-10 flex items-center justify-center shadow hover:shadow-green-300 transition-all duration-300 cursor-pointer">
              <img src=""
               alt=""
                className="w-5 h-5 mr-2" />
              <p className="text-black font-semibold">Register with Apple</p>
            </div>
          </div>

          {/* Login link */}
          <div className="mt-5 text-sm">
            <p>
              Already have an account?{" "}
              <Link to="/login" className="text-[#027211] font-semibold hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
