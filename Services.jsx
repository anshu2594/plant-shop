import React from 'react'
import Navbar from '../section-2/navbar'
const Services = () => {
  const plants = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: "Lorem, ipsum dolor.",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore, commodi!",
    img: "" // add your plant images here
  }))

  return (
    <>
     <Navbar />
      <div className="bg-white min-h-screen py-16 px-6 md:px-16">
        <h1 className="text-4xl font-bold text-center text-green-700 mb-12">
          Our Plant Collection
        </h1>

        {/* Grid layout for plant cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {plants.map((plant) => (
            <div
              key={plant.id}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
            >
              {/* Image */}
              <div className="h-56 w-full bg-gray-100">
                <img
                  src={plant.img}
                  alt={plant.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Details */}
              <div className="p-4 flex flex-col items-center text-center">
                <h3 className="text-lg font-semibold text-green-800 mb-2">{plant.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{plant.desc}</p>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                    Add To Cart
                  </button>
                  <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Services
