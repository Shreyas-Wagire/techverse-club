import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Trophy,
    Brain,
    Globe,
    MessageCircle,
    BookOpen,
    Users,
    Calendar,
    ExternalLink,
    Star,
    MapPin
} from 'lucide-react';

const GroupPage: React.FC = () => {
    const { groupName } = useParams<{ groupName: string }>();

    const groupData = {
        'hackathons': {
            name: 'Hackathons',
            icon: Trophy,
            color: 'from-orange-500 to-red-500',
            bgColor: 'bg-orange-50 dark:bg-orange-900/20',
            description: 'Participate in collaborative coding events to learn, innovate, and have fun.',
            longDescription: 'Our hackathon group is focused on preparing members for upcoming competitions while building teamwork and problem-solving skills. We share challenges, brainstorm solutions, and guide beginners through their first hackathon experience.',
            stats: { members: '50+', events: '0', winRate: 'N/A' },
            upcomingEvents: [
                { name: 'Internal Techverse Hackathon', date: '2025-09-15', location: 'Campus Lab', prize: 'Certificates & Recognition' }
            ],
            pastAchievements: [],
            skills: ['Problem Solving', 'Team Collaboration', 'Time Management', 'Creative Thinking'],
            whatsapp: 'https://chat.whatsapp.com/JkEFOr3vr3vFiVeyWC7F3S?mode=ac_t',
            telegram: 'https://t.me/techverse_hackathons'
        },
        'dsa': {
            name: 'Data Structures & Algorithms',
            icon: Brain,
            color: 'from-blue-500 to-indigo-500',
            bgColor: 'bg-blue-50 dark:bg-blue-900/20',
            description: 'Master problem-solving through coding challenges and learning sessions.',
            longDescription: 'The DSA group is focused on building strong foundations in programming and algorithms. We solve problems together, explain concepts, and prepare for coding competitions.',
            stats: { members: '15+', events: '0', placements: 'N/A' },
            upcomingEvents: [
                { name: 'Intro to Problem Solving', date: '2025-08-20', location: 'Campus Lab', prize: 'Recognition' }
            ],
            pastAchievements: [],
            skills: ['Data Structures', 'Algorithms', 'Problem Analysis', 'Competitive Programming'],
            whatsapp: 'https://chat.whatsapp.com/ClNGieB8lnPIUSFQ7XJCfW?mode=ac_t',
            telegram: 'https://t.me/techverse_dsa'
        },

        'web-development': {
            name: 'Web Development',
            icon: Globe,
            color: 'from-green-500 to-emerald-500',
            bgColor: 'bg-green-50 dark:bg-green-900/20',
            description: 'Learn to build websites and applications from scratch.',
            longDescription: 'Our Web Dev group introduces HTML, CSS, JavaScript, and frameworks like React. We focus on hands-on mini projects to apply what we learn.',
            stats: { members: '10+', events: '0', projects: '0' },
            upcomingEvents: [
                { name: 'HTML & CSS Basics', date: '2025-08-25', location: 'Lab 2', prize: 'Certificate' }
            ],
            pastAchievements: [],
            skills: ['Frontend Development', 'Basic Backend', 'UI Design'],
            whatsapp: 'https://chat.whatsapp.com/FOuLizlDWeW8nWG3x1Ix4S?mode=ac_t',
            telegram: 'https://t.me/techverse_webdev'
        },

        'gd': {
            name: 'Group Discussion',
            icon: MessageCircle,
            color: 'from-purple-500 to-pink-500',
            bgColor: 'bg-purple-50 dark:bg-purple-900/20',
            description: 'Improve your speaking skills through structured discussions.',
            longDescription: 'The GD group will start on 13th August 2025 to help members practice public speaking, critical thinking, and expressing ideas clearly.',
            stats: { members: '5+', events: '0', improvement: 'N/A' },
            upcomingEvents: [
                { name: 'First GD Session', date: '2025-08-13', location: 'Meeting Room', prize: 'Feedback Report' }
            ],
            pastAchievements: [],
            skills: ['Public Speaking', 'Confidence Building', 'Critical Thinking'],
            whatsapp: 'https://chat.whatsapp.com/BTK2xbtdLBI1gBLODlfJvu?mode=ac_t',
            telegram: 'https://t.me/techverse_gd'
        },

        'resource-group': {
            name: 'Resource Group',
            icon: BookOpen,
            color: 'from-teal-500 to-cyan-500',
            bgColor: 'bg-teal-50 dark:bg-teal-900/20',
            description: 'Access curated learning materials and guides.',
            longDescription: 'The Resource Group collects and shares useful links, articles, and notes to help members in different tech domains.',
            stats: { members: '8+', events: '0', resources: '10+' },
            upcomingEvents: [
                { name: 'First Resource Share Session', date: '2025-08-18', location: 'Online', prize: 'Contributor Badge' }
            ],
            pastAchievements: [],
            skills: ['Research', 'Content Sharing', 'Collaboration'],
            whatsapp: 'https://chat.whatsapp.com/IY0WyDif2emEWQK1EiUKO5?mode=ac_t',
            telegram: 'https://t.me/techverse_resources'
        }

    };

    const group = groupData[groupName as keyof typeof groupData];

    if (!group) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Group Not Found</h1>
                    <p className="text-gray-600 dark:text-gray-400">The group you're looking for doesn't exist.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 pt-20">
            {/* Hero Section */}
            <section className={`${group.bgColor} py-20 transition-colors duration-300`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <motion.div
                            className={`w-24 h-24 bg-gradient-to-r ${group.color} rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl`}
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <group.icon className="h-12 w-12 text-white" />
                        </motion.div>

                        <motion.h1
                            className="text-5xl sm:text-6xl font-bold gradient-text mb-6"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            {group.name}
                        </motion.h1>

                        <motion.p
                            className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            {group.description}
                        </motion.p>

                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            <a
                                href={group.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary px-8 py-4 text-white rounded-xl font-semibold text-lg flex items-center space-x-2 shadow-xl"
                            >
                                <Users className="h-5 w-5" />
                                <span>Join WhatsApp Group</span>
                                <ExternalLink className="h-5 w-5" />
                            </a>

                            <a
                                href={group.telegram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary px-8 py-4 text-blue-500 rounded-xl font-semibold text-lg flex items-center space-x-2"
                            >
                                <Users className="h-5 w-5" />
                                <span>Join Telegram</span>
                                <ExternalLink className="h-5 w-5" />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Stats Section */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {Object.entries(group.stats).map(([key, value],) => (
                        <div key={key} className="glass rounded-xl p-6 text-center backdrop-blur-sm">
                            <div className="text-3xl font-bold gradient-text mb-2">{value}</div>
                            <div className="text-gray-600 dark:text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                        </div>
                    ))}
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* About Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">About This Group</h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            {group.longDescription}
                        </p>

                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Skills You'll Develop</h3>
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {group.skills.map((skill, index) => (
                                <div
                                    key={index}
                                    className={`${group.bgColor} px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center`}
                                >
                                    <Star className="h-4 w-4 mr-2 text-yellow-500" />
                                    <span className="text-gray-700 dark:text-gray-300">{skill}</span>
                                </div>
                            ))}
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Past Achievements</h3>
                        <ul className="space-y-3">
                            {group.pastAchievements.map((achievement, index) => (
                                <li key={index} className="flex items-start">
                                    <div className={`w-2 h-2 bg-gradient-to-r ${group.color} rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                                    <span className="text-gray-600 dark:text-gray-400">{achievement}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Events Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Upcoming Events</h2>
                        <div className="space-y-6">
                            {group.upcomingEvents.map((event, index) => (
                                <div
                                    key={index}
                                    className="card-hover bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <h4 className="text-xl font-semibold text-gray-900 dark:text-white">{event.name}</h4>
                                        <span className={`px-3 py-1 text-sm font-medium text-white bg-gradient-to-r ${group.color} rounded-full`}>
                                            {event.prize}
                                        </span>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                                            <Calendar className="h-4 w-4 mr-2" />
                                            <span>{new Date(event.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                                            <MapPin className="h-4 w-4 mr-2" />
                                            <span>{event.location}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 p-6 glass rounded-xl backdrop-blur-sm">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                Ready to Join?
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                Connect with fellow members and stay updated on all group activities.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <a
                                    href={group.whatsapp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary px-6 py-3 text-white rounded-lg font-medium flex items-center justify-center space-x-2"
                                >
                                    <Users className="h-4 w-4" />
                                    <span>WhatsApp</span>
                                </a>
                                <a
                                    href={group.telegram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary px-6 py-3 text-blue-500 rounded-lg font-medium flex items-center justify-center space-x-2"
                                >
                                    <Users className="h-4 w-4" />
                                    <span>Telegram</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default GroupPage;