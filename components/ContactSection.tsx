'use client';
import { useState } from 'react';

const ContactSection = () => {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const charLimit = 500;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    
    // Create a plain JavaScript object from the form data
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      // Send data to our own API endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
        (event.target as HTMLFormElement).reset();
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Get In Touch</h2>
          <p className="text-gray-400 mt-2">Have a project in mind? Let's talk!</p>
        </div>
        <div className="grid md:grid-cols-2 gap-16">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <input type="text" name="name" placeholder="Your Name" required className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <input type="email" name="email" placeholder="Your Email" required className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
             <div className="grid sm:grid-cols-2 gap-6">
              <input type="tel" name="phone" placeholder="Your Phone" className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <input type="text" name="subject" placeholder="Subject" required className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                rows={6}
                maxLength={charLimit}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
              <p className="text-right text-sm text-gray-500 mt-1">{message.length}/{charLimit}</p>
            </div>
            <button type="submit" disabled={status === 'sending'} className="w-full px-8 py-3 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-all disabled:bg-gray-500">
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' && <p className="text-green-500 text-center">Thank you! Your message has been sent.</p>}
            {status === 'error' && <p className="text-red-500 text-center">Oops! There was an error. Please try again.</p>}
          </form>
          <div>
            <div className="mb-8 p-6 bg-gray-800 rounded-lg">
                <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                <p className="flex items-center mb-2"><i className="ri-map-pin-line mr-3 text-orange-500"></i> New York, USA</p>
                <p className="flex items-center mb-2"><i className="ri-mail-line mr-3 text-orange-500"></i> official.adityanath99@gmail.com</p>
                <p className="flex items-center"><i className="ri-phone-line mr-3 text-orange-500"></i> +91 9101329707</p>
            </div>
            <div className="h-80 rounded-lg overflow-hidden">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.3059499428!2d-74.2598654037617!3d40.69714942211329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%2C%2C%20USA!5e0!3m2!1sen!2sin!4v1691123456789!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;