
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { TreePine, Car, Smartphone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

export const LandingPage = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Overlay */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: 'url("https://images.unsplash.com/photo-1544634076-a90160bd7bc6?q=80&w=2070&auto=format&fit=crop")',
                    }}
                >
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <motion.h1
                        initial="hidden" animate="visible" variants={fadeIn} transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif mb-6 leading-tight"
                    >
                        Preserving the Nilgiris<br />
                        <span className="text-accent">For Future Generations</span>
                    </motion.h1>
                    <motion.p
                        initial="hidden" animate="visible" variants={fadeIn} transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto"
                    >
                        Experience the beauty of the Blue Mountains responsibly. Smart entry management for a sustainable tomorrow.
                    </motion.p>
                    <motion.div
                        initial="hidden" animate="visible" variants={fadeIn} transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link to="/booking">
                            <Button size="lg" className="min-w-[200px]" variant="secondary">
                                Get Entry Permit
                            </Button>
                        </Link>
                        <Button size="lg" variant="outline" className="min-w-[200px] border-white text-white hover:bg-white hover:text-primary-dark">
                            Explore Mission
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary-dark mb-4">Smart Tourism Management</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">We use advanced AI and real-time monitoring to ensure your visit is smooth and the environment stays protected.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: ShieldCheck, title: "Adaptive Limits", desc: "Scientific carrying capacity ensures no overcrowding." },
                            { icon: Car, title: "Smart Traffic", desc: "Real-time routing prevents congestion on narrow roads." },
                            { icon: Smartphone, title: "Digital Entry", desc: "Seamless QR-code based permits via mobile app." },
                            { icon: TreePine, title: "Eco Protection", desc: "Dynamic limits to protect wildlife and soil health." }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-6 rounded-2xl bg-secondary hover:shadow-xl transition-shadow border border-transparent hover:border-primary/10"
                            >
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                                    <feature.icon className="text-primary w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-600">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Ready for your journey?</h2>
                    <p className="text-primary-100 mb-8 max-w-2xl mx-auto">Book your slot in advance to guarantee entry and help us manage the crowd.</p>
                    <Link to="/booking">
                        <Button size="lg" variant="secondary">Check Availability</Button>
                    </Link>
                </div>
            </section>

        </div>
    );
};
