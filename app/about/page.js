import React from 'react'

const About = () => {
  return (
    <div 
      className="min-h-[80vh]  bg-cover bg-center flex flex-col items-center justify-center"
      style={{ backgroundImage: "url('https://hotmart.com/media/2019/10/best-url-shortener.webp')" }}
    >
      {/* overlay to make text readable */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* content */}
      <div className="relative z-10 mx-auto my-10 flex flex-col bg-transparent rounded-lg max-w-2xl">
        <h1 className="text-4xl text-white font-semibold px-8 py-3 text-center">
          Welcome to Trimly{" "}
          <span>
            <lord-icon
              src="https://cdn.lordicon.com/gsjfryhc.json"
              trigger="hover"
              colors="primary:#fff,secondary:#fff"
              style={{ width: "50px", height: "50px" }}
            ></lord-icon>
          </span>
        </h1>

        <div className="rounded-lg">
          <p className="text-xl text-white font-medium py-2 px-8">
            We built this URL shortener with one simple goal:
            <span className="font-bold">
              make your links cleaner, shorter, and smarter.
            </span>
          </p>
          <p className="text-xl text-white py-2 px-8 font-black">
            Unlike many shorteners that track you, ask for signups, or clutter
            your links with ads, our service is:
          </p>
          <p className="text-xl text-white font-medium py-2 px-8">
            <span className="font-bold text-orange-400 text-2xl">🔗 Simple –</span>
            Paste your long URL, get a short one instantly.
          </p>
          <p className="text-xl text-white font-medium py-2 px-8">
            <span className="font-bold text-orange-400 text-2xl">
              🛡️ Privacy-friendly –
            </span>
            No unnecessary tracking or login required.
          </p>
          <p className="text-xl text-white font-medium py-2 px-8">
            <span className="font-bold text-orange-400 text-2xl">
              ⚡ Fast & Reliable –
            </span>
            Your links work anytime, anywhere.
          </p>
          <p className="text-xl text-white font-medium py-2 px-8">
            <span className="font-bold text-orange-400 text-2xl">
              🎨 Customizable –
            </span>
            Personalize your short links (optional feature if you add later).
          </p>
          <p className="text-xl text-white font-medium py-2 px-8">
            We believe links should be{" "}
            <span className="font-bold">
              easy to share, easy to remember, and safe to click.
            </span>
            That’s why we’re here.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
