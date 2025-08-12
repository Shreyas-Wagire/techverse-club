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
    MapPin,
    ArrowRight,
    TrendingUp,
    Target,
    Lightbulb,
    Zap,
    Award,
    Clock,
    Bookmark,
    Share2,
    Heart,
    Code2,
    Users2,
    MessageSquare,
    FileText,
    Rocket
} from 'lucide-react';

const GroupPage: React.FC = () => {
    const { groupName } = useParams<{ groupName: string }>();

    const groupData = {
        'hackathons': {
            name: 'Hackathons',
            icon: Trophy,
            color: 'from-amber-500 to-orange-600',
            bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
            accent: 'bg-amber-500',
            description: 'Participate in collaborative coding events to learn, innovate, and have fun.',
            longDescription: 'Our hackathon group is focused on preparing members for upcoming competitions while building teamwork and problem-solving skills. We share challenges, brainstorm solutions, and guide beginners through their first hackathon experience.',
            stats: { 
                members: '50+', 
                events: '0', 
                winRate: 'N/A',
                projects: '0',
                mentors: '5+',
                experience: 'Beginner Friendly'
            },
            upcomingEvents: [
                { 
                    name: 'Internal Techverse Hackathon', 
                    date: '2025-09-15', 
                    location: 'Campus Lab', 
                    prize: 'Certificates & Recognition',
                    duration: '24 Hours',
                    participants: '30-50',
                    difficulty: 'Beginner to Advanced'
                }
            ],
            pastAchievements: [],
            skills: ['Problem Solving', 'Team Collaboration', 'Time Management', 'Creative Thinking', 'Technical Skills', 'Presentation'],
            whatsapp: 'https://chat.whatsapp.com/JkEFOr3vr3vFiVeyWC7F3S?mode=ac_t',
            telegram: 'https://t.me/techverse_hackathons',
            features: ['24hr Challenges', 'Team Building', 'Mentorship', 'Real Projects', 'Industry Connect', 'Prize Pool']
        },
        'dsa': {
            name: 'Data Structures & Algorithms',
            icon: Brain,
            color: 'from-blue-500 to-indigo-600',
            bgColor: 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20',
            accent: 'bg-blue-500',
            description: 'Master problem-solving through coding challenges and learning sessions.',
            longDescription: 'The DSA group is focused on building strong foundations in programming and algorithms. We solve problems together, explain concepts, and prepare for coding competitions.',
            stats: { 
                members: '15+', 
                events: '0', 
                placements: 'N/A',
                problems: '100+',
                mentors: '3+',
                experience: 'All Levels'
            },
            upcomingEvents: [
                { 
                    name: 'Intro to Problem Solving', 
                    date: '2025-08-20', 
                    location: 'Campus Lab', 
                    prize: 'Recognition',
                    duration: '2 Hours',
                    participants: '15-25',
                    difficulty: 'Beginner'
                }
            ],
            pastAchievements: [],
            skills: ['Data Structures', 'Algorithms', 'Problem Analysis', 'Competitive Programming', 'Time Complexity', 'Space Optimization'],
            whatsapp: 'https://chat.whatsapp.com/ClNGieB8lnPIUSFQ7XJCfW?mode=ac_t',
            telegram: 'https://t.me/techverse_dsa',
            features: ['Daily Problems', 'Doubt Support', 'Peer Sessions', 'Code Reviews', 'Mock Tests', 'Interview Prep']
        },

        'web-development': {
            name: 'Web Development',
            icon: Globe,
            color: 'from-emerald-500 to-teal-600',
            bgColor: 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20',
            accent: 'bg-emerald-500',
            description: 'Learn to build websites and applications from scratch.',
            longDescription: 'Our Web Dev group introduces HTML, CSS, JavaScript, and frameworks like React. We focus on hands-on mini projects to apply what we learn.',
            stats: { 
                members: '10+', 
                events: '0', 
                projects: '0',
                frameworks: '3+',
                mentors: '2+',
                experience: 'Project Based'
            },
            upcomingEvents: [
                { 
                    name: 'HTML & CSS Basics', 
                    date: '2025-08-25', 
                    location: 'Lab 2', 
                    prize: 'Certificate',
                    duration: '3 Hours',
                    participants: '10-15',
                    difficulty: 'Beginner'
                }
            ],
            pastAchievements: [],
            skills: ['Frontend Development', 'Basic Backend', 'UI Design', 'Responsive Design', 'JavaScript', 'React Basics'],
            whatsapp: 'https://chat.whatsapp.com/FOuLizlDWeW8nWG3x1Ix4S?mode=ac_t',
            telegram: 'https://t.me/techverse_webdev',
            features: ['Full-Stack', 'Live Projects', 'Deployment', 'Code Reviews', 'Best Practices', 'Portfolio Building']
        },

        'gd': {
            name: 'Group Discussion',
            icon: MessageCircle,
            color: 'from-purple-500 to-pink-600',
            bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20',
            accent: 'bg-purple-500',
            description: 'Improve your speaking skills through structured discussions.',
            longDescription: 'The GD group will start on 13th August 2025 to help members practice public speaking, critical thinking, and expressing ideas clearly.',
            stats: { 
                members: '5+', 
                events: '0', 
                improvement: 'N/A',
                sessions: '3/week',
                mentors: '2+',
                experience: 'Confidence Building'
            },
            upcomingEvents: [
                { 
                    name: 'First GD Session', 
                    date: '2025-08-13', 
                    location: 'Meeting Room', 
                    prize: 'Feedback Report',
                    duration: '1 Hour',
                    participants: '8-12',
                    difficulty: 'All Levels'
                }
            ],
            pastAchievements: [],
            skills: ['Public Speaking', 'Confidence Building', 'Critical Thinking', 'Active Listening', 'Body Language', 'Argumentation'],
            whatsapp: 'https://chat.whatsapp.com/BTK2xbtdLBI1gBLODlfJvu?mode=ac_t',
            telegram: 'https://t.me/techverse_gd',
            features: ['Weekly Debates', 'Confidence Building', 'Topic Focus', 'Peer Feedback', 'Video Analysis', 'Mock Interviews']
        },

        'resource-group': {
            name: 'Resource Group',
            icon: BookOpen,
            color: 'from-teal-500 to-cyan-600',
            bgColor: 'bg-gradient-to-br from-teal-50 to-teal-50 dark:from-teal-900/20 dark:to-teal-900/20',
            accent: 'bg-teal-500',
            description: 'Access curated learning materials and guides.',
            longDescription: 'The Resource Group collects and shares useful links, articles, and notes to help members in different tech domains.',
            stats: { 
                members: '8+', 
                events: '0', 
                resources: '10+',
                categories: '5+',
                contributors: '3+',
                experience: 'Knowledge Sharing'
            },
            upcomingEvents: [
                { 
                    name: 'First Resource Share Session', 
                    date: '2025-08-18', 
                    location: 'Online', 
                    prize: 'Contributor Badge',
                    duration: '1 Hour',
                    participants: '5-10',
                    difficulty: 'All Levels'
                }
            ],
            pastAchievements: [],
            skills: ['Research', 'Content Sharing', 'Collaboration', 'Organization', 'Quality Control', 'Knowledge Management'],
            whatsapp: 'https://chat.whatsapp.com/IY0WyDif2emEWQK1EiUKO5?mode=ac_t',
            telegram: 'https://t.me/techverse_resources',
            features: ['Daily Content', 'Best Resources', 'Learning Paths', 'Curated Lists', 'Community Input', 'Regular Updates']
        }
    };

    const group = groupData[groupName as keyof typeof groupData];

    if (!group) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20">
                <motion.div 
                    className="text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="w-32 h-32 bg-gradient-to-r from-red-100 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
                        <Users className="w-16 h-16 text-red-600 dark:text-red-400" />
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Group Not Found</h1>
                    <p className="text-gray-600 dark:text-gray-400 text-lg">The group you're looking for doesn't exist.</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20 pt-20">
            {/* Enhanced Hero Section */}
            <section className={`${group.bgColor} py-20 relative overflow-hidden transition-colors duration-300`}>
                {/* Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-gray-300/20 to-gray-400/20 dark:from-gray-600/10 dark:to-gray-700/10 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-gray-300/20 to-gray-400/20 dark:from-gray-600/10 dark:to-gray-700/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                </div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        {/* Enhanced Icon */}
                        <motion.div
                            className={`w-28 h-28 bg-gradient-to-r ${group.color} rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl`}
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                            <group.icon className="h-14 w-14 text-white" />
                        </motion.div>

                        {/* Badge */}
                        <motion.div
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-gray-700 dark:text-white rounded-full text-sm font-medium mb-6 border border-white/30"
                            initial={{ opacity: 0, y: 20, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <Users className="w-4 h-4" />
                            Join Our Community
                        </motion.div>

                        <motion.h1
                            className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            {group.name}
                        </motion.h1>

                        <motion.p
                            className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-4xl mx-auto leading-relaxed"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            {group.description}
                        </motion.p>

                        {/* Enhanced CTA Buttons */}
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            <motion.a
                                href={group.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl font-semibold text-lg flex items-center gap-3 shadow-xl hover:shadow-2xl transition-all duration-300"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Users className="h-5 w-5" />
                                <span>Join WhatsApp Group</span>
                                <ExternalLink className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                            </motion.a>

                            <motion.a
                                href={group.telegram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl font-semibold text-lg flex items-center gap-3 shadow-xl hover:shadow-2xl transition-all duration-300"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Users className="h-5 w-5" />
                                <span>Join Telegram</span>
                                <ExternalLink className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                            </motion.a>
                        </motion.div>

                        {/* Quick Stats */}
                        <motion.div
                            className="flex flex-wrap gap-4 justify-center"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                        >
                            {Object.entries(group.stats).slice(0, 3).map(([key, value], index) => (
                                <div key={key} className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                                    <span className="text-gray-700 dark:text-white font-medium text-sm">
                                        {key.replace(/([A-Z])/g, ' $1')}: {value}
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Enhanced Stats Section */}
                <motion.div
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {Object.entries(group.stats).map(([key, value], index) => (
                        <motion.div 
                            key={key} 
                            className="group relative"
                            whileHover={{ y: -4, scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <div className="glass rounded-2xl p-6 text-center backdrop-blur-sm bg-white/80 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300">
                                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                                    {key === 'members' && <Users className="h-6 w-6 text-white" />}
                                    {key === 'events' && <Calendar className="h-6 w-6 text-white" />}
                                    {key === 'winRate' && <Trophy className="h-6 w-6 text-white" />}
                                    {key === 'placements' && <Target className="h-6 w-6 text-white" />}
                                    {key === 'projects' && <Code2 className="h-6 w-6 text-white" />}
                                    {key === 'mentors' && <Users2 className="h-6 w-6 text-white" />}
                                    {key === 'experience' && <Lightbulb className="h-6 w-6 text-white" />}
                                    {key === 'problems' && <Brain className="h-6 w-6 text-white" />}
                                    {key === 'frameworks' && <Globe className="h-6 w-6 text-white" />}
                                    {key === 'sessions' && <MessageSquare className="h-6 w-6 text-white" />}
                                    {key === 'resources' && <BookOpen className="h-6 w-6 text-white" />}
                                    {key === 'categories' && <Bookmark className="h-6 w-6 text-white" />}
                                    {key === 'contributors' && <Share2 className="h-6 w-6 text-white" />}
                                    {key === 'improvement' && <TrendingUp className="h-6 w-6 text-white" />}
                                    {key === 'duration' && <Clock className="h-6 w-6 text-white" />}
                                    {key === 'participants' && <Users className="h-6 w-6 text-white" />}
                                    {key === 'difficulty' && <Zap className="h-6 w-6 text-white" />}
                                </div>
                                <div className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-2">{value}</div>
                                <div className="text-gray-600 dark:text-gray-400 text-sm capitalize font-medium">{key.replace(/([A-Z])/g, ' $1')}</div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Features Section */}
                <motion.div
                    className="mb-20"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            What You'll Get
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Discover the unique features and benefits of joining this group
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {group.features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="group relative"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                                whileHover={{ y: -4, scale: 1.02 }}
                            >
                                <div className="glass rounded-2xl p-6 backdrop-blur-sm bg-white/80 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                                    {/* Background Accent */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                                    
                                    <div className={`w-12 h-12 bg-gradient-to-r ${group.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg relative z-10`}>
                                        <Rocket className="h-6 w-6 text-white" />
                                    </div>
                                    
                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 text-center relative z-10">
                                        {feature}
                                    </h4>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Enhanced About Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                            About This Group
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            {group.longDescription}
                        </p>

                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Skills You'll Develop</h3>
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {group.skills.map((skill, index) => (
                                <motion.div
                                    key={index}
                                    className={`${group.bgColor} px-4 py-3 rounded-xl border border-gray-200/50 dark:border-gray-700/50 flex items-center group hover:shadow-lg transition-all duration-300`}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                >
                                    <Star className="h-4 w-4 mr-3 text-yellow-500 group-hover:scale-110 transition-transform duration-300" />
                                    <span className="text-gray-700 dark:text-gray-300 font-medium">{skill}</span>
                                </motion.div>
                            ))}
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Past Achievements</h3>
                        {group.pastAchievements.length > 0 ? (
                            <ul className="space-y-3">
                                {group.pastAchievements.map((achievement, index) => (
                                    <li key={index} className="flex items-start">
                                        <div className={`w-2 h-2 bg-gradient-to-r ${group.color} rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                                        <span className="text-gray-600 dark:text-gray-400">{achievement}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                                <Award className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                                <p className="text-gray-500 dark:text-gray-400">No achievements yet. Be the first to make history!</p>
                            </div>
                        )}
                    </motion.div>

                    {/* Enhanced Events Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Upcoming Events</h2>
                        <div className="space-y-6">
                            {group.upcomingEvents.map((event, index) => (
                                <motion.div
                                    key={index}
                                    className="group relative"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                                    whileHover={{ y: -4, scale: 1.02 }}
                                >
                                    <div className="glass rounded-2xl p-6 backdrop-blur-sm bg-white/80 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                                        {/* Background Accent */}
                                        <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                                        
                                        <div className="flex items-start justify-between mb-4 relative z-10">
                                            <h4 className="text-xl font-semibold text-gray-900 dark:text-white">{event.name}</h4>
                                            <span className={`px-3 py-1 text-sm font-medium text-white bg-gradient-to-r ${group.color} rounded-full`}>
                                                {event.prize}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 mb-4 relative z-10">
                                            <div className="flex items-center text-gray-600 dark:text-gray-400">
                                                <Calendar className="h-4 w-4 mr-2" />
                                                <span className="text-sm">{new Date(event.date).toLocaleDateString()}</span>
                                            </div>
                                            <div className="flex items-center text-gray-600 dark:text-gray-400">
                                                <MapPin className="h-4 w-4 mr-2" />
                                                <span className="text-sm">{event.location}</span>
                                            </div>
                                            <div className="flex items-center text-gray-600 dark:text-gray-400">
                                                <Clock className="h-4 w-4 mr-2" />
                                                <span className="text-sm">{event.duration}</span>
                                            </div>
                                            <div className="flex items-center text-gray-600 dark:text-gray-400">
                                                <Users className="h-4 w-4 mr-2" />
                                                <span className="text-sm">{event.participants}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between relative z-10">
                                            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full">
                                                {event.difficulty}
                                            </span>
                                            <motion.button
                                                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium flex items-center gap-2 hover:shadow-lg transition-all duration-300"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <span>Register</span>
                                                <ArrowRight className="h-4 w-4" />
                                            </motion.button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Enhanced CTA Section */}
                        <motion.div 
                            className="mt-8 p-8 glass rounded-2xl backdrop-blur-sm bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-900/20 dark:to-purple-900/20 border border-white/20 shadow-xl"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.2 }}
                        >
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                                Ready to Join?
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">
                                Connect with fellow members and stay updated on all group activities.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <motion.a
                                    href={group.whatsapp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Users className="h-4 w-4" />
                                    <span>WhatsApp</span>
                                </motion.a>
                                <motion.a
                                    href={group.telegram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Users className="h-4 w-4" />
                                    <span>Telegram</span>
                                </motion.a>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default GroupPage;