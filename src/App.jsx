import { useState } from "react"

function App() {

  const [topic, setTopic] = useState("")
  const [caption, setCaption] = useState("")
  const [copied, setCopied] = useState(false)

  const generateCaption = () => {

    if(topic === ""){
      setCaption("Please enter a reel topic ✨")
      return
    }

    const captions = [
      `POV: ${topic} but make it aesthetic ✨`,
      `${topic} that nobody asked for but everyone needed 👀`,
      `Main character energy with ${topic} 💅`,
      `${topic} >>> everything else 🔥`,
      `This ${topic} reel deserves 1M views 🚀`
    ]

    const randomCaption =
      captions[Math.floor(Math.random() * captions.length)]

    setCaption(randomCaption)
  }

  const copyCaption = () => {

    navigator.clipboard.writeText(caption)

    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 2500)
  }

  return (

    <div className="h-screen overflow-hidden bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 flex items-center justify-center px-4 py-6 relative">

      {/* LEFT BIG CIRCLE */}
      <div className="absolute left-[-120px] bottom-[120px] w-[260px] h-[260px] rounded-full bg-purple-200/50"></div>

      {/* RIGHT TOP CIRCLE */}
      <div className="absolute top-0 right-0 w-[180px] h-[180px] rounded-full bg-pink-200/50"></div>

      {/* RIGHT BOTTOM CIRCLE */}
      <div className="absolute bottom-[-60px] right-[-60px] w-[220px] h-[220px] rounded-full bg-purple-200/40"></div>

      {/* STARS */}
      <div className="absolute top-10 left-10 text-white text-4xl opacity-70">
        ✦
      </div>

      <div className="absolute top-72 left-16 text-pink-300 text-5xl">
        ✦
      </div>

      <div className="absolute top-52 right-10 text-pink-300 text-5xl">
        ✦
      </div>

      <div className="absolute bottom-52 left-10 text-white text-4xl opacity-70">
        ✦
      </div>

      <div className="absolute bottom-72 right-16 text-blue-300 text-5xl">
        ✦
      </div>

      {/* DOTS LEFT */}
      <div className="absolute top-16 left-6 grid grid-cols-4 gap-3 opacity-60">
        {
          [...Array(16)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-white"
            ></div>
          ))
        }
      </div>

      {/* DOTS RIGHT */}
      <div className="absolute bottom-24 right-8 grid grid-cols-4 gap-3 opacity-60">
        {
          [...Array(16)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-white"
            ></div>
          ))
        }
      </div>

      {/* MAIN CARD */}

      <div className="relative z-10 w-full max-w-4xl bg-white/70 backdrop-blur-xl rounded-[40px] border border-white/50 shadow-2xl px-6 md:px-12 py-6 overflow-y-auto">

        {/* HEADING */}

        <h1 className="text-3xl md:text-5xl font-black text-center bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">
          AI Reel Caption Generator
        </h1>

        {/* SPARKLES */}

        <div className="text-center text-3xl -mt-1">
          ✨
        </div>

        {/* SUBTITLE */}

        <div className="flex items-center justify-center gap-4 mt-3 mb-5">

          <div className="hidden md:block h-[2px] w-24 bg-pink-200"></div>

          <p className="text-gray-500 text-center text-lg md:text-2xl font-medium">
            Generate viral Instagram reel captions instantly
          </p>

          <div className="hidden md:block h-[2px] w-24 bg-pink-200"></div>

        </div>

        {/* HEART */}

        <div className="text-center text-3xl mb-4 text-pink-300">
          ♡
        </div>

        {/* INPUT */}

        <div className="relative mb-10">

          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-3xl">
            ✏️
          </span>

          <input
            type="text"
            placeholder="Enter your reel topic..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full h-16 rounded-[30px] border border-purple-200 bg-white/80 pl-16 pr-6 text-lg outline-none shadow-md text-gray-700 placeholder-gray-400"
          />

        </div>

        {/* CATEGORY BUTTONS */}

        <div className="flex flex-wrap justify-center gap-5 mb-6">

          <button
            onClick={() => setTopic("Fashion")}
            className="px-6 py-3 text-lg rounded-3xl bg-pink-50 border border-pink-200 text-pink-500 text-xl font-semibold shadow-sm hover:scale-105 transition"
          >
            👗 Fashion
          </button>

          <button
            onClick={() => setTopic("Travel")}
            className="px-6 py-3 text-lg rounded-3xl bg-purple-50 border border-purple-200 text-purple-500 text-xl font-semibold shadow-sm hover:scale-105 transition"
          >
            🧳 Travel
          </button>

          <button
            onClick={() => setTopic("Fitness")}
            className="px-6 py-3 text-lg rounded-3xl bg-blue-50 border border-blue-200 text-blue-500 text-xl font-semibold shadow-sm hover:scale-105 transition"
          >
            🏋️ Fitness
          </button>

          <button
            onClick={() => setTopic("Business")}
            className="px-6 py-3 text-lg rounded-3xl bg-green-50 border border-green-200 text-green-500 text-xl font-semibold shadow-sm hover:scale-105 transition"
          >
            💼 Business
          </button>

        </div>

        {/* GENERATE BUTTON */}

        <div className="max-w-4xl mx-auto">
          <button
            onClick={generateCaption}
            className="w-full h-20 rounded-[30px] bg-gradient-to-r from-pink-400 via-pink-300 to-orange-300 text-white text-xl font-bold shadow-xl hover:scale-[1.01] transition"
          >
            Generate Caption ✨
          </button>
        </div>
        {/* CAPTION BOX */}

        {
          caption && (

            <div className="mt-6 p-6 rounded-[35px] border border-purple-100 bg-white/60 shadow-lg">

              <div className="flex flex-col items-center">

                <div className="flex flex-col md:flex-row items-center gap-5">

                  <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-4xl text-purple-500">
                    ❝
                  </div>

                  <p className="text-lg md:text-2xl text-gray-700 text-center font-medium">
                    {caption}
                  </p>

                </div>

                {/* COPY BUTTON */}

                <button
                  onClick={copyCaption}
                  className="mt-8 px-10 py-5 rounded-3xl bg-purple-100 text-purple-500 text-lg font-semibold shadow-md hover:scale-105 transition"
                >
                  📋 Copy Caption
                </button>

              </div>

            </div>

          )
        }

        {/* SUCCESS MESSAGE */}

        {
          copied && (

            <div className="mt-8 rounded-[30px] border border-green-200 bg-green-50 p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">

              <div className="flex items-center gap-5">

                <div className="w-16 h-16 rounded-full bg-green-300 flex items-center justify-center text-4xl text-white">
                  ✓
                </div>

                <div>

                  <h3 className="text-lg font-bold text-green-600">
                    Caption copied successfully!
                  </h3>

                  <p className="text-green-500 text-sm">
                    You can now paste it anywhere 💜
                  </p>

                </div>

              </div>

              <div className="text-5xl">
                🎉
              </div>

            </div>

          )
        }

        {/* TIP SECTION */}

        <div className="mt-8 rounded-full bg-purple-50 py-5 px-8 text-center shadow-sm">

          <p className="text-gray-500 text-sm md:text-lg font-medium">
            💡 Tip: Be specific with your topic to get better captions!
          </p>

        </div>

      </div>

    </div>
  )
}

export default App