"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaComments,
  FaBrain,
  FaUserShield,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";
import Container from "@/Layouts/Sheared/Container/Container";

const steps = [
  {
    icon: <FaComments />,
    title: "Type Your Message",
    desc: "Ask a question or start a conversation with ChatVAI just like chatting with a real person.",
  },
  {
    icon: <FaBrain />,
    title: "AI Understands Your Intent",
    desc: "ChatVAI reads your message, understands context, and processes it using advanced AI models.",
  },
  {
    icon: <FaUserShield />,
    title: "Your Privacy Is Protected",
    desc: "Your chats are encrypted and kept private. Only you can access your conversations.",
  },
  {
    icon: <FaLock />,
    title: "Get a Secure Response",
    desc: "Receive a fast, accurate, and secure reply designed to help you instantly.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const HowItWorks = () => {
  const [text, setText] = useState("");
  const fullText = "Can you help me write a professional email?";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, []);

  return (
    <Container>
      <section className="text-gray-900 py-24 relative overflow-hidden">
        {/* Subtle background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.05),transparent_60%)]" />

        <motion.div
          className=" relative z-10"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Header */}
          <motion.div className="text-center mb-16" variants={item}>
            <h2 className="text-4xl font-bold mb-4">
              How <span className="text-blue-600">You</span> Use ChatVAI
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              A simple, secure, and smart way to chat with AI — designed for
              everyday users.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* LEFT – Steps */}
            <div className="space-y-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  whileHover={{ y: -3 }}
                  className="flex gap-5 items-start bg-gray-50 rounded-xl p-6 border border-gray-200 shadow-sm"
                >
                  <div className="text-blue-600 text-2xl mt-1">{step.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* RIGHT – Live Chat Preview */}
            <motion.div
              variants={item}
              className="bg-gray-50 border border-gray-200 rounded-2xl shadow-md h-fit"
            >
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <FaBrain className="text-blue-600" />
                Live Preview
              </h3>

              {/* User Bubble */}
              <div className="bg-blue-100 text-blue-800 rounded-xl p-4 mb-4 max-w-sm">
                {text}
              </div>

              {/* AI Bubble */}
              <motion.div
                className="bg-white border border-gray-200 text-gray-700 rounded-xl p-4 max-w-sm shadow-sm"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              >
                ChatVAI is thinking...
              </motion.div>

              {/* CTA */}
              <motion.a
                href="/chat"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 inline-flex items-center gap-3 bg-blue-600 text-white font-medium py-3 px-6 rounded-lg shadow hover:bg-blue-700 transition-colors"
              >
                Start Chatting
                <FaArrowRight />
              </motion.a>

              <p className="text-gray-500 text-xs mt-4">
                Your conversations stay private and secure.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </Container>
  );
};

export default HowItWorks;
