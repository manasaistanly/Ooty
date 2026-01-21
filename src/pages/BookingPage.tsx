import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
import { Calendar, User, QrCode } from 'lucide-react';

export const BookingPage = () => {
    const [step, setStep] = useState(1);

    return (
        <div className="pt-24 min-h-screen bg-gray-50 pb-12">
            <div className="max-w-3xl mx-auto px-4">
                <h1 className="text-3xl font-serif font-bold text-primary mb-8 text-center">Tourist Entry Permit</h1>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {step === 1 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                            <h2 className="text-xl font-semibold mb-4 text-gray-800">1. Select Visit Details</h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Visit</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
                                        <input type="date" className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent focus:outline-none" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Entrance Gate</label>
                                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent focus:outline-none bg-white">
                                        <option>Ooty - Coonoor NH Entry</option>
                                        <option>Gudalur - Mysore Rd Entry</option>
                                        <option>Kotagiri - Mettupalayam Entry</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Time Slot</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {['08:00 - 10:00', '10:00 - 12:00', '12:00 - 14:00', '14:00 - 16:00'].map(slot => (
                                            <button key={slot} className="border border-gray-200 rounded-lg py-2 hover:bg-primary/5 focus:bg-primary/10 focus:border-primary text-sm font-medium text-gray-700 transition-colors">
                                                {slot}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <Button onClick={() => setStep(2)} className="w-full mt-4">Continue to Details</Button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                            <h2 className="text-xl font-semibold mb-4 text-gray-800">2. Visitor Information</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name (Primary Visitor)</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
                                        <input type="text" placeholder="John Doe" className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent focus:outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Number of Visitors</label>
                                    <input type="number" min="1" max="6" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent focus:outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
                                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent focus:outline-none bg-white">
                                        <option>Car (Private)</option>
                                        <option>Tourist Bus</option>
                                        <option>Two Wheeler</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-4 mt-6">
                                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
                                <Button onClick={() => setStep(3)} className="flex-1">Pay & Generate Pass</Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
                            <motion.div
                                initial={{ scale: 0 }} animate={{ scale: 1 }}
                                className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                            >
                                <QrCode className="h-10 w-10 text-green-700" />
                            </motion.div>
                            <h2 className="text-2xl font-bold text-green-800 mb-2">Permit Confirmed!</h2>
                            <p className="text-gray-600 mb-6 max-w-sm mx-auto">Your entry slot is reserved. Please show this QR code at the check-post.</p>

                            <div className="bg-white border-2 border-dashed border-gray-300 p-6 rounded-xl inline-block mb-6 shadow-sm">
                                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=NilgirisEntryPermit123" alt="Permit QR" className="mx-auto" />
                                <p className="text-xs text-gray-400 mt-4 font-mono">ID: NIL-2026-X892</p>
                            </div>

                            <div className="space-y-3 max-w-xs mx-auto">
                                <Button onClick={() => window.print()} variant="outline" className="w-full">Download PDF</Button>
                                <Button onClick={() => setStep(1)} variant="ghost" className="w-full">Book Another</Button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
