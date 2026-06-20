import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-primary">Professional Profile</h2>
        
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              A dedicated, final-year Computer Science student at Tshwane University of Technology (TUT) 
              seeking a 6-month Work Integrated Learning (WIL) placement. Rigorously trained across 
              the core academic tracks of Software Development, Web/Mobile Solutions Development, 
              Database Administration, Data Science, Systems Analysis, and Quality Engineering.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Highly motivated to join a professional environment where I can immediately apply 
              full-stack development principles, implement robust quality assurance practices, and 
              contribute effectively to agile software engineering pipelines.
            </p>
          </div>

          <div className="bg-secondary text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
            <div className="space-y-4">
              <div>
                <p className="text-accent font-semibold">Location</p>
                <p>Soshanguve, Pretoria 0152</p>
              </div>
              <div>
                <p className="text-accent font-semibold">Email</p>
                <p className="break-all">Ndzalomathebula1@gmail.com</p>
              </div>
              <div>
                <p className="text-accent font-semibold">Phone</p>
                <p>0815912614</p>
              </div>
              <div>
                <p className="text-accent font-semibold">License</p>
                <p>Driving License - Code 10</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-accent/10 border-l-4 border-accent p-6 rounded">
          <p className="text-gray-800">
            <span className="font-bold text-accent">Passionate about:</span> Building scalable, 
            production-grade applications • Leveraging AI tools for code acceleration • Implementing 
            security best practices • Contributing to open-source projects • Continuous learning and 
            professional growth
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
