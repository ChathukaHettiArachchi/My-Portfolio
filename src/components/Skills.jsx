function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Three.js",
    "Materialize",
    "Summernote",
    "Select2",
    "SQL Server",
  ];

  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-xl p-6 text-center 
hover:bg-blue-500/10 hover:border-blue-400 transition duration-300 transform hover:-translate-y-2"

          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
