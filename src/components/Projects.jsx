function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
          <h3 className="text-2xl font-bold mb-4 text-blue-400">
            GoviNet Platform
          </h3>
          <p className="text-gray-400 mb-6">
            Centralized digital crop management and trade system
            built with ASP.NET Core, MSSQL and modern UI.
          </p>


        <div className="flex gap-3 flex-wrap">
            <span className="bg-blue-500/20 px-3 py-1 rounded-full text-sm">HTML</span>
             <span className="bg-blue-500/20 px-3 py-1 rounded-full text-sm">CSS</span>
              <span className="bg-blue-500/20 px-3 py-1 rounded-full text-sm">JavaScript</span>
    <span className="bg-blue-500/20 px-3 py-1 rounded-full text-sm">MSSQL</span>
        </div>

        </div>

        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-4">
            Editor Translator Enhancement
          </h3>
          <p className="text-gray-400">
            Enhanced Summernote editor with translation features
            and UI optimizations.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
