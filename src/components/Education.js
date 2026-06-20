import React from 'react';

const Education = () => {
  const education = [
    {
      institution: 'Tshwane University of Technology (TUT)',
      program: 'Computer Science (Expected Completion: 2026)',
      icon: '🎓',
      details:
        'Final-year student with rigorous training in Software Development, Web/Mobile Solutions, Database Administration, Data Science, Systems Analysis, and Quality Engineering.',
    },
    {
      institution: 'Hanyani Nkuzana High School',
      program: 'Grade 12 (Completed: 2020)',
      icon: '📚',
      details: 'Strong academic foundation in mathematics, science, and technology.',
    },
  ];

  const certifications = [
    {
      title: 'Udemy Certificate of Completion',
      detail: 'Python Complete Course and Flask Framework, HTML Essentials',
      date: 'July 30, 2025',
    },
    {
      title: 'Udemy Certificate of Completion',
      detail: 'Python Complete Course: With 30+ Hands on Tasks and Solution',
      date: 'August 18, 2025',
    },
    {
      title: 'Praesignis Certificate of Completion',
      detail: 'AI Practitioner Learning Plan',
      date: 'September 13, 2025',
    },
    {
      title: 'Praesignis Certificate of Completion',
      detail: 'Generative AI for Decision Makers',
      date: 'September 15, 2025',
    },
  ];

  return (
    <section id="education" className="py-20 px-4 bg-light">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-primary">Education & Achievements</h2>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8">Education</h3>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md border-l-4 border-accent hover:shadow-lg transition duration-300"
              >
                <div className="flex items-start">
                  <span className="text-4xl mr-4">{edu.icon}</span>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-primary mb-1">
                      {edu.institution}
                    </h4>
                    <p className="text-accent font-semibold mb-2">{edu.program}</p>
                    <p className="text-gray-700">{edu.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications and Awards */}
        <div>
          <h3 className="text-2xl font-bold text-primary mb-8">Certifications & Awards</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300"
              >
                <div className="flex items-start mb-3">
                  <span className="text-accent text-2xl mr-3">🏆</span>
                  <div>
                    <h4 className="font-bold text-primary">{cert.title}</h4>
                    <p className="text-accent text-sm font-semibold">{cert.date}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
