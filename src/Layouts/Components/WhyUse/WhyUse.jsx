'use client'
import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Shield, HeartHandshake, Users, Meh, Lock, VenetianMask } from 'lucide-react';
import Lottie from 'lottie-react';
import animationData from '../../../../public/animation/ChatAnimation.json';
import Container from '@/Layouts/Sheared/Container/Container';

const WhyUse = () => {
    const features = [
        {
            icon: <VenetianMask className="w-10 h-10 text-primary" />,
            title: "100% Anonymous",
            description: "No real names, no judgment. Just you and your thoughts in a safe space where your identity remains completely hidden. Express yourself freely without the fear of being recognized.",
            className: "md:col-span-2 md:row-span-2",
            gradient: "from-primary/10 to-transparent",
            delay: 0.1,
            lottie: animationData
        },
        {
            icon: <HeartHandshake className="w-8 h-8 text-secondary" />,
            title: "Mental Support",
            description: "A compassionate community dedicated to listening and supporting you through loneliness.",
            className: "md:col-span-1 md:row-span-1",
            gradient: "from-secondary/10 to-transparent",
            delay: 0.2
        },
        {
            icon: <Users className="w-8 h-8 text-accent" />,
            title: "Real Connection",
            description: "Talk to real people, not bots. Experience meaningful conversations with empathetic peers.",
            className: "md:col-span-1 md:row-span-1",
            gradient: "from-accent/10 to-transparent",
            delay: 0.3
        },
        {
            icon: <Meh className="w-8 h-8 text-info" />,
            title: "Mood-Based Matching",
            description: "Find people who understand exactly how you feel right now. Our system connects you based on your current emotional state to ensure instant relatability.",
            className: "md:col-span-3 md:row-span-1",
            gradient: "from-info/10 to-transparent",
            delay: 0.4
        },
        {
            icon: <Shield className="w-8 h-8 text-success" />,
            title: "Safe & Secure",
            description: "Built-in tools like blocking, reporting, and distress support ensure a secure environment.",
            className: "md:col-span-1 md:row-span-1",
            gradient: "from-success/10 to-transparent",
            delay: 0.5
        },
        {
            icon: <Lock className="w-8 h-8 text-warning" />,
            title: "Private Journal",
            description: "Keep a personal diary of your thoughts and progress. Your private journal is yours alone, completely secure and confidential, allowing you to reflect on your journey.",
            className: "md:col-span-2 md:row-span-1",
            gradient: "from-warning/10 to-transparent",
            delay: 0.6
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0, scale: 0.95 },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
     <Container>
           <section className="py-24 bg-base-100 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -60, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[100px]"
                />
            </div>

            <div className="">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-base-200 text-sm font-medium text-primary mb-4 border border-base-300">
                        Why Choose Us
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-base-content to-base-content/60 bg-clip-text text-transparent">
                        Discover a Better Way to <span className="text-primary">Connect</span>
                    </h2>
                    <p className="text-xl text-base-content/60 max-w-2xl mx-auto leading-relaxed">
                        A sanctuary for your mind. Experience the freedom of anonymity coupled with the warmth of genuine human connection.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6  px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mx-auto"
                >
                    {features.map((feature, index) => (
                        <SpotlightCard key={index} feature={feature} index={index} itemVariants={itemVariants} />
                    ))}
                </motion.div>
            </div>
        </section>
     </Container>
    );
};

const SpotlightCard = ({ feature, index, itemVariants }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        let { left, top } = currentTarget.getBoundingClientRect();

        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <Container>
            <motion.div
                variants={itemVariants}
                onMouseMove={handleMouseMove}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group relative overflow-hidden rounded-3xl bg-base-100/40 backdrop-blur-xl border border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 ${feature.className}`}
            >
                {/* Spotlight Effect */}
                <motion.div
                    className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
                    style={{
                        background: useMotionTemplate`
                        radial-gradient(
                        650px circle at ${mouseX}px ${mouseY}px,
                        rgba(255,255,255,0.15),
                        transparent 80%
                        )
                    `,
                    }}
                />

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />

                {/* Glow Effect */}
                <div className="absolute -right-20 -bottom-20 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-500" />

                <div className="relative p-8 h-full flex flex-col justify-between z-10">
                    <div className="mb-6">
                        {/* Floating Icon */}
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: feature.delay
                            }}
                            className="w-14 h-14 rounded-2xl bg-base-100/50 flex items-center justify-center shadow-inner mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/20"
                        >
                            {feature.icon}
                        </motion.div>

                        <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                            {feature.title}
                        </h3>
                        <p className="text-base-content/70 text-lg leading-relaxed">
                            {feature.description}
                        </p>

                        {/* Lottie Animation */}
                        {feature.lottie && (
                            <div className="mt-6 w-full max-w-lg mx-auto">
                                <Lottie animationData={feature.lottie} loop={true} className="w-full h-auto" />
                            </div>
                        )}
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                        <span className="text-sm font-semibold text-primary flex items-center gap-2">
                            Learn more
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </span>
                    </div>
                </div>
            </motion.div>
        </Container>
    );
};

export default WhyUse;