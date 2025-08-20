'use client';

const NewsletterSection = () => {
  return (
    <section className="py-20 bg-gray-800">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Subscribe to My Newsletter</h2>
        <p className="text-gray-400 mb-8">Get the latest updates on my work and design tips directly in your inbox.</p>
        <form className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
          <input 
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 bg-gray-700 text-white border border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          />
          <button 
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-all"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;