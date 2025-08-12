
import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Code, Sun, Moon, Menu, X, Calendar, ImageIcon, Users, Home } from "lucide-react"

interface NavbarProps {
    currentPath?: string
    onNavigate?: (path: string) => void
    isDark?: boolean
    onThemeToggle?: () => void
}

const Navbar: React.FC<NavbarProps> = ({ currentPath = "/", onNavigate, isDark = false, onThemeToggle }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const handleNavigation = (path: string) => {
        if (onNavigate) {
            onNavigate(path)
        } else {
            window.location.href = path
        }
        setIsMobileMenuOpen(false)
    }

    const navItems = [
        { name: "Home", path: "/", icon: Home },
        { name: "Events", path: "/events", icon: Calendar },
        { name: "Gallery", path: "/gallery", icon: ImageIcon },
    ]

    const groupItems = ["Hackathons", "DSA", "Web Development", "GD", "Resource Group"]

    return (
        <>
            {/* Mobile backdrop */}
            <div
                className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Main navbar */}
            <motion.nav
                className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
                {/* Desktop navbar */}
                <div className="hidden lg:flex items-center bg-white/90 backdrop-blur-xl rounded-full px-6 py-3 shadow-2xl border border-white/10">
                    <button onClick={() => handleNavigation("/")} className="flex items-center space-x-2 mr-6 group">
                        <div className="relative">
                            <Code className="h-6 w-6 text-blue-800 group-hover:text-purple-800 transition-colors duration-300" />
                            <motion.div
                                className="absolute inset-0 bg-blue-400/20 rounded-full"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1.2, opacity: 0 }}
                                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                            />
                        </div>
                        <span className="text-sm font-bold text-black">Techverse</span>
                    </button>

                    <div className="flex items-center space-x-6">
                        {navItems.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => handleNavigation(item.path)}
                                className={`flex items-center space-x-1 text-sm font-medium transition-colors duration-200 ${currentPath === item.path ? "text-black" : "text-black/70 hover:text-black"
                                    }`}
                            >
                                {/* <item.icon className="h-4 w-4" /> */}
                                <span>{item.name}</span>
                            </button>
                        ))}

                        <div className="relative group">
                            <button className="flex items-center space-x-1 text-sm font-medium text-black/70 hover:text-black transition-colors duration-200">
                                <Users className="h-4 w-4" />
                                <span>Groups</span>
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-48 bg-white/90 backdrop-blur-xl rounded-xl shadow-2xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                {groupItems.map((group) => (
                                    <button
                                        key={group}
                                        onClick={() => handleNavigation(`/group/${group.toLowerCase().replace(/ /g, "-")}`)}
                                        className="block w-full text-left px-4 py-3 text-sm text-black/70 hover:text-black hover:bg-black/5 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl"
                                    >
                                        {group}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center space-x-3 ml-6">
                        {/* <button
                            onClick={() => window.open("https://forms.google.com/club-registration", "_blank")}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200"
                        >
                            Join Club
                        </button>
                        <button
                            onClick={() => window.open("https://forms.google.com/gd-registration", "_blank")}
                            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 border border-white/20"
                        >
                            GD Registration
                        </button> */}

                        {/* Theme toggle */}
                        {onThemeToggle && (
                            <button
                                onClick={onThemeToggle}
                                className="p-2 rounded-full bg-white/10 hover:bg-black/20 transition-colors duration-200"
                            >
                                {isDark ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-black" />}
                            </button>
                        )}
                    </div>
                </div>

                {/* Mobile navbar */}
                <div className="lg:hidden">
                    <div className="flex items-center bg-black/90 backdrop-blur-xl rounded-full px-4 py-3 shadow-2xl border border-black/10">
                        <button onClick={() => handleNavigation("/")} className="flex items-center space-x-2 mr-4 group">
                            <Code className="h-6 w-6 text-blue-400" />
                            <span className="text-sm font-bold text-black">Techverse</span>
                        </button>

                        <div className="flex items-center space-x-2 ml-auto">
                            {/* Theme toggle for mobile */}
                            {onThemeToggle && (
                                <button
                                    onClick={onThemeToggle}
                                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
                                >
                                    {isDark ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-white" />}
                                </button>
                            )}

                            {/* Mobile menu button */}
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
                                <AnimatePresence mode="wait">
                                    {isMobileMenuOpen ? (
                                        <motion.div
                                            key="close"
                                            initial={{ rotate: -90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: 90, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <X className="h-5 w-5" />
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="menu"
                                            initial={{ rotate: 90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: -90, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <Menu className="h-5 w-5" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <motion.div
                                className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
                                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="p-4 space-y-2">
                                    {/* Main navigation */}
                                    {navItems.map((item, index) => (
                                        <motion.button
                                            key={item.name}
                                            onClick={() => handleNavigation(item.path)}
                                            className={`flex items-center space-x-3 w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 ${currentPath === item.path
                                                    ? "text-white bg-white/10"
                                                    : "text-white/70 hover:text-white hover:bg-white/5"
                                                }`}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            <item.icon className="h-5 w-5" />
                                            <span>{item.name}</span>
                                        </motion.button>
                                    ))}

                                    {/* Groups section */}
                                    <div className="border-t border-white/10 pt-4 mt-4">
                                        <p className="text-sm font-medium text-white/50 mb-3 px-4">Groups</p>
                                        {groupItems.map((group, index) => (
                                            <motion.button
                                                key={group}
                                                onClick={() => handleNavigation(`/group/${group.toLowerCase().replace(/ /g, "-")}`)}
                                                className="block w-full text-left px-4 py-3 rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors duration-200"
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: (navItems.length + index) * 0.05 }}
                                            >
                                                {group}
                                            </motion.button>
                                        ))}
                                    </div>

                                    {/* CTA buttons */}
                                    <div className="border-t border-white/10 pt-4 mt-4 space-y-3">
                                        <motion.button
                                            onClick={() => {
                                                window.open("https://forms.google.com/club-registration", "_blank")
                                                setIsMobileMenuOpen(false)
                                            }}
                                            className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: (navItems.length + groupItems.length) * 0.05 }}
                                        >
                                            Join Club
                                        </motion.button>
                                        <motion.button
                                            onClick={() => {
                                                window.open("https://forms.google.com/gd-registration", "_blank")
                                                setIsMobileMenuOpen(false)
                                            }}
                                            className="w-full bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 border border-white/20"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: (navItems.length + groupItems.length + 1) * 0.05 }}
                                        >
                                            GD Registration
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.nav>
        </>
    )
}

export default Navbar
