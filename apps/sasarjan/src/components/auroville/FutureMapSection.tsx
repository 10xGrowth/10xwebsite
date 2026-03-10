import { Map, MapPin, Activity, BarChart3, LockKeyhole } from 'lucide-react';

export default function FutureMapSection() {
    return (
        <section className="py-20 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="bg-[#F5F7F4] border border-gray-200 rounded-3xl p-8 md:p-16 max-w-5xl mx-auto text-center relative overflow-hidden">

                    <div className="inline-flex items-center rounded-full bg-gray-200 px-3 py-1 text-sm text-gray-600 mb-6 font-medium">
                        <LockKeyhole className="w-4 h-4 mr-2" />
                        Phase 2 placeholder
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] mb-6">Interactive Safety Map</h2>

                    <div className="flex justify-center mb-8">
                        <div className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-8 max-w-md w-full flex flex-col items-center justify-center min-h-[250px] shadow-sm">
                            <Map className="w-16 h-16 text-gray-300 mb-4" />
                            <h3 className="text-xl font-bold text-gray-400 mb-2">Coming Soon</h3>
                            <p className="text-gray-500 text-sm">We are currently gathering data to build the interactive community map.</p>
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-[#1F2937] mb-6">Future Features</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex flex-col items-center">
                            <MapPin className="w-8 h-8 text-[#81C784] mb-3" />
                            <span className="font-medium text-gray-800 tracking-tight">Live Hazard Reporting</span>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex flex-col items-center">
                            <Activity className="w-8 h-8 text-[#81C784] mb-3" />
                            <span className="font-medium text-gray-800 tracking-tight">Accident Heatmap</span>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex flex-col items-center">
                            <BarChart3 className="w-8 h-8 text-[#81C784] mb-3" />
                            <span className="font-medium text-gray-800 tracking-tight">Safety Data Dashboard</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%232E7D32\" fill-opacity=\"1\" fill-rule=\"evenodd\"%3E%3Ccircle cx=\"3\" cy=\"3\" r=\"3\"/%3E%3Ccircle cx=\"13\" cy=\"13\" r=\"3\"/%3E%3C/g%3E%3C/svg%3E')" }}></div>
        </section>
    );
}
