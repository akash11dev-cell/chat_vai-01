'use client'

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/Layouts/Sheared/Container/Container";

export default function Hero_Section() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const headingVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const gradientVariants = {
    hidden: { backgroundPosition: "200% center" },
    visible: {
      backgroundPosition: "0% center",
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: 0.3,
      },
    },
    hover: {
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const statItemVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
  };

  const buttonVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  return (
    <Container>

      <motion.div
        className="min-h-screen lg:h-[85vh]  lg:mt-10  mt-20 lg:flex items-center"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="flex-1 max-w-2xl lg:mt-8 md:mt-0 md:pr-8 lg:pr-12">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight md:leading-tight lg:leading-tight"
            variants={headingVariants}
          >
            Our
            <motion.span
              className="bg-gradient-to-r from-primary via-blue-600/60 to-primary bg-clip-text text-transparent ps-3 bg-[length:200%_auto]"
              variants={gradientVariants}
              animate="visible"
              initial="hidden"
            >
              Community
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-600 mt-4 mb-6 md:mt-6 md:mb-8 max-w-2xl"
            variants={itemVariants}
          >
            Fast. Secure. Beautiful.
            <br className="hidden sm:block" />
            Instant messaging for teams, friends and communities — made for today.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6"
            variants={containerVariants}
          >
            <motion.button
              className="bg-primary hover:bg-blue-700 text-white font-semibold py-3 px-6 md:py-3 md:px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-md text-base md:text-lg"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Get Started
            </motion.button>
            <motion.button
              className="bg-white hover:bg-gray-50 text-gray-800 font-semibold py-3 px-6 md:py-3 md:px-8 rounded-lg transition-all duration-300 transform hover:scale-105 border-2 border-gray-200 hover:border-primary/30 text-base md:text-lg"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Learn More
            </motion.button>
          </motion.div>

          {/* Stats or additional info */}
          <motion.div
            className="mt-10 md:mt-16 grid grid-cols-3 gap-4 md:gap-6"
            variants={containerVariants}
          >
            <motion.div variants={statItemVariants}>
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-primary">
                99.9%
              </div>
              <div className="text-gray-600 text-xs md:text-sm lg:text-base">
                Uptime
              </div>
            </motion.div>
            <motion.div variants={statItemVariants}>
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-primary">
                10M+
              </div>
              <div className="text-gray-600 text-xs md:text-sm lg:text-base">
                Users
              </div>
            </motion.div>
            <motion.div variants={statItemVariants}>
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-primary">
                50ms
              </div>
              <div className="text-gray-600 text-xs md:text-sm lg:text-base">
                Delivery Speed
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Image Container - Hidden on extra small screens, shown on medium and up */}
        <motion.div
          className="flex-1 mt-20 md:mt-20 lg:mt-0 flex justify-center items-center"
          variants={imageVariants}
          whileHover="hover"
        >
          <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg">
            <motion.div
              initial={{ rotateY: 10, rotateX: 5 }}
              animate={{ rotateY: 0, rotateX: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: 0.4,
              }}
            >
              <Image
                src="/chatting.png"
                alt="Real-time messaging illustration"
                width={600}
                height={600}
                className="rounded-lg object-cover p-0 lg:p-20"
                priority
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </Container>
  );
}