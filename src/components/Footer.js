import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-accent mb-4">Ndzalo Joe</h3>
            <p className="text-gray-400">
              Full-Stack Developer & AI Enthusiast dedicated to building scalable, 
              high-performance applications.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-accent mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#about" className="hover:text-accent transition duration-300">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-accent transition duration-300">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-accent transition duration-300">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-accent mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/NDZALO2010"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent transition duration-300"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/ndzalo-mathebula-03817a239"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent transition duration-300"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="mailto:Ndzalomathebula1@gmail.com"
                  className="text-gray-400 hover:text-accent transition duration-300"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-8">
          <p className="text-center text-gray-400">
            © {currentYear} Ndzalo Joe Mathebula. All rights reserved. | Crafted with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
