'use client';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-gray-900 pt-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Hi, I’m <span className="text-orange-500">Pranjal Roy</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300">
              I’m a creative designer based in Assam <span className="text-red-500"><strong>India</strong></span> with over 8 years of experience in web design, branding, and digital illustration. I am passionate about creating clean, unique, elegant designs.
            </p>
            <div className="mt-8 flex justify-center md:justify-start space-x-4">
              <a href="https://www.linkedin.com/in/adityaxnath/" target="0" className="text-gray-400 hover:text-orange-500 transition-colors"><i className="ri-facebook-fill text-2xl"></i></a>
              <a href="https://www.linkedin.com/in/adityaxnath/" target="0" className="text-gray-400 hover:text-orange-500 transition-colors"><i className="ri-twitter-x-fill text-2xl"></i></a>
              <a href="https://www.linkedin.com/in/adityaxnath/" target="0" className="text-gray-400 hover:text-orange-500 transition-colors"><i className="ri-instagram-fill text-2xl"></i></a>
              <a href="https://www.linkedin.com/in/adityaxnath/" target="0" className="text-gray-400 hover:text-orange-500 transition-colors"><i className="ri-linkedin-box-fill text-2xl"></i></a>
              <a href="https://www.linkedin.com/in/adityaxnath/" target="0" className="text-gray-400 hover:text-orange-500 transition-colors"><i className="ri-dribbble-fill text-2xl"></i></a>
            </div>
            <button className="mt-10 px-8 py-3 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-transform transform hover:scale-105">
              Hire Me Now
            </button>
          </div>
          <div className="flex justify-center">
            <div className="relative w-[350px] h-[350px] md:w-[400px] md:h-[400px]">
              <div className="absolute inset-0 border-4 border-orange-500 rounded-full animate-pulse"></div>
              <img
                src="/images/profile.jpg"
                alt="Pranjal Roy Profile"
                className="object-cover w-full h-full rounded-full border-4 border-gray-800"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;