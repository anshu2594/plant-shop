import React from 'react'
import Navbar from '../section-2/navbar'

const About = () => {
  return (
    <>
    <Navbar />
      <div className="bg-white text-gray-800 py-16 px-6 md:px-20">
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-green-700 mb-4">About Us</h1>
          <p className="max-w-2xl mx-auto text-gray-600">
            We believe plants bring life, balance, and serenity to every space. Our journey is rooted in nature, grown with care, and nurtured with passion.
          </p>
        </div>

        {/* Section 1 */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
          <div className="md:w-1/2">
            <img
              src=""
              alt="Our story"
              className="rounded-2xl shadow-lg w-full object-cover h-80 bg-gray-200"
            />
          </div>
          <div className="md:w-1/2 text-justify">
            <p className="text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo voluptas laboriosam minus ea nihil inventore similique ab voluptatem quisquam doloribus odit blanditiis suscipit ad ut quas repellat fugit, reprehenderit quod eveniet ullam tenetur fuga provident. Culpa ipsam porro corporis ducimus ab officiis sed quae aliquid laudantium.
            </p>
          </div>
        </div>

        {/* Section 2 (reverse layout) */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-10 mb-16">
          <div className="md:w-1/2">
            <img
              src=""
              alt="Our mission"
              className="rounded-2xl shadow-lg w-full object-cover h-80 bg-gray-200"
            />
          </div>
          <div className="md:w-1/2 text-justify">
            <p className="text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam id earum reprehenderit omnis repellendus fugiat magni dolor doloribus? Tempore pariatur, adipisci totam dolore quae eos optio nobis illum quibusdam sapiente non voluptate asperiores ipsa porro ipsam maxime voluptas laboriosam ad id aliquid perspiciatis magnam nam.
            </p>
          </div>
        </div>

        {/* Section 3 */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <img
              src=""
              alt="Our values"
              className="rounded-2xl shadow-lg w-full object-cover h-80 bg-gray-200"
            />
          </div>
          <div className="md:w-1/2 text-justify">
            <p className="text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis, repellendus? Eos accusamus similique corporis debitis dolorem deleniti magni deserunt exercitationem laudantium? Vero reiciendis ipsa fugiat! Distinctio architecto quasi aperiam repellendus vitae quos neque esse laudantium consequuntur nulla, amet, rerum debitis.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default About
