'use client';

import { useState, useEffect, useCallback } from 'react';

// Define the structure for a single testimonial
interface Testimonial {
  quote: string;
  name: string;
  title: string;
  image: string;
  rating: number;
}

// Array of testimonial data
const testimonials: Testimonial[] = [
  {
    quote: "James transformed our brand's digital presence with a stunning, intuitive website. Our user engagement shot up by 40% within the first month. His design sense is impeccable, and he's a true professional to work with.",
    name: "Sarah Johnson",
    title: "CEO, Tech Innovators Inc.",
    image: "/images/p1.jpg",
    rating: 5,
  },
  {
    quote: "The new UI/UX design for our mobile app is a game-changer. James delivered a clean, modern interface that our users love. We've seen a 25% increase in daily active users and a significant drop in bounce rates.",
    name: "Michael Chen",
    title: "Product Manager, Creative Solutions",
    image: "/images/p2.jpg",
    rating: 5,
  },
  {
    quote: "Working with James was a fantastic experience. He has a unique ability to translate complex ideas into beautiful, functional designs. Our conversion rates have improved by over 30% since the site redesign.",
    name: "Emily Rodriguez",
    title: "Marketing Director, Visionary Marketing",
    image: "/images/p3.jpg",
    rating: 5,
  },
  {
    quote: "The branding package James created for us was exceptional. It perfectly captured our company's essence and has been instrumental in strengthening our market position. His attention to detail is second to none.",
    name: "David Lee",
    title: "Founder, Startup Hub",
    image: "/images/p2.jpg",
    rating: 5,
  },
  {
    quote: "From concept to final delivery, James exceeded our expectations. The web application he designed is not only visually appealing but also incredibly user-friendly, leading to a 50% increase in user retention.",
    name: "Jessica Williams",
    title: "CTO, Future Forward Tech",
    image: "/images/p1.jpg",
    rating: 5,
  },
];

const TestimonialSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  // Function to go to the next testimonial
  const nextTestimonial = useCallback(() => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
      setIsFading(false);
    }, 300); // Corresponds to the transition duration
  }, []);

  // Set up the auto-rotation timer
  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 12000); // 12 seconds

    // Clean up the timer when the component unmounts
    return () => clearInterval(timer);
  }, [nextTestimonial]);

  // Function to handle dot navigation
  const goToTestimonial = (index: number) => {
    if (index === currentIndex) return;
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsFading(false);
    }, 300);
  };
  
  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonial" className="py-20 bg-gray-800">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <i className="ri-double-quotes-l text-6xl text-orange-500/50 mb-4 inline-block"></i>
        
        <div className={`transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
          <img 
            src={currentTestimonial.image} 
            alt={currentTestimonial.name} 
            className="w-28 h-28 mx-auto rounded-full border-4 border-orange-500 object-cover mb-6"
            key={currentIndex} // Force re-render for image
          />
          <div className="text-yellow-400 text-2xl mb-4">
            {[...Array(currentTestimonial.rating)].map((_, i) => (
              <i key={i} className="ri-star-s-fill"></i>
            ))}
          </div>
          <blockquote className="text-xl italic text-gray-300 mb-4 min-h-[120px]">
            “{currentTestimonial.quote}”
          </blockquote>
          <div>
            <h4 className="text-lg font-bold text-white">{currentTestimonial.name}</h4>
            <p className="text-orange-500">{currentTestimonial.title}</p>
          </div>
        </div>

        {/* Dot Indicators for Navigation */}
        <div className="flex justify-center space-x-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentIndex === index ? 'bg-orange-500' : 'bg-gray-600 hover:bg-gray-500'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;