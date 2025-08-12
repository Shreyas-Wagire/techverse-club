import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code2, Users, Zap } from 'lucide-react';

const Hero: React.FC = () => {
    const floatingElements = [
        { icon: Code2, delay: 0, duration: 6 },
        { icon: Users, delay: 1, duration: 8 },
        { icon: Zap, delay: 2, duration: 7 },
    ];

    return (
        <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900 overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0">
                {/* Gradient Orbs */}
                <div className="absolute top-20 left-20 w-72 h-72 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-300/20 dark:bg-green-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

                {/* Floating Icons */}
                {floatingElements.map(({ icon: Icon, delay, duration }, index) => (
                    <motion.div
                        key={index}
                        className="absolute opacity-10 dark:opacity-20"
                        animate={{
                            y: [0, -20, 0],
                            x: [0, 10, -10, 0],
                            rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                            duration,
                            repeat: Infinity,
                            delay,
                            ease: "easeInOut",
                        }}
                        style={{
                            top: `${20 + Math.random() * 60}%`,
                            left: `${10 + Math.random() * 80}%`,
                        }}
                    >
                        <Icon className="h-16 w-16 text-blue-500" />
                    </motion.div>
                ))}

                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-5 dark:opacity-10"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, #3B82F6 1px, transparent 0)',
                        backgroundSize: '50px 50px',
                    }}
                ></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
                <div className="text-center">
                    {/* Logo Animation */}
                    {/* <motion.div
                        className="flex justify-center mb-8"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="relative">
                            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-2xl">
                                <Code2 className="h-12 w-12 text-white" />
                            </div>
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl"
                                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                        </div>
                    </motion.div> */}

                    {/* Main Heading */}
                    <motion.h1
                        className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-6"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="gradient-text">Techverse</span>
                    </motion.h1>

                    {/* Tagline */}
                    <motion.p
                        className="text-2xl sm:text-3xl lg:text-4xl text-gray-600 dark:text-gray-300 mb-4 font-light"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Innovate. Code. Collaborate.
                    </motion.p>

                    {/* Subtitle */}
                    <motion.p
                        className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        Join our vibrant community of tech enthusiasts, where cutting-edge ideas meet
                        practical implementation. Build the future, one line of code at a time.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <motion.button
                            onClick={() => window.open('https://forms.google.com/club-registration', '_blank')}
                            className="group btn-primary px-8 py-4 text-white rounded-xl font-semibold text-lg flex items-center space-x-2 shadow-xl"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Sparkles className="h-5 w-5" />
                            <span>Join Techverse</span>
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </motion.button>

                        <motion.button
                            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-4 text-gray-700 dark:text-gray-300 rounded-xl font-semibold text-lg border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-500 dark:hover:text-blue-400 transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Learn More
                        </motion.button>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                    >
                        {[
                            { number: '100+', label: 'Active Members' },
                            { number: '20+', label: 'GD Members' },
                            { number: '25+', label: 'Resources Shared' },
                            { number: '5', label: 'Specialized Groups' }
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                className="glass rounded-xl p-6 text-center backdrop-blur-sm"
                                whileHover={{ scale: 1.05, y: -5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                                <div className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2 animate-pulse"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;