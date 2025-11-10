import React, { useState } from "react";
import Navbar from "../section-2/navbar";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <>
      <Navbar />
      <div className="contact-main bg-linear-to-br from-green-50 via-white to-green-100 min-h-screen flex flex-col items-center py-10 px-5">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Contact Us</h1>

        {submitted ? (
          <p className="text-green-600 font-semibold text-lg">
            🌿 Thanks for reaching out! We’ll get back to you soon.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border border-gray-100"
          >
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows="5"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        )}

        <div className="mt-10 text-gray-600 text-sm text-center">
          <p>Email: support@explorewithwheels.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Kolkata, India</p>
        </div>
      </div>
    </>
  );
};

export default Contact;
