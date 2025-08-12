import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Users, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

const Events: React.FC = () => {
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const events = [
        // {
        //     id: 1,
        //     name: 'TechCrunch Disrupt Hackathon',
        //     group: 'Hackathons',
        //     date: '2025-02-15',
        //     time: '09:00 AM',
        //     location: 'Online',
        //     attendees: 120,
        //     color: 'from-orange-500 to-red-500',
        //     bgColor: 'bg-orange-50 dark:bg-orange-900/20'
        // },
        // {
        //     id: 2,
        //     name: 'Weekly Contest #45',
        //     group: 'DSA',
        //     date: '2025-02-12',
        //     time: '02:00 PM',
        //     location: 'Online Platform',
        //     attendees: 85,
        //     color: 'from-blue-500 to-indigo-500',
        //     bgColor: 'bg-blue-50 dark:bg-blue-900/20'
        // },
        // {
        //     id: 3,
        //     name: 'React Workshop Series',
        //     group: 'Web Development',
        //     date: '2025-02-18',
        //     time: '10:00 AM',
        //     location: 'Lab 3',
        //     attendees: 60,
        //     color: 'from-green-500 to-emerald-500',
        //     bgColor: 'bg-green-50 dark:bg-green-900/20'
        // },
        // {
        //     id: 4,
        //     name: 'Weekly Discussion Round',
        //     group: 'GD',
        //     date: '2025-02-14',
        //     time: '04:00 PM',
        //     location: 'Conference Room',
        //     attendees: 45,
        //     color: 'from-purple-500 to-pink-500',
        //     bgColor: 'bg-purple-50 dark:bg-purple-900/20'
        // },
        // {
        //     id: 5,
        //     name: 'Resource Curation Workshop',
        //     group: 'Resource Group',
        //     date: '2025-02-16',
        //     time: '11:00 AM',
        //     location: 'Library',
        //     attendees: 30,
        //     color: 'from-teal-500 to-cyan-500',
        //     bgColor: 'bg-teal-50 dark:bg-teal-900/20'
        // },
        // {
        //     id: 6,
        //     name: 'Internal Winter Hack',
        //     group: 'Hackathons',
        //     date: '2025-02-28',
        //     time: '09:00 AM',
        //     location: 'Campus Lab',
        //     attendees: 150,
        //     color: 'from-orange-500 to-red-500',
        //     bgColor: 'bg-orange-50 dark:bg-orange-900/20'
        // }
    ];

    const filters = [
        { key: 'all', label: 'All Events', count: events.length },
        { key: 'Hackathons', label: 'Hackathons', count: events.filter(e => e.group === 'Hackathons').length },
        { key: 'DSA', label: 'DSA', count: events.filter(e => e.group === 'DSA').length },
        { key: 'Web Development', label: 'Web Dev', count: events.filter(e => e.group === 'Web Development').length },
        { key: 'GD', label: 'GD', count: events.filter(e => e.group === 'GD').length },
        { key: 'Resource Group', label: 'Resources', count: events.filter(e => e.group === 'Resource Group').length }
    ];

    const filteredEvents = selectedFilter === 'all'
        ? events
        : events.filter(event => event.group === selectedFilter);

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDay = new Date(year, month, 1).getDay();

        const days = [];

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDay; i++) {
            days.push(null);
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(day);
        }

        return days;
    };

    const getEventsForDate = (day: number) => {
        if (!day) return [];
        const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return events.filter(event => event.date === dateStr);
    };

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const navigateMonth = (direction: 'prev' | 'next') => {
        setCurrentMonth(prev => {
            const newDate = new Date(prev);
            if (direction === 'prev') {
                newDate.setMonth(prev.getMonth() - 1);
            } else {
                newDate.setMonth(prev.getMonth() + 1);
            }
            return newDate;
        });
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 pt-20">
            {/* Hero Section */}
            <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        className="text-5xl sm:text-6xl font-bold gradient-text mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Events Calendar
                    </motion.h1>
                    <motion.p
                        className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Stay updated with all the exciting events happening across our groups
                    </motion.p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Filters */}
                <motion.div
                    className="flex flex-wrap gap-3 mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="flex items-center mr-4">
                        <Filter className="h-5 w-5 text-gray-500 mr-2" />
                        <span className="text-gray-700 dark:text-gray-300 font-medium">Filter:</span>
                    </div>
                    {filters.map((filter) => (
                        <button
                            key={filter.key}
                            onClick={() => setSelectedFilter(filter.key)}
                            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${selectedFilter === filter.key
                                    ? 'bg-blue-500 text-white shadow-lg'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                }`}
                        >
                            {filter.label} ({filter.count})
                        </button>
                    ))}
                </motion.div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/* Events List */}
                    <motion.div
                        className="xl:col-span-2"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                            {selectedFilter === 'all' ? 'All Events' : `${selectedFilter} Events`}
                        </h2>

                        <div className="space-y-6">
                            {filteredEvents.map((event, index) => (
                                <motion.div
                                    key={event.id}
                                    className={`${event.bgColor} rounded-xl p-6 border border-gray-200 dark:border-gray-700 card-hover`}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                                {event.name}
                                            </h3>
                                            <span className={`px-3 py-1 text-sm font-medium text-white bg-gradient-to-r ${event.color} rounded-full`}>
                                                {event.group}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-600 dark:text-gray-400">
                                        <div className="flex items-center">
                                            <Calendar className="h-4 w-4 mr-2" />
                                            <span>{new Date(event.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <Clock className="h-4 w-4 mr-2" />
                                            <span>{event.time}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <MapPin className="h-4 w-4 mr-2" />
                                            <span>{event.location}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mt-4">
                                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                                            <Users className="h-4 w-4 mr-2" />
                                            <span>{event.attendees} attendees</span>
                                        </div>
                                        <button className="btn-primary px-4 py-2 text-white rounded-lg font-medium text-sm">
                                            Register
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {filteredEvents.length === 0 && (
                            <div className="text-center py-12">
                                <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    No Events Found
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    No events scheduled for the selected filter.
                                </p>
                            </div>
                        )}
                    </motion.div>

                    {/* Calendar */}
                    <motion.div
                        className="xl:col-span-1"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <div className="glass rounded-xl p-6 backdrop-blur-sm sticky top-24">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                                </h3>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => navigateMonth('prev')}
                                        className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => navigateMonth('next')}
                                        className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-7 gap-1 mb-2">
                                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                                    <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                                        {day}
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-7 gap-1">
                                {getDaysInMonth(currentMonth).map((day, index) => {
                                    const dayEvents = getEventsForDate(day || 0);
                                    const isToday = day === new Date().getDate() &&
                                        currentMonth.getMonth() === new Date().getMonth() &&
                                        currentMonth.getFullYear() === new Date().getFullYear();

                                    return (
                                        <div
                                            key={index}
                                            className={`relative h-10 flex items-center justify-center text-sm rounded-lg transition-colors duration-200 ${day
                                                    ? isToday
                                                        ? 'bg-blue-500 text-white font-bold'
                                                        : dayEvents.length > 0
                                                            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50 cursor-pointer'
                                                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer'
                                                    : ''
                                                }`}
                                        >
                                            {day}
                                            {dayEvents.length > 0 && (
                                                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-500 rounded-full"></div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-6 space-y-2">
                                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Legend:</h4>
                                <div className="flex items-center space-x-2 text-xs">
                                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                    <span className="text-gray-600 dark:text-gray-400">Today</span>
                                </div>
                                <div className="flex items-center space-x-2 text-xs">
                                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span className="text-gray-600 dark:text-gray-400">Events</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Events;