//features 
import React from "react";
import { BookOpen, Mic, BarChart, PenTool } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: <Mic className="w-8 h-8 text-blue-600" />, title: "Speaking Practice", desc: "Interactive speaking sessions with feedback." },
  { icon: <PenTool className="w-8 h-8 text-blue-600" />, title: "Writing Corrections", desc: "Detailed corrections by experts to improve writing skills." },
  { icon: <BarChart className="w-8 h-8 text-blue-600" />, title: "AI Band Score", desc: "Instant band prediction with AI-powered analysis." },
  { icon: <BookOpen className="w-8 h-8 text-blue-600" />, title: "Mock Tests", desc: "Full-length practice tests under real exam conditions." },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white px-6 md:px-16">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
        Why Choose Us?
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="p-6 border rounded-xl shadow-sm hover:shadow-md transition"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
          >
            {f.icon}
            <h3 className="mt-4 text-xl font-semibold text-gray-700">{f.title}</h3>
            <p className="mt-2 text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}