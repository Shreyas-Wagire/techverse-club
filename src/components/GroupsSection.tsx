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
    Star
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
            color: 'from-orange-500 to-red-500',
            bgColor: 'bg-orange-50 dark:bg-orange-900/20',
            stats: { members: '120+', events: '10+', achievements: 'Multiple Campus Wins' },
            highlights: [
                'Team-based coding challenges',
                'Real-world problem statements',
                'Guidance from industry mentors'
            ]
        },

        {
            name: 'DSA',
            slug: 'dsa',
            icon: Brain,
            description: 'Sharpen your problem-solving skills with daily DSA challenges and interactive coding sessions.',
            color: 'from-blue-500 to-indigo-500',
            bgColor: 'bg-blue-50 dark:bg-blue-900/20',
            stats: { members: '200+', events: '50+', achievements: 'Placement-Ready Students' },
            highlights: ['Daily practice problems', 'Doubt-solving support', 'Peer-to-peer coding sessions']
        },
        {
            name: 'Web Development',
            slug: 'web-development',
            icon: Globe,
            description: 'Learn and build responsive, modern websites from scratch to deployment.',
            color: 'from-green-500 to-emerald-500',
            bgColor: 'bg-green-50 dark:bg-green-900/20',
            stats: { members: '180+', events: '20+', achievements: 'Deployed Live Projects' },
            highlights: ['Full-stack training', 'Hands-on mini projects', 'Real-world deployment']
        },
        {
            name: 'GD',
            slug: 'gd',
            icon: MessageCircle,
            description: 'Improve communication, critical thinking, and confidence with thrice-weekly group discussions.',
            color: 'from-purple-500 to-pink-500',
            bgColor: 'bg-purple-50 dark:bg-purple-900/20',
            stats: { members: '150+', events: '60+', achievements: 'Campus-Level Discussion Leaders' },
            highlights: ['Thrice-weekly discussions', 'Topic-based debates', 'Confidence-building activities']
        },
        {
            name: 'Resource Group',
            slug: 'resource-group',
            icon: BookOpen,
            description: 'Access daily curated tech resources, best learning paths, and targeted practice materials.',
            color: 'from-teal-500 to-cyan-500',
            bgColor: 'bg-teal-50 dark:bg-teal-900/20',
            stats: { members: '100+', events: '365+', achievements: 'Organized Resource Library' },
            highlights: ['Daily curated content', 'Best resource recommendations', 'Structured learning roadmaps']
        }


    ];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
    };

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
                        Our Groups
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Dive deep into your areas of interest with our specialized groups. Each community offers
                        unique learning opportunities, mentorship, and hands-on projects.
                    </p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {groups.map((group, index) => (
                        <motion.div
                            key={group.slug}
                            className="group relative card-hover"
                            variants={itemVariants}
                            transition={{ duration: 0.6 }}
                        >
                            <div className={`${group.bgColor} rounded-2xl p-8 h-full border border-gray-200 dark:border-gray-700 relative overflow-hidden`}>
                                {/* Background Pattern */}
                                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                                    <div className={`w-full h-full bg-gradient-to-br ${group.color} rounded-full transform translate-x-8 -translate-y-8`}></div>
                                </div>

                                {/* Icon */}
                                <div className={`w-16 h-16 bg-gradient-to-r ${group.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <group.icon className="h-8 w-8 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                    {group.name}
                                </h3>

                                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                                    {group.description}
                                </p>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-4 mb-6">
                                    <div className="text-center">
                                        <Users className="h-4 w-4 text-gray-500 mx-auto mb-1" />
                                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{group.stats.members}</div>
                                        <div className="text-xs text-gray-500">Members</div>
                                    </div>
                                    <div className="text-center">
                                        <Clock className="h-4 w-4 text-gray-500 mx-auto mb-1" />
                                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{group.stats.events}</div>
                                        <div className="text-xs text-gray-500">Events</div>
                                    </div>
                                    <div className="text-center">
                                        <Star className="h-4 w-4 text-gray-500 mx-auto mb-1" />
                                        <div className="text-xs text-gray-500 font-medium">{group.stats.achievements}</div>
                                    </div>
                                </div>

                                {/* Highlights */}
                                <div className="mb-6">
                                    <ul className="space-y-2">
                                        {group.highlights.map((highlight, idx) => (
                                            <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                                                <div className={`w-2 h-2 bg-gradient-to-r ${group.color} rounded-full mr-3`}></div>
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* CTA */}
                                <Link
                                    to={`/group/${group.slug}`}
                                    className="inline-flex items-center text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium group-hover:gap-3 gap-2 transition-all duration-300"
                                >
                                    <span>Explore Group</span>
                                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                                </Link>

                                {/* Hover Overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl pointer-events-none`}></div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                        Can't decide? Join multiple groups and explore your interests!
                    </p>
                    <button
                        onClick={() => window.open('https://chat.whatsapp.com/IIi5w2Agj2OHGcFNNcclM2?mode=ac_t', '_blank')}
                        className="btn-primary px-8 py-4 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-shadow duration-300"
                    >
                        Join Techverse Today
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default GroupsSection;