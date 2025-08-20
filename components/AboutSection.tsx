'use client';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src="/images/team.jpg" 
              alt="Team collaboration" 
              className="rounded-lg shadow-2xl w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-white mb-4">I Can Design Anything You Want</h2>
            <p className="text-gray-300 mb-6">
              With over 8 years of dedicated experience in the design field, I have honed my skills in creating visually stunning and user-friendly digital experiences. My passion lies in transforming complex problems into elegant solutions through thoughtful design.
            </p>
            <p className="text-gray-300 mb-8">
              I collaborate closely with clients to understand their vision and deliver products that not only look great but also achieve business goals.
            </p>
            <a href="#contact" className="px-8 py-3 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-all">
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;