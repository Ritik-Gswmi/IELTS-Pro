//footer 
import { useState } from "react";

export default function Footer() {
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    setShowPopup(true);

    // Optional: Reset form fields
    e.target.reset();

    // Auto close popup after 3 seconds
    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
    <footer id="contact" className="bg-gray-900 text-white py-12 mt-16 relative">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">

        {/* Contact Form */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              className="p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring focus:ring-blue-500"
            />
            <textarea
              placeholder="Your Message"
              required
              rows="4"
              className="p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring focus:ring-blue-500"
            ></textarea>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Quick Links / Info */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-blue-400">Home</a></li>
            <li><a href="#features" className="hover:text-blue-400">Features</a></li>
            <li><a href="#testimonials" className="hover:text-blue-400">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
          </ul>

          <h2 className="text-xl font-semibold mt-6 mb-2">Contact Info</h2>
          <p>Email: support@ieltspro.com</p>
          <p>Phone: +1 234 567 890</p>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-8">
        © {new Date().getFullYear()} IELTS Pro. All rights reserved.
      </div>

      {/* Thank You Popup */}
      {showPopup && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70">
          <div className="bg-white text-gray-900 px-6 py-4 rounded shadow-lg">
            <h3 className="text-lg font-semibold">✅ Thank you!</h3>
            <p>Your message has been sent successfully.</p>
          </div>
        </div>
      )}
    </footer>
  );
}