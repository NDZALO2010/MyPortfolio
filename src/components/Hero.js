import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Ndzalo Joe Mathebula
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-6">
          Full-Stack Developer | AI Enthusiast | Computer Science Student
        </p>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
          Final-year Computer Science student at Tshwane University of Technology, 
          passionate about building robust, scalable web applications and integrating 
          AI-driven solutions.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://github.com/NDZALO2010"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition duration-300 font-semibold"
          >
            View GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ndzalo-mathebula-03817a239"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-accent text-accent px-6 py-3 rounded-lg hover:bg-accent hover:text-white transition duration-300 font-semibold"
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
