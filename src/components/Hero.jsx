//hero
import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-20 bg-blue-50"
    >
      <motion.div
        className="md:w-1/2 space-y-6"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          Achieve Your <span className="text-blue-600">Dream IELTS Band</span>
        </h2>
        <p className="text-lg text-gray-600">
          Expert guidance, mock tests, and AI-powered feedback to help you
          succeed in your IELTS journey.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700"
        >
          Get Started
        </motion.button>
      </motion.div>

      <motion.div
        className="md:w-1/2 mt-10 md:mt-0"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
          alt="IELTS Study"
          className="rounded-lg shadow-lg"
        />
      </motion.div>
    </section>
  );
}