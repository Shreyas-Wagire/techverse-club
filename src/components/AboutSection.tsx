import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Heart, Lightbulb, Rocket, Code2, Users, BookOpen, Globe, ArrowRight, Star, Zap, TrendingUp } from 'lucide-react';

const AboutSection: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const values = [
        {
            icon: Target,
            title: 'Mission-Driven',
            description: 'Guiding students to learn, practice, and grow by bridging the gap between college academics and real-world skills.',
            color: 'from-blue-500 to-indigo-600',
            bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20',
            accent: 'bg-blue-500'
        },
        {
            icon: Heart,
            title: 'Community First',
            description: 'Fostering a friendly, inclusive space where members support each other through coding help, resource sharing, and mentorship.',
            color: 'from-pink-500 to-rose-600',
            bgColor: 'bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20',
            accent: 'bg-pink-500'
        },
        {
            icon: Lightbulb,
            title: 'Innovation Hub',
            description: 'Encouraging creative problem-solving through hackathons, projects, and idea-sharing sessions.',
            color: 'from-amber-500 to-orange-600',
            bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
            accent: 'bg-amber-500'
        },
        {
            icon: Rocket,
            title: 'Future Ready',
            description: 'Equipping members with in-demand skills, industry insights, and confidence to excel in both technical and soft skills.',
            color: 'from-emerald-500 to-teal-600',
            bgColor: 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20',
            accent: 'bg-emerald-500'
        }
    ];

    const features = [
        { icon: Code2, text: 'Daily Coding Challenges', color: 'from-blue-500 to-indigo-500' },
        { icon: Users, text: 'Collaborative Projects', color: 'from-purple-500 to-pink-500' },
        { icon: BookOpen, text: 'Active Peer Mentorship', color: 'from-emerald-500 to-teal-500' },
        { icon: Globe, text: 'Global Tech Community', color: 'from-amber-500 to-orange-500' }
    ];

    const highlights = [
        { number: '500+', label: 'Students Helped', icon: Users },
        { number: '50+', label: 'Projects Completed', icon: Code2 },
        { number: '1000+', label: 'Resources Shared', icon: BookOpen },
        { number: '25+', label: 'Workshops Conducted', icon: TrendingUp }
    ];

    return (
        <section id="about" className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <motion.div
                    ref={ref}
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium mb-6">
                        <Star className="w-4 h-4" />
                        Our Story
                    </div>
                    
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6">
                        About Techverse
                    </h2>
                    
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
                        Techverse is a student-led coding and soft skills club dedicated to helping peers learn, grow, and succeed through 
                        <span className="font-semibold text-blue-600 dark:text-blue-400"> DSA practice</span>, 
                        <span className="font-semibold text-purple-600 dark:text-purple-400"> web development</span>, 
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400"> group discussions</span>, 
                        <span className="font-semibold text-amber-600 dark:text-amber-400"> resource sharing</span>, and 
                        <span className="font-semibold text-red-600 dark:text-red-400"> hackathons</span>.
                    </p>
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                            Turning <span className="text-blue-600 dark:text-blue-400">Passion</span> into <span className="text-purple-600 dark:text-purple-400">Projects</span>
                        </h3>
                        
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                            Techverse is more than just a club — it's a space where ideas grow into real-world projects.
                            We blend theory with hands-on learning through coding challenges, collaborative projects,
                            and skill-building sessions designed for every level.
                        </p>
                        
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            Whether you're joining your first workshop, tackling daily DSA problems, sharing resources,
                            or competing in hackathons, Techverse gives you the tools, guidance, and community to learn,
                            build, and make an impact.
                        </p>

                        {/* Enhanced Feature Tags */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    className="flex items-center gap-3 p-3 bg-white/80 dark:bg-gray-800/80 rounded-xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm"
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                >
                                    <div className={`w-8 h-8 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center`}>
                                        <feature.icon className="h-4 w-4 text-white" />
                                    </div>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        {feature.text}
                                    </span>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <motion.button
                            onClick={() => window.open('https://forms.google.com/club-registration', '_blank')}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>Join Our Community</span>
                            <ArrowRight className="h-4 w-4" />
                        </motion.button>
                    </motion.div>

                    {/* Enhanced Visual */}
                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className="relative glass rounded-3xl p-8 bg-gradient-to-br from-blue-50/80 to-purple-50/80 dark:from-gray-800/80 dark:to-gray-700/80 border border-white/20 shadow-2xl backdrop-blur-sm">
                            {/* Animated Code Lines */}
                            <div className="grid grid-cols-2 gap-6 mb-6">
                                <div className="space-y-4">
                                    <motion.div 
                                        className="h-3 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"
                                        animate={{ width: ['60%', '100%', '60%'] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                    />
                                    <motion.div 
                                        className="h-3 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full"
                                        animate={{ width: ['80%', '100%', '80%'] }}
                                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                    />
                                    <motion.div 
                                        className="h-3 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                                        animate={{ width: ['70%', '100%', '70%'] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                    />
                                </div>
                                <div className="space-y-4">
                                    <motion.div 
                                        className="h-3 bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-full"
                                        animate={{ width: ['90%', '100%', '90%'] }}
                                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                                    />
                                    <motion.div 
                                        className="h-3 bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"
                                        animate={{ width: ['65%', '100%', '65%'] }}
                                        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                                    />
                                    <motion.div 
                                        className="h-3 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
                                        animate={{ width: ['75%', '100%', '75%'] }}
                                        transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
                                    />
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl rotate-12 shadow-xl animate-pulse" />
                            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-lg -rotate-12 shadow-xl animate-pulse" style={{ animationDelay: '1s' }} />
                            <div className="absolute top-1/2 -right-2 w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg rotate-45 shadow-lg animate-pulse" style={{ animationDelay: '2s' }} />
                        </div>
                    </motion.div>
                </div>

                {/* Highlights Section */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {highlights.map((highlight, index) => (
                            <motion.div
                                key={index}
                                className="text-center p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300"
                                whileHover={{ y: -4, scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                                    <highlight.icon className="h-6 w-6 text-white" />
                                </div>
                                <div className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-1">
                                    {highlight.number}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                                    {highlight.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Enhanced Values Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            className={`${value.bgColor} rounded-2xl p-6 text-center border border-gray-200/50 dark:border-gray-700/50 relative overflow-hidden group hover:shadow-xl transition-all duration-300`}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                            whileHover={{ y: -4 }}
                        >
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full transform translate-x-4 -translate-y-4"></div>
                                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-gray-400 to-gray-600 rounded-full transform -translate-x-3 translate-y-3"></div>
                            </div>

                            {/* Icon */}
                            <div className={`w-14 h-14 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg relative z-10`}>
                                <value.icon className="h-7 w-7 text-white" />
                            </div>
                            
                            {/* Content */}
                            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 relative z-10">
                                {value.title}
                            </h4>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed relative z-10">
                                {value.description}
                            </p>

                            {/* Hover Accent */}
                            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${value.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutSection;