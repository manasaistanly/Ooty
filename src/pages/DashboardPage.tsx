
import { Activity, Users, CloudRain, AlertTriangle } from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, sub, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex items-start justify-between mb-4">
            <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
            </div>
            <div className={`p-2 rounded-lg ${color.replace('text-', 'bg-').replace('600', '100').replace('500', '100')}`}>
                <Icon className={`h-5 w-5 ${color}`} />
            </div>
        </div>
        <p className={`text-xs ${color.includes('green') ? 'text-green-600' : color.includes('red') ? 'text-red-600' : 'text-gray-500'}`}>{sub}</p>
    </div>
);

export const DashboardPage = () => {
    return (
        <div className="pt-24 min-h-screen bg-gray-50 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 font-serif">Live Control Center</h1>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium flex items-center shadow-sm border border-green-200">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                            System Active • Ooty Sector
                        </span>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard icon={Users} title="Current Visitors" value="12,450" sub="▲ 12% vs last hour" color="text-blue-600" />
                    <StatCard icon={Activity} title="Capacity Util" value="78%" sub="⚠ Approaching limit (85%)" color="text-orange-500" />
                    <StatCard icon={CloudRain} title="AQI Level" value="45" sub="✔ Good Air Quality" color="text-green-600" />
                    <StatCard icon={AlertTriangle} title="Active Alerts" value="2" sub="Traffic congestion: Ooty Lake" color="text-red-600" />
                </div>

                {/* Main Content Info */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96 flex flex-col">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">Real-time Traffic Density</h3>
                            <div className="flex gap-2 text-xs">
                                <span className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>Low</span>
                                <span className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-1"></span>Med</span>
                                <span className="flex items-center"><span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>High</span>
                            </div>
                        </div>
                        <div className="flex-1 bg-gray-100 rounded-lg flex items-center justify-center relative overflow-hidden group">
                            {/* Mock Map Background */}
                            <div className="absolute inset-0 bg-cover bg-center opacity-40 grayscale group-hover:grayscale-0 transition-all duration-500" style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Nilgiris_district_map.svg/1200px-Nilgiris_district_map.svg.png")' }}></div>
                            <div className="relative z-10 text-gray-500 bg-white/80 p-4 rounded-lg backdrop-blur-sm text-sm border border-gray-200 shadow-sm">
                                Interactive Map Visualization Loaded<br />
                                <span className="text-xs text-gray-400 block mt-1 text-center">(Live data feed connected)</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">System Alerts</h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer border border-transparent hover:border-gray-200">
                                    <div className="mt-1"><AlertTriangle className="h-4 w-4 text-orange-500" /></div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">High Traffic Warning</p>
                                        <p className="text-xs text-gray-500">Sector 4 (Botanical Garden Rd) is at 90% capacity.</p>
                                        <p className="text-xs text-gray-400 mt-1">2 mins ago</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
