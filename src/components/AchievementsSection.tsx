import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Award, Star, Target, Zap, Crown, Calendar, Users, Rocket, Code2, Lightbulb, TrendingUp, Users2, BookOpen, Globe } from 'lucide-react';

const AchievementsSection: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const achievements = [
        {
            icon: Trophy,
            title: 'Hackathon Champions',
            description: 'Multiple wins in inter-college hackathons with innovative solutions',
            stats: '15+ Wins',
            color: 'from-amber-500 to-orange-600',
            bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
            accent: 'bg-amber-500'
        },
        {
            icon: Code2,
            title: 'DSA Excellence',
            description: 'Daily challenges and weekly problem-solving sessions',
            stats: '500+ Problems',
            color: 'from-blue-500 to-indigo-600',
            bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20',
            accent: 'bg-blue-500'
        },
        {
            icon: Users2,
            title: 'Community Growth',
            description: 'Rapidly expanding network of tech enthusiasts',
            stats: '200+ Members',
            color: 'from-emerald-500 to-teal-600',
            bgColor: 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20',
            accent: 'bg-emerald-500'
        },
        {
            icon: BookOpen,
            title: 'Knowledge Hub',
            description: 'Curated resources and tutorials for continuous learning',
            stats: '1000+ Resources',
            color: 'from-purple-500 to-pink-600',
            bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20',
            accent: 'bg-purple-500'
        },
        {
            icon: TrendingUp,
            title: 'Placement Success',
            description: 'Strong track record in internships and job placements',
            stats: '85% Success',
            color: 'from-green-500 to-emerald-600',
            bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20',
            accent: 'bg-green-500'
        },
        {
            icon: Globe,
            title: 'Global Recognition',
            description: 'Featured in tech communities and educational platforms',
            stats: '10+ Awards',
            color: 'from-violet-500 to-purple-600',
            bgColor: 'bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20',
            accent: 'bg-violet-500'
        }
    ];

    const journeyMilestones = [
        {
            year: '2025',
            month: 'June',
            day: '02',
            event: 'TechVerse Founded',
            description: 'Launched the community with a vision to connect tech enthusiasts and foster innovation',
            icon: Rocket
        },
        {
            year: '2025',
            month: 'June',
            day: '18',
            event: 'Tech Journey Begins',
            description: 'Started our first comprehensive learning and collaboration series for members',
            icon: Code2
        },
        {
            year: '2025',
            month: 'August',
            day: '13',
            event: 'GD Sessions Launch',
            description: 'Initiated regular Group Discussion sessions to boost knowledge sharing and critical thinking',
            icon: Users
        },
        {
            year: '2025',
            month: 'September',
            day: '01',
            event: 'Innovation Hub Created',
            description: 'Established dedicated spaces for creative projects and innovative thinking',
            icon: Lightbulb
        }
    ];

    return (
        <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <motion.div
                    ref={ref}
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium mb-6">
                        <Star className="w-4 h-4" />
                        Celebrating Success
                    </div>
                    
                    <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6">
                        Our Achievements
                    </h2>
                    
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
                        From groundbreaking innovations to community milestones, discover how we're 
                        <span className="font-semibold text-blue-600 dark:text-blue-400"> shaping the future of tech education</span> 
                        one achievement at a time.
                    </p>
                </motion.div>

                {/* Achievements Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {achievements.map((achievement, index) => (
                        <motion.div
                            key={index}
                            className={`${achievement.bgColor} rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 relative overflow-hidden group hover:shadow-2xl transition-all duration-500`}
                            initial={{ opacity: 0, y: 50, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                        >
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full transform translate-x-8 -translate-y-8"></div>
                                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-gray-400 to-gray-600 rounded-full transform -translate-x-6 translate-y-6"></div>
                            </div>

                            {/* Stats Badge */}
                            <div className="absolute top-4 right-4">
                                <div className={`px-3 py-1 rounded-full text-xs font-bold text-white ${achievement.accent}`}>
                                    {achievement.stats}
                                </div>
                            </div>

                            {/* Icon Container */}
                            <motion.div
                                className={`w-20 h-20 bg-gradient-to-r ${achievement.color} rounded-2xl flex items-center justify-center mb-6 relative z-10 shadow-lg`}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <achievement.icon className="h-10 w-10 text-white" />
                            </motion.div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 relative z-10 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                                {achievement.title}
                            </h3>

                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed relative z-10">
                                {achievement.description}
                            </p>

                            {/* Hover Glow Effect */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl pointer-events-none`}></div>
                            
                            {/* Bottom Accent Line */}
                            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${achievement.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                        </motion.div>
                    ))}
                </div>

                {/* Our Journey Timeline */}
                <motion.div
                    className="mt-20"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full text-sm font-medium mb-4">
                            <Calendar className="w-3 h-3" />
                            Our Journey
                        </div>
                        <h3 className="text-3xl font-bold gradient-text mb-4">
                            Building the Future Together
                        </h3>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            From humble beginnings to becoming a leading tech community.
                        </p>
                    </div>

                    {/* Timeline */}
                    <div className="relative max-w-4xl mx-auto">
                        {/* Central Timeline Line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 opacity-60"></div>
                        
                        <div className="space-y-8">
                            {journeyMilestones.map((milestone, index) => (
                                <motion.div
                                    key={index}
                                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                                >
                                    {/* Content Card */}
                                    <div className={`w-5/12 ${index % 2 === 0 ? 'pr-6 text-right' : 'pl-6 text-left'}`}>
                                        <motion.div
                                            className="glass rounded-xl p-5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-white/20 shadow-lg relative group"
                                            whileHover={{ y: -4, scale: 1.02 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        >
                                            {/* Date Badge */}
                                            <div className="inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-xs font-medium mb-3">
                                                <Calendar className="w-2.5 h-2.5" />
                                                {milestone.month} {milestone.day}
                                            </div>

                                            {/* Event Title */}
                                            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors duration-300">
                                                {milestone.event}
                                            </h4>

                                            {/* Description */}
                                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                {milestone.description}
                                            </p>
                                        </motion.div>
                                    </div>

                                    {/* Timeline Node */}
                                    <div className="relative z-10">
                                        <motion.div
                                            className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-white dark:border-gray-900 shadow-lg relative"
                                            whileHover={{ scale: 1.2 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        >
                                            {/* Icon in the center */}
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <milestone.icon className="w-2 h-2 text-white" />
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Empty space for alignment */}
                                    <div className="w-5/12"></div>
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