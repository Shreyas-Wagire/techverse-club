import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import GroupsSection from '../components/GroupsSection';
import AchievementsSection from '../components/AchievementsSection';

const Home: React.FC = () => {
    return (
        <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
            <Hero />
            <AboutSection />
            <GroupsSection />
            <AchievementsSection />
        </div>
    );
};

export default Home;