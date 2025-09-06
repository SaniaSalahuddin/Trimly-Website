import React from "react";

const Page = () => {
  return (
    <div className="w-full h-screen bg-purple-200 flex flex-col items-center">
      <div className="card w-[60%] flex flex-col items-center container my-28 shadow-lg shadow-gray-300 h-[70vh] rounded-lg bg-purple-900 p-8">
        {/* Title */}
        <h1 className="text-3xl text-white font-bold pt-6">Get in Touch</h1>

        {/* Description */}
        <p className="text-lg text-white font-medium py-5 text-center">
          Have a question, suggestion, or need support with your short links?
          <br />
          We’d love to hear from you! Fill out the form below and our team will
          respond as quickly as possible.
        </p>

        {/* Grid Section */}
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-8 w-full px-6">
          {/* Left: Contact Info */}
          <div className="flex flex-col gap-8 my-5">
            {/* Address */}
            <div className="flex gap-5 items-center">
              <div className="icon w-[60px] h-[60px] flex items-center justify-center rounded-full bg-purple-400">
                <lord-icon
                  src="https://cdn.lordicon.com/jeuxydnh.json"
                  trigger="hover"
                  colors="primary:#000000,secondary:#000000"
                  style={{ width: "40px", height: "40px" }}
                ></lord-icon>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Address</h3>
                <p className="text-white">Sargodha</p>
              </div>
            </div>

         {/* second icon */}
            <div className="flex gap-5 items-center">
              <div className="icon w-[60px] h-[60px] flex items-center justify-center rounded-full bg-purple-400">
                <lord-icon
                  src="https://cdn.lordicon.com/dnphlhar.json"
                  trigger="hover"
                  colors="primary:#000000,secondary:#000000"
                  style={{ width: "40px", height: "40px" }}
                ></lord-icon>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Phone</h3>
                <p className="text-white">+92 324 0064155</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-5 items-center">
              <div className="icon w-[60px] h-[60px] flex items-center justify-center rounded-full bg-purple-400">
                <lord-icon
                  src="https://cdn.lordicon.com/vpbspaec.json"
                  trigger="hover"
                  colors="primary:#000000,secondary:#000000"
                  style={{ width: "40px", height: "40px" }}
                ></lord-icon>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Email</h3>
                <p className="text-white">saniasalahuddin07@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-purple-100 px-8 py-6 rounded-lg flex flex-col items-center">
            <h2 className="text-purple-900 font-bold text-2xl mb-6">
              Send Message
            </h2>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full text-lg px-3 py-2 mb-4 border-b-2 border-purple-400 focus:outline-none bg-transparent"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full text-lg px-3 py-2 mb-4 border-b-2 border-purple-400 focus:outline-none bg-transparent"
            />
            <textarea
              name="msg"
              placeholder="Type your Message..."
              className="w-full text-lg px-3 py-2 mb-4 border-b-2 border-purple-400 focus:outline-none bg-transparent h-24 resize-none"
            ></textarea>
            <button className="w-full h-12 bg-purple-600 hover:bg-purple-700 rounded-lg text-white font-semibold transition">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
