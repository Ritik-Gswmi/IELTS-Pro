//test
import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Aarav Mehta", text: "IELTS Pro helped me score Band 8 in just 2 months! The mock tests and AI feedback were game-changers." },
  { name: "Sophia Zhang", text: "The speaking practice sessions boosted my confidence a lot. Highly recommended!" },
  { name: "David Kim", text: "Professional trainers and amazing support. The writing corrections improved my essays drastically." },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-blue-50 px-6 md:px-16">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
        What Our Students Say
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            whileHover={{ scale: 1.03 }}
          >
            <p className="text-gray-600 italic">“{t.text}”</p>
            <h4 className="mt-4 font-semibold text-gray-800">- {t.name}</h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
}