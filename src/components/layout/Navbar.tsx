import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Menu, X, Mountain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Mission', path: '/' },
        { name: 'Dashboard', path: '/dashboard' },
    ];

    // Logic: Transparent on Home at top, White otherwise
    const isHome = location.pathname === '/';
    const isTransparent = isHome && !isScrolled;

    const navbarBg = isTransparent
        ? 'bg-transparent'
        : 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100';

    const logoColor = isTransparent ? 'text-white' : 'text-primary';
    const linkColor = isTransparent ? 'text-white/90 hover:text-white' : 'text-gray-600 hover:text-primary';

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navbarBg}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className={`p-2 rounded-lg transition-colors ${isTransparent ? 'bg-white/20' : 'bg-primary/10'}`}>
                            <Mountain className={`h-6 w-6 ${isTransparent ? 'text-white' : 'text-primary'}`} />
                        </div>
                        <span className={`font-serif text-2xl font-bold tracking-tight ${logoColor}`}>
                            Nilgiris<span className={isTransparent ? 'text-accent' : 'text-primary-dark'}>Connect</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`font-medium transition-colors ${linkColor}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link to="/booking">
                            <Button variant={isTransparent ? 'secondary' : 'primary'} className="shadow-lg">
                                Get Permit
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`p-2 rounded-md ${isTransparent ? 'text-white' : 'text-gray-800'}`}
                        >
                            {isMobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white shadow-lg overflow-hidden border-t border-gray-100"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="block px-3 py-3 text-base font-medium text-gray-800 hover:text-primary hover:bg-gray-50 rounded-md"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4">
                                <Link to="/booking" onClick={() => setIsMobileMenuOpen(false)}>
                                    <Button className="w-full justify-center">Get Permit</Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
