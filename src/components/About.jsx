function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-blue-400 mb-10 text-center">
        About Me
      </h2>

      <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-2xl shadow-xl">
        <p className="text-gray-300 text-lg leading-relaxed">
          I am a passionate Frontend Developer focused on building
          interactive, scalable and user-friendly web applications.
          I have experience working with React, Tailwind CSS,
          Three.js and modern UI libraries.
        </p>

        <p className="mt-6 text-gray-400">
          Currently expanding into full-stack development with
          ASP.NET Core and MSSQL while building real-world systems.
        </p>
      </div>
    </section>
  );
}

export default About;
