import React, { useContext } from "react";
import { Link } from "react-router-dom";
import Navbar from "./navbar";
import { ArrowBigRight } from "lucide-react";
import { Profileinfo } from "../Allcontext/Profileinfo";
import { UserContext } from "../Allcontext/UserContext";

const Profile = () => {
  const { profile } = useContext(Profileinfo);
  const { UserProfile } = useContext(UserContext); // ✅ fixed capitalization

  return (
    <>
      <Navbar />
      <div className="profile-main min-h-screen bg-gray-100 flex flex-col items-center py-10">
        {profile.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            Create your profile
          </p>
        ) : (
          profile.map((item, i) => (
            <div
              key={i}
              className="plants-card bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden relative group mb-10"
            >
              <div className="bg-white shadow-2xl rounded-2xl p-8 w-md text-center">
                {/* Profile Image */}
                <div className="flex justify-center mb-4">
                  <img
                    src={item.image || ""}
                    alt={item.username}
                    className="w-28 h-28 text-black font-bold text-center rounded-full border-4 border-blue-500 shadow-md"
                  />
                </div>

                {/* Name and Role */}
                <h2 className="text-3xl font-bold text-gray-800">
                  {item.username}
                </h2>
                <p className="text-gray-500 text-sm">{item.phonenumber}</p>
                <p className="text-gray-500 text-sm">{item.emailid}</p>

                {/* Bio */}
                <p className="text-gray-600 mb-6">{item.bio}</p>

                {/* Buttons */}



                <div className="flex justify-center gap-4 mb-8">
                  <button className="bg-[#3eea05] hover:bg-[#207504] text-white py-2 px-5 rounded-lg transition">
                    Follow
                  </button>
                  <Link to="/your_plant">
                    <button className="px-4 py-1  bg-[#3eea05] border-2 border-[#3eea05] hover:bg-[#247c07] hover:text-black transition-all duration-300 transform hover:scale-104 shadow-sm  font-bold text-gray-800 rounded-lg h-11">
                      Your Plant
                    </button>
                  </Link>
                  <Link to="/add_plant">
                    <button className="px-4 py-1.5 bg-transparent border-2 border-[#3eea05] hover:bg-[#43c01a] hover:text-black transition-all duration-300 transform hover:scale-104 shadow-sm  font-bold text-gray-800 rounded-lg">
                      <ArrowBigRight 
                      className="inline-flex m-0.5 p-0.5 rounded-xl "/> Add Plant
                    </button>
                  </Link>
                </div>

                {/* Divider */}
                <hr className="border-gray-200 mb-6 " />

                {/* Order History Section */}
                <div className="text-left w-full flex flex-col">
                  <h2 className="text-2xl font-semibold mb-4">
                    {UserProfile.uname}’s Purchased Plants
                  </h2>

                  {UserProfile.purchases.length === 0 ? (
                    <p>No plants purchased yet.</p>
                  ) : (
                    <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 w-6xl h-2">
                      {UserProfile.purchases.map((plant, index) => (
                        <li
                          key={index}
                          className="p-4 bg-white shadow-md rounded-lg flex flex-col items-center"
                        >
                          <img
                            src={plant.image}
                            alt={plant.pname}
                            className="h-25 w-full object-cover rounded-lg mb-2"
                          />
                          <h4 className="font-semibold">{plant.pname}</h4>
                          <p className="text-sm text-gray-500">{plant.type}</p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* View More */}
                  <div className="flex justify-center mt-55">
                    <button className="text-blue-500 hover:underline font-medium">
                      View More Orders
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Profile;
