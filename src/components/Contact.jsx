import { useState } from "react";
import emailjs from "@emailjs/browser";



function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    emailjs
      .sendForm(
        "service_j5n68w6", // your Service ID
        "template_xc87xnz", //templateID
        form,
        "7vXuW4SaDqmUrGVUi" // public Key
      )
      .then(() => {
        setStatus("Message sent successfully 🚀");
        form.reset();
      })
      .catch(() => {
        setStatus("Failed to send message ❌");
      });

    setTimeout(() => {
      setStatus("");
    }, 4000);
  };




  

  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">
        Contact Me
      </h2>

      <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-2xl shadow-xl">

        <form onSubmit={handleSubmit} className="space-y-6">

          <input
            name="name"
            type="text"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:border-blue-400"
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:border-blue-400"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:border-blue-400"
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition"
          >
            Send Message
          </button>
        </form>

        {status && (
          <div className="mt-6 text-center text-green-400 animate-pulse">
            {status}
          </div>
        )}

      </div>
    </section>
    
  );
}

export default Contact;
