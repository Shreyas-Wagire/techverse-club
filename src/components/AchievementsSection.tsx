import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Award, Star, Target, Zap, Crown } from 'lucide-react';

const AchievementsSection: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const achievements = [
        {
            icon: Trophy,
            title: 'Successful Hackathon Participation',
            description: 'Our members regularly participate and excel in inter-college hackathons with innovative solutions.',
            color: 'from-yellow-500 to-orange-500',
            bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
        },
        {
            icon: Award,
            title: 'Active Coding Community',
            description: 'Daily DSA challenges and weekly problem-solving sessions helping students ace interviews.',
            color: 'from-blue-500 to-indigo-500',
            bgColor: 'bg-blue-50 dark:bg-blue-900/20'
        },
        {
            icon: Star,
            title: 'Impactful Learning Hub',
            description: 'Recognized within the campus as one of the most resourceful and active tech clubs.',
            color: 'from-purple-500 to-pink-500',
            bgColor: 'bg-purple-50 dark:bg-purple-900/20'
        },
        {
            icon: Target,
            title: 'Strong Placement Support',
            description: 'Guidance and practice sessions leading to internships and placement readiness for members.',
            color: 'from-green-500 to-emerald-500',
            bgColor: 'bg-green-50 dark:bg-green-900/20'
        },
        {
            icon: Zap,
            title: 'Consistent Knowledge Sharing',
            description: 'Daily curated resources and tutorials posted to keep members learning and growing.',
            color: 'from-teal-500 to-cyan-500',
            bgColor: 'bg-teal-50 dark:bg-teal-900/20'
        },
        {
            icon: Crown,
            title: 'Leadership Development',
            description: 'Group discussions and collaborative projects building communication and leadership skills.',
            color: 'from-indigo-500 to-purple-500',
            bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
        }

    ];

    return (
        <section className="py-24 bg-white dark:bg-gray-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={ref}
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-6">
                        Our Achievements
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Recognition and success stories that showcase the impact and excellence
                        of our vibrant tech community.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {achievements.map((achievement, index) => (
                        <motion.div
                            key={index}
                            className={`${achievement.bgColor} rounded-2xl p-8 card-hover border border-gray-200 dark:border-gray-700 relative overflow-hidden group`}
                            initial={{ opacity: 0, y: 50, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            {/* Background Decoration */}
                            <div className="absolute top-0 right-0 w-24 h-24 opacity-10">
                                <div className={`w-full h-full bg-gradient-to-br ${achievement.color} rounded-full transform translate-x-6 -translate-y-6 group-hover:scale-110 transition-transform duration-300`}></div>
                            </div>

                            {/* Icon */}
                            <motion.div
                                className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-xl flex items-center justify-center mb-6 relative z-10`}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <achievement.icon className="h-8 w-8 text-white" />
                            </motion.div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 relative z-10">
                                {achievement.title}
                            </h3>

                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed relative z-10">
                                {achievement.description}
                            </p>

                            {/* Hover Effect */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl pointer-events-none`}></div>
                        </motion.div>
                    ))}
                </div>

                {/* Timeline Section */}
                <motion.div
                    className="mt-20"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <h3 className="text-3xl font-bold text-center gradient-text mb-12">
                        Our Journey
                    </h3>

                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 opacity-30"></div>

                        <div className="space-y-16">
                            {[
                                
                                    { year: '2025-06-02', event: 'Founded Techverse', description: 'Launched the community with a vision to connect and grow together' },
                                    { year: '2025-06-18', event: 'Tech Journey Started', description: 'Began our first learning and collaboration series' },
                                    { year: '2025-08-13', event: 'Group Discussions Initiated', description: 'Started regular GD sessions to boost knowledge sharing' }
                                
                            ].map((milestone, index) => (
                                <motion.div
                                    key={index}
                                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                                >
                                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                                        <div className="glass rounded-xl p-6 bg-white dark:bg-gray-800">
                                            <div className="text-2xl font-bold gradient-text mb-2">{milestone.year}</div>
                                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                                {milestone.event}
                                            </h4>
                                            <p className="text-gray-600 dark:text-gray-400">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Timeline Dot */}
                                    <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white dark:border-gray-900 relative z-10 shadow-lg"></div>

                                    <div className="w-1/2"></div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AchievementsSection;