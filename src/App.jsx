import ThreeBackground from "./components/ThreeBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

function App() {
  return (
    <div className="relative bg-slate-950 text-white overflow-x-hidden">
      <ThreeBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;

