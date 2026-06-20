import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Memory Card Game',
      description:
        'A simple and fun memory card matching game using animal emojis. Test your memory skills by flipping cards and finding matching pairs!',
      tech: ['React', 'Tailwind CSS', 'Babel'],
      highlights: [
        'Engineered dynamic UI state rendering',
        'Responsive layout structures',
        'Interactive game mechanics',
      ],
      links: {
        demo: 'https://memory-card-game-opal.vercel.app/',
      },
    },
    {
      title: 'Automated Invoice and Service Tracker',
      description:
        'Full-stack enterprise application to automate recurring IT client billing, secure access with JWT + RBAC, and prevent service disruption due to manual oversight.',
      tech: ['Python (FastAPI)', 'React', 'PostgreSQL', 'Docker', 'Claude AI', 'GitHub Copilot'],
      highlights: [
        'Architected robust backend models using Pydantic',
        'Automated email dispatch using smtplib and APScheduler',
        'JWT + RBAC security implementation',
        'Actively refining system modules',
      ],
      links: {
        github: 'https://github.com/NDZALO2010/AutomatedInvoiceandServiceTracker.git',
      },
    },
    {
      title: 'EduTrack — Student Attendance System',
      description:
        'A web-based platform designed to automate and streamline student attendance tracking, utilizing facial recognition and role-based access control for secure, efficient, and reliable logging.',
      tech: ['Python (Django)', 'React', 'PostgreSQL', 'OpenCV', 'Google Cloud Vision API', 'Bootstrap'],
      highlights: [
        'Developed core Django server logic and database migrations',
        'Implemented secure role-based access control (RBAC)',
        'Engineered facial recognition integration',
        'Full-stack integration and comprehensive QA',
        'System architecture documentation with Draw.io and Lucidchart',
      ],
      links: {
        github: 'https://github.com/NDZALO2010/EduTracker.git',
      },
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-primary">Key Projects</h2>
        <p className="text-gray-600 text-lg mb-12">
          Showcase of full-stack projects demonstrating expertise in web development, 
          backend architecture, and AI integration.
        </p>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-light border-l-4 border-accent rounded-lg p-8 hover:shadow-lg transition duration-300"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-primary mb-2">{project.title}</h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-primary mb-3">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-accent text-white px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-primary mb-3">Key Implementations:</h4>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, highlightIndex) => (
                    <li key={highlightIndex} className="flex items-start text-gray-700">
                      <span className="text-accent mr-3 mt-1">✓</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-4">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300 font-semibold"
                  >
                    View Live Demo
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-accent text-accent px-4 py-2 rounded hover:bg-accent hover:text-white transition duration-300 font-semibold"
                  >
                    View GitHub Code
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
