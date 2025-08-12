import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    Trophy,
    Brain,
    Globe,
    MessageCircle,
    BookOpen,
    ArrowRight,
    Users,
    Clock,
    Star,
    Sparkles,
    Target,
    TrendingUp
} from 'lucide-react';

const GroupsSection: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const groups = [
        {
            name: 'Hackathons',
            slug: 'hackathons',
            icon: Trophy,
            description: 'Collaborate, innovate, and compete in high-energy hackathons that challenge your skills and creativity.',
            color: 'from-amber-500 to-orange-600',
            bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
            accent: 'bg-amber-500',
            stats: { members: '120+', events: '10+', achievements: 'Multiple Campus Wins' },
            highlights: [
                'Team-based coding challenges',
                'Real-world problem statements',
                'Guidance from industry mentors'
            ],
            features: ['24hr Challenges', 'Team Building', 'Mentorship']
        },

        {
            name: 'DSA',
            slug: 'dsa',
            icon: Brain,
            description: 'Sharpen your problem-solving skills with daily DSA challenges and interactive coding sessions.',
            color: 'from-blue-500 to-indigo-600',
            bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20',
            accent: 'bg-blue-500',
            stats: { members: '200+', events: '50+', achievements: 'Placement-Ready Students' },
            highlights: ['Daily practice problems', 'Doubt-solving support', 'Peer-to-peer coding sessions'],
            features: ['Daily Problems', 'Doubt Support', 'Peer Sessions']
        },
        {
            name: 'Web Development',
            slug: 'web-development',
            icon: Globe,
            description: 'Learn and build responsive, modern websites from scratch to deployment.',
            color: 'from-emerald-500 to-teal-600',
            bgColor: 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20',
            accent: 'bg-emerald-500',
            stats: { members: '180+', events: '20+', achievements: 'Deployed Live Projects' },
            highlights: ['Full-stack training', 'Hands-on mini projects', 'Real-world deployment'],
            features: ['Full-Stack', 'Live Projects', 'Deployment']
        },
        {
            name: 'GD',
            slug: 'gd',
            icon: MessageCircle,
            description: 'Improve communication, critical thinking, and confidence with thrice-weekly group discussions.',
            color: 'from-purple-500 to-pink-600',
            bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20',
            accent: 'bg-purple-500',
            stats: { members: '150+', events: '60+', achievements: 'Campus-Level Discussion Leaders' },
            highlights: ['Thrice-weekly discussions', 'Topic-based debates', 'Confidence-building activities'],
            features: ['Weekly Debates', 'Confidence Building', 'Topic Focus']
        },
        {
            name: 'Resource Group',
            slug: 'resource-group',
            icon: BookOpen,
            description: 'Access daily curated tech resources, best learning paths, and targeted practice materials.',
            color: 'from-teal-500 to-cyan-600',
            bgColor: 'bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20',
            accent: 'bg-teal-500',
            stats: { members: '100+', events: '365+', achievements: 'Organized Resource Library' },
            highlights: ['Daily curated content', 'Best resource recommendations', 'Structured learning roadmaps'],
            features: ['Daily Content', 'Best Resources', 'Learning Paths']
        }
    ];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: { opacity: 1, y: 0, scale: 1 }
    };

    return (
        <section className="py-16 bg-gradient-to-br from-gray-50 via-white to-purple-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/20 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <motion.div
                    ref={ref}
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        Specialized Communities
                    </div>
                    
                    <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-pink-800 bg-clip-text text-transparent mb-4">
                        Our Groups
                    </h2>
                    
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Dive deep into your areas of interest with our specialized groups. Each community offers
                        <span className="font-semibold text-purple-600 dark:text-purple-400"> unique learning opportunities</span>, 
                        mentorship, and hands-on projects that accelerate your growth.
                    </p>
                </motion.div>

                {/* Groups Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {groups.map((group) => (
                        <motion.div
                            key={group.slug}
                            className="group relative"
                            variants={itemVariants}
                            transition={{ duration: 0.6 }}
                            whileHover={{ y: -4 }}
                        >
                            <div className={`${group.bgColor} rounded-2xl p-6 h-full border border-gray-200/50 dark:border-gray-700/50 relative overflow-hidden hover:shadow-xl transition-all duration-300`}>
                                {/* Background Pattern */}
                                <div className="absolute inset-0 opacity-5 group-hover:opacity-8 transition-opacity duration-300">
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full transform translate-x-6 -translate-y-6"></div>
                                    <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-gray-400 to-gray-600 rounded-full transform -translate-x-4 translate-y-4"></div>
                                </div>

                                {/* Feature Tags */}
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {group.features.map((feature, idx) => (
                                        <span key={idx} className={`px-2.5 py-1 rounded-full text-xs font-medium text-white ${group.accent} opacity-90`}>
                                            {feature}
                                        </span>
                                    ))}
                                </div>

                                {/* Icon */}
                                <div className={`w-16 h-16 bg-gradient-to-r ${group.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300 shadow-md`}>
                                    <group.icon className="h-8 w-8 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                                    {group.name}
                                </h3>

                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                                    {group.description}
                                </p>

                                {/* Enhanced Stats */}
                                <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                                    <div className="text-center">
                                        <Users className="h-4 w-4 text-gray-500 mx-auto mb-1" />
                                        <div className="text-sm font-bold text-gray-900 dark:text-white">{group.stats.members}</div>
                                        <div className="text-xs text-gray-500">Members</div>
                                    </div>
                                    <div className="text-center">
                                        <Clock className="h-4 w-4 text-gray-500 mx-auto mb-1" />
                                        <div className="text-sm font-bold text-gray-900 dark:text-white">{group.stats.events}</div>
                                        <div className="text-xs text-gray-500">Events</div>
                                    </div>
                                    <div className="text-center">
                                        <Star className="h-4 w-4 text-gray-500 mx-auto mb-1" />
                                        <div className="text-xs text-gray-500 font-medium leading-tight">{group.stats.achievements}</div>
                                    </div>
                                </div>

                                {/* Highlights */}
                                <div className="mb-4">
                                    <ul className="space-y-2">
                                        {group.highlights.map((highlight, idx) => (
                                            <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-center">
                                                <div className={`w-1.5 h-1.5 bg-gradient-to-r ${group.color} rounded-full mr-2 flex-shrink-0`}></div>
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Enhanced CTA */}
                                <Link
                                    to={`/group/${group.slug}`}
                                    className="inline-flex items-center justify-center w-full py-2.5 px-3 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium rounded-lg group-hover:gap-2 gap-1.5 transition-all duration-300 border border-gray-200/50 dark:border-gray-600/50 text-sm"
                                >
                                    <span>Explore Group</span>
                                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
                                </Link>

                                {/* Hover Glow Effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl pointer-events-none`}></div>
                                
                                {/* Bottom Accent Line */}
                                <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${group.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Enhanced Call to Action */}
                <motion.div
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <div className="max-w-2xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                            <Target className="w-3.5 h-3.5" />
                            Ready to Start Your Journey?
                        </div>
                        
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                            Can't decide? Join multiple groups and explore your interests!
                        </h3>
                        
                        <p className="text-base text-gray-600 dark:text-gray-400 mb-6">
                            Our flexible membership allows you to participate in multiple groups and discover what excites you most.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                            <button
                                onClick={() => window.open('https://chat.whatsapp.com/IIi5w2Agj2OHGcFNNcclM2?mode=ac_t', '_blank')}
                                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                            >
                                <TrendingUp className="w-4 h-4" />
                                Join Techverse Today
                            </button>
                            
                            <button className="px-6 py-3 bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 rounded-lg font-semibold text-base transition-all duration-300 flex items-center gap-2">
                                <Users className="w-4 h-4" />
                                Learn More
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default GroupsSection;