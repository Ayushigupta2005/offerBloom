function Hero() {
  return (
    <section
      className="
      min-h-[85vh]
      flex
      flex-col
      justify-center
      items-center
      text-center
      px-6
      bg-gradient-to-b
      from-white
      to-emerald-50
      "
    >
      <div
        className="
  max-w-7xl
  mx-auto
  flex
  items-center
  justify-between
  gap-10"
      >
        <div className="flex-1">
          <div
            className="
        inline-block
        bg-emerald-100
        text-emerald-700
        px-4
        py-2
        rounded-full
        text-sm
        font-semibold
        "
          >
            Built for Students & New Graduates
          </div>

          <h1
            className="
        text-6xl
        font-extrabold
        text-gray-900
        mt-6
        leading-tight
        "
          >
            Track Every Application.
            <br />
            Never Miss An Interview Again.
          </h1>

          <p
            className="
        mt-6
        text-lg
        text-gray-600
        max-w-xl
        "
          >
            OfferBloom helps students organize applications, resume versions,
            interviews and recruiter conversations from one beautiful dashboard.
          </p>

          <div className="flex gap-5 mt-10">
            <button
              className="
          bg-emerald-500
          text-white
          px-7
          py-3
          rounded-xl
          font-semibold
          shadow-lg
          hover:bg-emerald-600
          hover:scale-105
          transition-all
          duration-300
          cursor-pointer
          "
            >
              Get Started
            </button>

            <button
              className="
          border
          border-gray-300
          bg-white
          px-7
          py-3
          rounded-xl
          font-semibold
          shadow-sm
          hover:scale-105
          cursor-pointer
          transition-all
          duration-300
          hover:bg-gray-100
          "
            >
              View GitHub
            </button>
          </div>
        </div>
        <div className="flex-1">
          <div
            className="
  bg-white
  rounded-3xl
  shadow-2xl
  p-8
  border
  border-gray-100
  "
          >
            <h2 className="text-2xl font-bold">Dashboard</h2>

            <div className="mt-8 space-y-5">
              <div className="flex justify-between">
                <span>Total Applications</span>
                <span className="font-bold">32</span>
              </div>

              <div className="flex justify-between">
                <span>Interviews</span>
                <span className="font-bold text-blue-500">6</span>
              </div>

              <div className="flex justify-between">
                <span>Offers</span>
                <span className="font-bold text-emerald-500">2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
