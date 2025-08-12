import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code2, Users, Zap, Trophy, Target, TrendingUp, Globe } from 'lucide-react';

const Hero: React.FC = () => {
    const floatingElements = [
        { icon: Code2, delay: 0, duration: 6, color: 'text-blue-500' },
        { icon: Users, delay: 1, duration: 8, color: 'text-purple-500' },
        { icon: Zap, delay: 2, duration: 7, color: 'text-emerald-500' },
        { icon: Trophy, delay: 3, duration: 9, color: 'text-amber-500' },
        { icon: Target, delay: 4, duration: 7, color: 'text-red-500' },
        { icon: Globe, delay: 5, duration: 8, color: 'text-teal-500' },
    ];

    const stats = [
        { number: '200+', label: 'Active Members', icon: Users, color: 'from-blue-500 to-indigo-500' },
        { number: '60+', label: 'GD Sessions', icon: Target, color: 'from-purple-500 to-pink-500' },
        { number: '1000+', label: 'Resources Shared', icon: TrendingUp, color: 'from-emerald-500 to-teal-500' },
        { number: '5', label: 'Specialized Groups', icon: Globe, color: 'from-amber-500 to-orange-500' }
    ];

    return (
        <section className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/30 overflow-hidden">
            {/* Enhanced Animated Background */}
            <div className="absolute inset-0">
                {/* Gradient Orbs with better positioning */}
                <motion.div 
                    className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-r from-blue-300/30 to-indigo-300/20 dark:from-blue-500/20 dark:to-indigo-500/10 rounded-full blur-3xl"
                    animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div 
                    className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-purple-300/30 to-pink-300/20 dark:from-purple-500/20 dark:to-pink-500/10 rounded-full blur-3xl"
                    animate={{ 
                        scale: [1.2, 1, 1.2],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                />
                <motion.div 
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-emerald-300/30 to-teal-300/20 dark:from-emerald-500/20 dark:to-teal-500/10 rounded-full blur-3xl"
                    animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.4, 0.3]
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
                />

                {/* Enhanced Floating Icons */}
                {floatingElements.map(({ icon: Icon, delay, duration, color }, index) => (
                    <motion.div
                        key={index}
                        className={`absolute opacity-20 dark:opacity-30 ${color}`}
                        animate={{
                            y: [0, -30, 0],
                            x: [0, 15, -15, 0],
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 0.9, 1],
                        }}
                        transition={{
                            duration,
                            repeat: Infinity,
                            delay,
                            ease: "easeInOut",
                        }}
                        style={{
                            top: `${15 + Math.random() * 70}%`,
                            left: `${5 + Math.random() * 90}%`,
                        }}
                    >
                        <Icon className="h-12 w-12" />
                    </motion.div>
                ))}

                {/* Enhanced Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-10 dark:opacity-20"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, #3B82F6 1px, transparent 0)',
                        backgroundSize: '60px 60px',
                    }}
                />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
                <div className="text-center">
                    {/* Enhanced Badge */}
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium mb-6"
                        initial={{ opacity: 0, y: 20, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <Sparkles className="w-4 h-4" />
                        Welcome to TechVerse
                    </motion.div>

                    {/* Enhanced Main Heading */}
                    <motion.h1
                        className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                            TechVerse
                        </span>
                    </motion.h1>

                    {/* Enhanced Tagline */}
                    <motion.p
                        className="text-xl sm:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 mb-4 font-medium"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Innovate. Code. <span className="text-blue-600 dark:text-blue-400">Collaborate.</span>
                    </motion.p>

                    {/* Enhanced Subtitle */}
                    <motion.p
                        className="text-base sm:text-lg lg:text-xl text-gray-500 dark:text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        Join our vibrant community of tech enthusiasts, where cutting-edge ideas meet
                        practical implementation. Build the future, one line of code at a time.
                    </motion.p>

                    {/* Enhanced CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <motion.button
                            onClick={() => window.open('https://forms.google.com/club-registration', '_blank')}
                            className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-semibold text-lg flex items-center gap-3 shadow-xl hover:shadow-2xl transition-all duration-300"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Sparkles className="h-5 w-5" />
                            <span>Join Techverse</span>
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </motion.button>

                        <motion.button
                            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-4 text-gray-700 dark:text-gray-300 rounded-xl font-semibold text-lg border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-500 dark:hover:text-blue-400 transition-all duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Learn More
                        </motion.button>
                    </motion.div>

                    {/* Enhanced Stats Grid */}
                    <motion.div
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="group relative"
                                whileHover={{ scale: 1.05, y: -8 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <div className="glass rounded-2xl p-6 text-center backdrop-blur-sm bg-white/80 dark:bg-gray-800/80 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                                    {/* Background Accent */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                                    
                                    {/* Icon */}
                                    <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                                        <stat.icon className="h-6 w-6 text-white" />
                                    </div>
                                    
                                    {/* Stats */}
                                    <div className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-2">
                                        {stat.number}
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                                        {stat.label}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Enhanced Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm">
                    <motion.div 
                        className="w-1 h-3 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mt-2"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;