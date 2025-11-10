import React from "react";
import { Link } from "react-router-dom";
import Googlelogo from "../../assets/google.png";
import Appellogo from "../../assets/apple-logo.png";
import Navbar from "../section-2/navbar";

const Login = () => {
  return (
    <>

    <Navbar />
      <div className="flex justify-center items-center min-h-screen bg-linear-to-r from-[#f1fff0] to-[#d8ffd2]">
        {/* CENTERED LOGIN PANEL */}
        <div className="w-[90%] sm:w-[400px] flex flex-col items-center justify-center bg-[#D7FFCD] rounded-3xl shadow-lg p-10 hover:shadow-green-200 transition-all duration-300 ease-in-out">
          
          <form className="flex flex-col gap-5 items-center justify-center text-left w-full">
            <label
              htmlFor="username"
              className="text-black font-semibold hover:text-[#5f8751] transition-all duration-300 ease-in-out"
            >
              Username:
            </label>
            <input
              type="text"
              id="username"
              name="username"
              required
              className="rounded-3xl border-2 border-[#27870a] p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300 ease-in-out"
            />

            <label
              htmlFor="pnumber"
              className="text-black font-semibold hover:text-[#5f8751] transition-all duration-300 ease-in-out"
            >
              Phone Number:
            </label>
            <input
              type="number"
              id="pnumber"
              name="pnumber"
              required
              className="rounded-3xl border-2 border-[#27870a] p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300 ease-in-out"
            />

            <label
              htmlFor="password"
              className="text-black font-semibold hover:text-[#5f8751] transition-all duration-300 ease-in-out"
            >
              Password:
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              className="rounded-3xl border-2 border-[#27870a] p-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300 ease-in-out"
            />

            <button
              type="submit"
              className="w-full bg-[#3eea05] hover:bg-[#3c9e1c] text-black font-bold py-2 rounded-3xl transition-transform transform hover:scale-105 duration-300"
            >
              Login
            </button>
          </form>

          {/* REMEMBER ME */}
          <div className="flex items-center justify-between w-full mt-3 text-sm text-black">
            <label htmlFor="remember-me" className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember-me"
                name="remember-me"
                className="accent-green-600 cursor-pointer"
              />
              Remember me
            </label>
            <p className="hover:text-[#027211] cursor-pointer transition-all duration-300">
              Forget password?
            </p>
          </div>

          {/* SOCIAL LOGIN */}
          <div className="mt-5 flex flex-col gap-3 w-full">
            <div className="bg-white rounded-3xl h-10 flex items-center justify-center shadow hover:shadow-green-300 transition-all duration-300 cursor-pointer">
              <img src={Googlelogo} alt="Google" className="w-5 h-5 mr-2" />
              <p className="text-black font-semibold">Login with Google</p>
            </div>
            <div className="bg-white rounded-3xl h-10 flex items-center justify-center shadow hover:shadow-green-300 transition-all duration-300 cursor-pointer">
              <img src={Appellogo} alt="Apple" className="w-5 h-5 mr-2" />
              <p className="text-black font-semibold">Login with Apple</p>
            </div>
          </div>

          {/* REGISTER LINK */}
          <div className="mt-5 text-sm">
            <p>
              Don’t have an account?{" "}
              <Link
                to="/register"
                className="text-[#027211] font-semibold hover:underline"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login
