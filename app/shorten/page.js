"use client";
import React, { useState } from "react";
import Spline from "@splinetool/react-spline";
import Link from "next/link";

const Shorten = () => {
  const [url, setUrl] = useState("");
  const [shorturl, setShortUrl] = useState("");
  const [message, setMessage] = useState(null);
  const [generated, setGenerated] = useState("")

  const handleGenerate = () => {
   
    fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, shorturl }),
    })
      .then((res) => res.json())
      .then((result) => {
          setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
        setUrl("");
       
        setShortUrl("");
        console.log(result)
        alert(result.message);
        setMessage(result.message);

      })
      .catch(() => {
        setMessage("Something went wrong!");
      });
  };

  return (
       <div className="w-full h-screen bg-[#480276] flex flex-col lg:flex-row items-center justify-between px-6 md:px-10 sm:flex-col">
      {/* 📦 Left Side - Form */}
      <div className="flex-1 flex items-center justify-center">
        <div className="bg-purple-200 flex flex-col rounded-lg max-w-lg w-full px-8 py-10 shadow-xl">
          <h2 className="font-extrabold text-3xl py-3 px-2 text-center">
            Generate your short URLs
          </h2>

          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="mt-10 py-3 w-full px-3 border border-2 focus:border-gray-400 rounded-lg"
            placeholder="Enter your URL"
          />

          <input
            type="text"
            value={shorturl}
            onChange={(e) => setShortUrl(e.target.value)}
            className="my-3 py-3 w-full px-3 border border-2 focus:border-gray-400 rounded-lg"
            placeholder="Enter your preferred short URL text"
          />

          <button
            onClick={handleGenerate}
            className="w-full h-14 my-3 rounded-full bg-purple-700 text-white hover:bg-purple-900 text-xl"
          >
            Generate
          </button>

          {generated && <> <span className='font-bold text-lg'>Your Link </span><code><a target="_blank" href={generated} rel="noopener noreferrer">{generated}</a> 
                </code></>}
        </div>
      </div>

      {/* 🌍 Right Side - 3D Globe */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full h-[700px] object-fit transition-transform duration-500 hover:translate-x-[-20px]">
          <Spline scene="https://prod.spline.design/Mg3ODX6Yoixx3xFj/scene.splinecode" />
        </div>
      </div>
    </div>
  );
};

export default Shorten;
