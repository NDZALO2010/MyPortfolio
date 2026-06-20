import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center text-primary">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-8">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <span className="text-2xl text-accent mr-4">📧</span>
                <div>
                  <h4 className="font-bold text-primary mb-1">Email</h4>
                  <a
                    href="mailto:Ndzalomathebula1@gmail.com"
                    className="text-accent hover:underline"
                  >
                    Ndzalomathebula1@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <span className="text-2xl text-accent mr-4">📱</span>
                <div>
                  <h4 className="font-bold text-primary mb-1">Phone</h4>
                  <p className="text-gray-700">0815912614</p>
                </div>
              </div>

              <div className="flex items-start">
                <span className="text-2xl text-accent mr-4">📍</span>
                <div>
                  <h4 className="font-bold text-primary mb-1">Location</h4>
                  <p className="text-gray-700">
                    1886 Block L Soshanguve<br />
                    Pretoria, 0152<br />
                    South Africa
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <span className="text-2xl text-accent mr-4">🔗</span>
                <div>
                  <h4 className="font-bold text-primary mb-1">LinkedIn</h4>
                  <a
                    href="https://www.linkedin.com/in/ndzalo-mathebula-03817a239"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    ndzalo-mathebula-03817a239
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <span className="text-2xl text-accent mr-4">💻</span>
                <div>
                  <h4 className="font-bold text-primary mb-1">GitHub</h4>
                  <a
                    href="https://github.com/NDZALO2010"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    NDZALO2010
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* References */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-8">References</h3>
            <div className="bg-accent/10 p-8 rounded-lg border-l-4 border-accent">
              <div className="mb-8">
                <h4 className="text-lg font-bold text-primary mb-2">
                  Academic Reference
                </h4>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Lecturer</span>
                </p>
                <p className="text-gray-600 mb-1">Tshwane University of Technology</p>
                <p className="text-gray-600">
                  <span className="font-semibold">Email:</span>{' '}
                  <a href="mailto:MemaniV@tut.ac.za" className="text-accent hover:underline">
                    MemaniV@tut.ac.za
                  </a>
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold">Phone:</span> (012) 382-9749
                </p>
              </div>

              <p className="text-gray-700 text-sm italic">
                References available upon request. Contact information provided for academic 
                verification and professional inquiries.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className="text-gray-700 mb-6 text-lg">
            I'm actively seeking a 6-month WIL placement opportunity. Let's connect!
          </p>
          <a
            href="mailto:Ndzalomathebula1@gmail.com"
            className="inline-block bg-accent text-white px-8 py-3 rounded-lg hover:bg-blue-600 transition duration-300 font-semibold text-lg"
          >
            Send Me an Email
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
