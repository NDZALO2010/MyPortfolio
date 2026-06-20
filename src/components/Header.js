import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-primary text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-accent">
          Ndzalo <span className="text-white">Joe</span>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={toggleMenu}
        >
          ☰
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
          <button
            onClick={() => scrollToSection('about')}
            className="hover:text-accent transition duration-300"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="hover:text-accent transition duration-300"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="hover:text-accent transition duration-300"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection('education')}
            className="hover:text-accent transition duration-300"
          >
            Education
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="hover:text-accent transition duration-300"
          >
            Contact
          </button>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-secondary px-4 py-4 flex flex-col gap-4">
          <button
            onClick={() => scrollToSection('about')}
            className="hover:text-accent transition duration-300"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="hover:text-accent transition duration-300"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="hover:text-accent transition duration-300"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection('education')}
            className="hover:text-accent transition duration-300"
          >
            Education
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="hover:text-accent transition duration-300"
          >
            Contact
          </button>
        </nav>
      )}
    </header>
  );
};

export default Header;
