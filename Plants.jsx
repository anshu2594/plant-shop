import React, { useContext } from "react";
import { Heart } from "lucide-react";
import Navbar from "../section-2/navbar";
import { PlantContext } from "../Allcontext/PlantContext";
import { UserContext } from "../Allcontext/UserContext";

const Plants = () => {
  const { plants } = useContext(PlantContext);
  const { addPurchases } = useContext(UserContext); // ✅ fixed

  const handelBuyNow = (plant) => {
    addPurchases(plant);
    alert(`${plant.pname} has been added to your profile`); // ✅ fixed
  };

  return (
    <>
      <Navbar />
      <div className="plants-main grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 p-8 bg-linear-to-br from-green-50 via-white to-green-100 min-h-screen">
        {plants.length === 0 ? (
          <p className="text-center col-span-full text-gray-500 text-lg">
            🌿 No plants added yet! Go add one!
          </p>
        ) : (
          plants.map((plant, i) => (
            <div
              key={i}
              className="plants-card bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden relative group"
            >
              <div className="plant-img h-50 object-cover w-full bg-transparent flex items-center justify-center">
                <img
                  src={plant.image}
                  alt={plant.pname}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <button className="love-button absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full p-2 text-gray-600 hover:text-red-500 transition-all duration-300">
                <Heart className="h-5 w-5" />
              </button>

              <div className="p-4 flex flex-col justify-between h-48">
                <div>
                  <h3 className="plant-name text-lg font-semibold text-gray-800 mb-2">
                    {plant.pname}
                  </h3>
                  <p className="plant-des text-sm text-gray-500">
                    {plant.details}
                  </p>
                  <span className="text-xs text-green-600 font-medium">
                    {plant.type}
                  </span>
                </div>

                <div className="plant-button flex justify-between mt-4">
                  <button className="plant-button1 bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-green-700 transition-all">
                    Add to Cart
                  </button>

                  <button
                    onClick={() => handelBuyNow(plant)}
                    className="plant-button2 border border-green-600 text-green-600 px-3 py-1.5 rounded-lg text-sm hover:bg-green-600 hover:text-white transition-all"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Plants;
