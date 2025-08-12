import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Heart, Lightbulb, Rocket } from 'lucide-react';

const AboutSection: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const values = [
       {
    icon: Target,
    title: 'Mission-Driven',
    description: 'Guiding students to learn, practice, and grow by bridging the gap between college academics and real-world skills.',
},
{
    icon: Heart,
    title: 'Community First',
    description: 'Fostering a friendly, inclusive space where members support each other through coding help, resource sharing, and mentorship.',
},
{
    icon: Lightbulb,
    title: 'Innovation Hub',
    description: 'Encouraging creative problem-solving through hackathons, projects, and idea-sharing sessions.',
},
{
    icon: Rocket,
    title: 'Future Ready',
    description: 'Equipping members with in-demand skills, industry insights, and confidence to excel in both technical and soft skills.',
},

    ];

    return (
        <section id="about" className="py-24 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={ref}
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-6">
                        About Techverse
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Techverse is a student-led coding and soft skills club dedicated to helping peers learn, grow, and succeed through DSA practice, web development, group discussions, resource sharing, and hackathons.
                    </p>

                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                            Turning Passion into Projects
                        </h3>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                            Techverse is more than just a club — it’s a space where ideas grow into real-world projects.
                            We blend theory with hands-on learning through coding challenges, collaborative projects,
                            and skill-building sessions designed for every level.
                        </p>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            Whether you’re joining your first workshop, tackling daily DSA problems, sharing resources,
                            or competing in hackathons, Techverse gives you the tools, guidance, and community to learn,
                            build, and make an impact.
                        </p>


                        <div className="flex flex-wrap gap-4">
                            <div className="bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full">
                                <span className="text-blue-600 dark:text-blue-400 font-medium">Daily Coding Challenges</span>
                            </div>
                            <div className="bg-purple-100 dark:bg-purple-900/30 px-4 py-2 rounded-full">
                                <span className="text-purple-600 dark:text-purple-400 font-medium">Collaborative Projects</span>
                            </div>
                            <div className="bg-green-100 dark:bg-green-900/30 px-4 py-2 rounded-full">
                                <span className="text-green-600 dark:text-green-400 font-medium">Active Peer Mentorship</span>
                            </div>

                        </div>
                    </motion.div>

                    {/* Image/Visual */}
                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className="relative glass rounded-2xl p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="h-4 bg-blue-300 dark:bg-blue-600 rounded animate-pulse"></div>
                                    <div className="h-4 bg-purple-300 dark:bg-purple-600 rounded animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                                    <div className="h-4 bg-green-300 dark:bg-green-600 rounded animate-pulse" style={{ animationDelay: '1s' }}></div>
                                </div>
                                <div className="space-y-4">
                                    <div className="h-4 bg-indigo-300 dark:bg-indigo-600 rounded animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                                    <div className="h-4 bg-pink-300 dark:bg-pink-600 rounded animate-pulse" style={{ animationDelay: '2s' }}></div>
                                    <div className="h-4 bg-yellow-300 dark:bg-yellow-600 rounded animate-pulse" style={{ animationDelay: '2.5s' }}></div>
                                </div>
                            </div>
                            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl rotate-12 shadow-xl"></div>
                            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg -rotate-12 shadow-xl"></div>
                        </div>
                    </motion.div>
                </div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            className="card-hover glass rounded-xl p-6 text-center bg-white dark:bg-gray-800"
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                        >
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <value.icon className="h-6 w-6 text-white" />
                            </div>
                            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                                {value.title}
                            </h4>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {value.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutSection;