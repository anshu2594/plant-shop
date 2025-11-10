import React from 'react'
import Image2 from "../../assets/image3.jpg"
import Image4 from "../../assets/image4.jpg"
import Image5 from "../../assets/image5.jpg"
import Image6 from "../../assets/image6.jpg"
import Image8 from "../../assets/image8.jpg"
import Image9 from "../../assets/image9.jpg"
import Image10 from "../../assets/image10.jpg"
import Image11 from "../../assets/Image11.jpg"


const Home = () => {
  return (
    <>
      <div className="w-full min-h-screen bg-gray-50 text-gray-800">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center py-20 px-6 bg-linear-to-r from-green-100 via-green-50 to-white">
          <p className="text-green-600 text-lg font-medium mb-2">#Organic Indoor Plant</p>
          <h1 className="text-5xl md:text-6xl font-bold text-green-800 mb-2">
            Various Indoor
          </h1>
          <h1 className="text-5xl md:text-6xl font-bold text-green-700 mb-4">
            Plant Shop
          </h1>
          <p className="max-w-2xl text-gray-600 mb-8">
            Bring the calm of nature into your home. Explore our collection of indoor plants that purify air, soothe your mind, and elevate your space.
          </p>
          <div className="flex gap-6">
            {/* <button className="px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all shadow-md">
              Add to Cart
            </button> */}
            <button className="px-6 py-3 border border-green-600 text-green-700 rounded-full hover:bg-green-600 hover:text-white transition-all shadow-md">
              Learn More
            </button>
          </div>
        </section>

        {/* Down Panel / Product Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-8 py-16">
          {[
            Image4, Image5, Image6, Image8,
            Image9, Image10, Image11, Image2
          ].map((img, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              <img
                src={img}
                alt={`Plant ${i + 1}`}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-green-800 mb-2">
                  Severin Candrian
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, adipisci!
                </p>
                <div className="flex  flex-row justify-between">
                  <button className="px-4 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-all">
                    Add To Cart
                  </button>
                  <button className="px-4 py-2 border border-green-500 text-green-600 rounded-full hover:bg-green-500 hover:text-white transition-all">
                    Learn more...
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  )
}

export default Home
