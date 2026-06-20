import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend Development',
      skills: ['Java', 'Python', 'Node.js', 'FastAPI'],
    },
    {
      title: 'Frontend & Web',
      skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Babel'],
    },
    {
      title: 'Databases & ORM',
      skills: ['PostgreSQL', 'SQLAlchemy', 'Alembic'],
    },
    {
      title: 'Mobile Development',
      skills: ['Android Studio'],
    },
    {
      title: 'Tools & Platforms',
      skills: ['Docker', 'Linux', 'VS Code', 'NetBeans', 'Git'],
    },
    {
      title: 'AI & Generative AI',
      skills: ['GitHub Copilot', 'Claude AI', 'Machine Learning Fundamentals', 'Prompt Engineering'],
    },
    {
      title: 'Quality Assurance',
      skills: ['System Testing', 'Test Case Documentation', 'Quality Engineering'],
    },
    {
      title: 'Soft Skills',
      skills: ['Agile Teamwork', 'Critical Thinking', 'Time Management', 'Communication'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-light">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-primary">Skills & Expertise</h2>
        <p className="text-gray-600 text-lg mb-12">
          A comprehensive set of technical and soft skills built through rigorous academic training 
          and hands-on project experience.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 border-t-4 border-accent"
            >
              <h3 className="text-xl font-bold text-primary mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-center text-gray-700">
                    <span className="text-accent mr-2">▸</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-accent/10 p-8 rounded-lg">
          <h3 className="text-2xl font-bold text-primary mb-4">AI & Generative AI Proficiency</h3>
          <p className="text-gray-700 mb-4">
            <span className="font-semibold text-accent">Advanced prompt engineering</span> for code acceleration, 
            debugging, and system design. Proficient in leveraging AI tools like GitHub Copilot and Claude AI 
            for rapid prototyping and production-grade code generation.
          </p>
          <p className="text-gray-700">
            Trained in <span className="font-semibold text-accent">machine learning fundamentals</span>, 
            responsible AI practices, GenAI business use case identification, risk evaluation, and 
            AI model deployment strategies.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
