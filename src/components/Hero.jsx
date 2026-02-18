function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

      <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
        Frontend Developer <br />
        <span className="text-blue-400">
          Building Modern Web Experiences
        </span>
      </h1>

      <p className="mt-8 text-lg md:text-xl text-gray-300 max-w-2xl">
        I design and develop responsive, scalable and interactive
        web applications using React, Tailwind CSS and modern frontend technologies.
      </p>

      <div className="mt-10 flex gap-6">
        <a
          href="#projects"
          className="px-8 py-4 bg-blue-500 hover:bg-blue-600 rounded-xl font-semibold transition transform hover:scale-105"
        >
          View My Work
        </a>

        <a
          href="#contact"
          className="px-8 py-4 border border-blue-400 rounded-xl hover:bg-blue-400 hover:text-black transition"
        >
          Hire Me
        </a>
      </div>

    </section>
  );
}

export default Hero;
