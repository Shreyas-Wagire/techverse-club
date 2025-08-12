import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Play, Camera, Users, Calendar, MapPin, Heart, Share2, Download, Filter, Grid, List, Code2, BookOpen } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('masonry');
  const [sortBy, setSortBy] = useState<'date' | 'category' | 'popularity'>('date');

  const galleryItems = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/3183156/pexels-photo-3183156.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Hackathon Winner Announcement',
      category: 'hackathon',
      type: 'image',
      date: '2025-01-15',
      likes: 156,
      location: 'Main Campus',
      participants: 45,
      aspectRatio: 'square'
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'DSA Problem Solving Session',
      category: 'dsa',
      type: 'image',
      date: '2025-01-14',
      likes: 89,
      location: 'Computer Lab',
      participants: 32,
      aspectRatio: 'portrait'
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/3183132/pexels-photo-3183132.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Web Development Workshop',
      category: 'webdev',
      type: 'image',
      date: '2025-01-13',
      likes: 234,
      location: 'Innovation Hub',
      participants: 28,
      aspectRatio: 'landscape'
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Group Discussion Session',
      category: 'gd',
      type: 'image',
      date: '2025-01-12',
      likes: 67,
      location: 'Conference Room',
      participants: 18,
      aspectRatio: 'square'
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/3182781/pexels-photo-3182781.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Resource Sharing Workshop',
      category: 'resources',
      type: 'image',
      date: '2025-01-11',
      likes: 123,
      location: 'Library',
      participants: 22,
      aspectRatio: 'portrait'
    },
    {
      id: 6,
      src: 'https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: '24-Hour Coding Marathon',
      category: 'hackathon',
      type: 'image',
      date: '2025-01-10',
      likes: 445,
      location: 'Innovation Center',
      participants: 67,
      aspectRatio: 'landscape'
    },
    {
      id: 7,
      src: 'https://images.pexels.com/photos/3183165/pexels-photo-3183165.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Algorithm Visualization Demo',
      category: 'dsa',
      type: 'image',
      date: '2025-01-09',
      likes: 178,
      location: 'Smart Classroom',
      participants: 25,
      aspectRatio: 'square'
    },
    {
      id: 8,
      src: 'https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'React Component Building',
      category: 'webdev',
      type: 'image',
      date: '2025-01-08',
      likes: 267,
      location: 'Development Lab',
      participants: 31,
      aspectRatio: 'portrait'
    },
    {
      id: 9,
      src: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Public Speaking Workshop',
      category: 'gd',
      type: 'image',
      date: '2025-01-07',
      likes: 134,
      location: 'Auditorium',
      participants: 42,
      aspectRatio: 'landscape'
    },
    {
      id: 10,
      src: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Tech Talk Session',
      category: 'resources',
      type: 'image',
      date: '2025-01-06',
      likes: 89,
      location: 'Tech Hub',
      participants: 35,
      aspectRatio: 'square'
    },
    {
      id: 11,
      src: 'https://images.pexels.com/photos/3182750/pexels-photo-3182750.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Team Collaboration',
      category: 'hackathon',
      type: 'image',
      date: '2025-01-05',
      likes: 312,
      location: 'Collaboration Space',
      participants: 54,
      aspectRatio: 'portrait'
    },
    {
      id: 12,
      src: 'https://images.pexels.com/photos/3183198/pexels-photo-3183198.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Code Review Session',
      category: 'webdev',
      type: 'image',
      date: '2025-01-04',
      likes: 156,
      location: 'Code Lab',
      participants: 19,
      aspectRatio: 'landscape'
    }
  ];

  const categories = [
    { key: 'all', label: 'All Photos', count: galleryItems.length, icon: Grid },
    { key: 'hackathon', label: 'Hackathons', count: galleryItems.filter(item => item.category === 'hackathon').length, icon: Users },
    { key: 'dsa', label: 'DSA Sessions', count: galleryItems.filter(item => item.category === 'dsa').length, icon: Calendar },
    { key: 'webdev', label: 'Web Development', count: galleryItems.filter(item => item.category === 'webdev').length, icon: Code2 },
    { key: 'gd', label: 'Group Discussions', count: galleryItems.filter(item => item.category === 'gd').length, icon: Users },
    { key: 'resources', label: 'Workshops', count: galleryItems.filter(item => item.category === 'resources').length, icon: BookOpen }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = filteredItems.findIndex(item => item.id === (selectedImage + 1));
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
    } else {
      newIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(filteredItems[newIndex].id - 1);
  };

  const getAspectRatioClass = (aspectRatio: string) => {
    switch (aspectRatio) {
      case 'portrait': return 'row-span-2';
      case 'landscape': return 'col-span-2';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900/20 pt-20">
      {/* Enhanced Hero Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Camera className="w-4 h-4" />
            Visual Stories
          </motion.div>
          
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Gallery
          </motion.h1>
          
          <motion.p
            className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Capturing moments of <span className="font-semibold text-blue-600 dark:text-blue-400">innovation</span>, 
            <span className="font-semibold text-purple-600 dark:text-purple-400"> learning</span>, and 
            <span className="font-semibold text-emerald-600 dark:text-emerald-400"> collaboration</span>
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Enhanced Controls */}
        <motion.div
          className="flex flex-col lg:flex-row gap-6 justify-between items-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            {categories.map((category) => (
              <motion.button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                  selectedCategory === category.key
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg transform scale-105'
                    : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 hover:scale-105 border border-gray-200/50 dark:border-gray-700/50'
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <category.icon className="w-4 h-4" />
                {category.label} ({category.count})
              </motion.button>
            ))}
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-3">
            <div className="flex bg-white/80 dark:bg-gray-800/80 rounded-xl p-1 border border-gray-200/50 dark:border-gray-700/50">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === 'grid' 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('masonry')}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === 'masonry' 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Gallery Grid */}
        <motion.div
          className={viewMode === 'masonry' 
            ? 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6'
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => (
              <motion.div
                key={`${selectedCategory}-${item.id}`}
                className={`group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer break-inside-avoid ${
                  viewMode === 'grid' ? getAspectRatioClass(item.aspectRatio) : ''
                }`}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -50 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => openLightbox(item.id - 1)}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Image Container */}
                <div className={`overflow-hidden ${
                  viewMode === 'grid' && item.aspectRatio === 'portrait' ? 'aspect-[3/4]' :
                  viewMode === 'grid' && item.aspectRatio === 'landscape' ? 'aspect-[4/3]' :
                  'aspect-square'
                }`}>
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                
                {/* Enhanced Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  {/* Top Info */}
                  <div className="absolute top-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full">
                        <Calendar className="w-3 h-3 text-white" />
                        <span className="text-white text-xs font-medium">
                          {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full">
                        <MapPin className="w-3 h-3 text-white" />
                        <span className="text-white text-xs font-medium">{item.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Center Play Button for Videos */}
                  {item.type === 'video' && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <motion.div 
                        className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Play className="h-10 w-10 text-white ml-1" />
                      </motion.div>
                    </div>
                  )}

                  {/* Bottom Info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg mb-2 leading-tight">
                      {item.title}
                    </h3>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full">
                        <Users className="w-3 h-3 text-white" />
                        <span className="text-white text-xs font-medium">{item.participants} participants</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full">
                        <Heart className="w-3 h-3 text-white" />
                        <span className="text-white text-xs font-medium">{item.likes}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-medium rounded-full capitalize">
                        {item.category.replace(/([A-Z])/g, ' $1')}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Quick Actions */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col gap-2">
                  <motion.button
                    className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart className="w-4 h-4 text-white" />
                  </motion.button>
                  <motion.button
                    className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Share2 className="w-4 h-4 text-white" />
                  </motion.button>
                  <motion.button
                    className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Download className="w-4 h-4 text-white" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <motion.div 
            className="text-center py-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-32 h-32 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
              <Camera className="w-16 h-16 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              No Photos Found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto text-lg">
              No photos available for the selected category. Check back later for updates!
            </p>
          </motion.div>
        )}
      </div>

      {/* Enhanced Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-7xl max-h-full"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Enhanced Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-16 right-0 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-200 z-10 border border-white/20"
              >
                <X className="h-6 w-6 text-white" />
              </button>

              {/* Enhanced Navigation Buttons */}
              <button
                onClick={() => navigateLightbox('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-200 z-10 border border-white/20"
              >
                <ChevronLeft className="h-8 w-8 text-white" />
              </button>

              <button
                onClick={() => navigateLightbox('next')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-200 z-10 border border-white/20"
              >
                <ChevronRight className="h-8 w-8 text-white" />
              </button>

              {/* Enhanced Image */}
              <img
                src={filteredItems.find(item => item.id === selectedImage + 1)?.src}
                alt={filteredItems.find(item => item.id === selectedImage + 1)?.title}
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
              />

              {/* Enhanced Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8 rounded-b-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-white text-2xl font-bold mb-2">
                      {filteredItems.find(item => item.id === selectedImage + 1)?.title}
                    </h3>
                    <div className="flex items-center gap-4 text-gray-300">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {filteredItems.find(item => item.id === selectedImage + 1)?.date}
                      </span>
                      <span className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {filteredItems.find(item => item.id === selectedImage + 1)?.location}
                      </span>
                      <span className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        {filteredItems.find(item => item.id === selectedImage + 1)?.participants} participants
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors duration-200 border border-white/20">
                      <Heart className="w-5 h-5 text-white" />
                    </button>
                    <button className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors duration-200 border border-white/20">
                      <Share2 className="w-5 h-5 text-white" />
                    </button>
                    <button className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors duration-200 border border-white/20">
                      <Download className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium rounded-full capitalize">
                    {filteredItems.find(item => item.id === selectedImage + 1)?.category.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white text-sm font-medium rounded-full border border-white/20">
                    {filteredItems.find(item => item.id === selectedImage + 1)?.likes} likes
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;