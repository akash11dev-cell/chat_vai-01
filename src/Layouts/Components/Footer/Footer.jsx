"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";
import Image from "next/image";
import Container from "@/Layouts/Sheared/Container/Container";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <Container>

        <div className="px-6 py-16">
          {/* Top Section */}
          <div className="grid md:grid-cols-4 gap-10">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-semibold text-green-600 cursor-pointer flex items-center gap-2">
                {/* <Image
                src={"/logos/chat-logo.png"}
                alt="Banglades goverment logo"
                width={200}
                height={150}
                className="w-17 h-17 rounded-full"
              /> */}
                ChatVai
              </h2>
              <p className="mt-4 text-sm leading-relaxed">
                A digital platform for land services, applications, and government
                project management. Secure, fast, and citizen-friendly solutions.
              </p>
            </motion.div>

            {/* Links */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-primary cursor-pointer transition">
                  Home
                </li>
                <li className="hover:text-primary cursor-pointer transition">
                  Services
                </li>
                <li className="hover:text-primary cursor-pointer transition">
                  Projects
                </li>
                <li className="hover:text-primary cursor-pointer transition">
                  Contact
                </li>
              </ul>
            </motion.div>

            {/* Support */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li className="hover:text-primary cursor-pointer transition">
                  Help Center
                </li>
                <li className="hover:text-primary cursor-pointer transition">
                  Privacy Policy
                </li>
                <li className="hover:text-primary cursor-pointer transition">
                  Terms & Conditions
                </li>
                <li className="hover:text-primary cursor-pointer transition">
                  Accessibility
                </li>
              </ul>
            </motion.div>

            {/* Social */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">
                Connect With BD
              </h3>
              <div className="flex space-x-4">
                {[FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub].map(
                  (Icon, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-green-600 transition cursor-pointer"
                    >
                      <Icon className="text-white text-sm" />
                    </motion.div>
                  ),
                )}
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8 }}
            className="origin-left h-px bg-gray-700 my-10"
          />

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-center text-sm"
          >
            <p>© {new Date().getFullYear()} ChatVai. All rights reserved.</p>
            <p className="mt-2 md:mt-0">
              Designed & Developed by{" "}
              <span className="text-green-500 font-medium">Team Rayhan</span>
            </p>
          </motion.div>
        </div>

      </Container>
    </footer>
  );
};

export default Footer;