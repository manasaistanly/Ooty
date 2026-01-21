
import { Mountain } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div className="flex items-center space-x-2 mb-4">
                        <Mountain className="h-6 w-6 text-accent" />
                        <span className="font-serif text-xl font-bold">NilgirisConnect</span>
                    </div>
                    <p className="text-gray-400 text-sm">Empowering sustainable tourism through technology and community participation.</p>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li>About Us</li>
                        <li>Contact</li>
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">For Tourists</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li>Book Permit</li>
                        <li>Check Status</li>
                        <li>Travel Guidelines</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Contact</h4>
                    <p className="text-gray-400 text-sm">District Tourism Office,<br />Ooty, Nilgiris - 643001<br />support@nilgirisconnect.in</p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 mt-8 map-t-8 border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                © 2026 Nilgiris Administration. All rights reserved.
            </div>
        </footer>
    )
}
