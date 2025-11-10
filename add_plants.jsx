import { useContext, useState, } from "react";
import React from "react";
import Navbar from "./navbar";
import { PlantContext } from '../Allcontext/PlantContext'

const Add_plants = () => {
  const [plantName, setPlantName] = useState("");
  const [plantDetils, setPlantDetils] = useState("");
  const [plantType, setPlantType] = useState("");
  const [plantImage, setPlantImage] = useState("");

  const { addPlant } = useContext (PlantContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!plantName || !plantDetils || !plantType || !plantImage) {
      alert("Please fill in all fields!");
      return;
    } else {

      const newPlant = {
        pname :  plantName,
        details : plantDetils,
        type: plantType,
        image : plantImage
      };

      addPlant (newPlant);
      
      alert(
        `✅ New plant added successfully!\n\nPlant Name: ${plantName}\nPlant Type: ${plantType}\nPlant Details: ${plantDetils}\nPlant Image: ${plantImage}`
      );

     

      setPlantName("");
      setPlantType("");
      setPlantDetils("");
      setPlantImage("");
    }
  };



  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
        <div className="bg-white text-black shadow-2xl rounded-2xl p-8 w-120">
          <h2 className="text-3xl font-bold text-center text-green-400 mb-6">
            Add a New Plant
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              Plant Name:
              <input
                type="text"
                value={plantName}
                onChange={(e) => setPlantName(e.target.value)}
                className="w-full mt-1 px-3 py-2 text-black rounded-3xl border-green-300"
              />
            </label>

            <label className="block">
              Plant Details:
              <input
                type="text"
                value={plantDetils}
                onChange={(e) => setPlantDetils(e.target.value)}
                className="w-full mt-1 px-5 py-2 text-black rounded-3xl border-green-300"
              />
            </label>

            <label className="block text-black rounded-3xl">
              Plant Type:
              <select
                value={plantType}
                onChange={(e) => setPlantType(e.target.value)}
                className="w-full mt-1 px-3 py-2 text-black rounded-3xl"
              >
                <option value="">Select Type</option>
                <option value="Indoor">Indoor</option>
                <option value="Succulent">Succulent</option>
                <option value="Flowering">Flowering</option>
              </select>
            </label>

            <label className="block">
              Plant Image URL:
              <input
                type="text"
                value={plantImage}
                onChange={(e) => setPlantImage(e.target.value)}
                className="w-full mt-1 px-3 py-2 text-black rounded-3xl"
              />
            </label>

            {plantImage && (
              <div className="flex justify-center mt-4">
                <img
                  src={plantImage}
                  alt="Preview"
                  className="w-40 h-40 object-cover rounded-xl border-2 border-green-400"
                />
              </div>
            )}

            <div className="flex justify-center mt-6">
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg font-semibold"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Add_plants
