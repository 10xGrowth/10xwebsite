import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export default function FooterSection() {
    return (
        <footer className="bg-[#1F2937] text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="md:col-span-2">
                        <Link href="/initiatives/accident-free-auroville" className="flex items-center gap-2 mb-4">
                            <ShieldAlert className="h-6 w-6 text-[#4CAF50]" />
                            <span className="text-xl font-bold tracking-tight">Accident Free Auroville</span>
                        </Link>
                        <p className="text-gray-400 max-w-md">
                            A community initiative for safer mobility in Auroville. Working together to protect cyclists, pedestrians, and all road users.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-4 text-white">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="#why" className="text-gray-400 hover:text-white transition-colors">About Initiative</Link></li>
                            <li><Link href="#challenges" className="text-gray-400 hover:text-white transition-colors">Road Safety Challenges</Link></li>
                            <li><Link href="#solutions" className="text-gray-400 hover:text-white transition-colors">Solutions</Link></li>
                            <li><Link href="/#initiatives" className="text-gray-400 hover:text-white transition-colors">Back to SaSarjan</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-4 text-white">Take Action</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="https://chat.whatsapp.com/LZrcKRhVYBK2mxAMGy1to5?mode=gi_t"
                                    target="_blank"
                                    className="text-[#4CAF50] hover:text-[#81C784] font-medium transition-colors flex items-center"
                                >
                                    Join WhatsApp Community
                                </Link>
                            </li>
                            <li><Link href="#participation" className="text-gray-400 hover:text-white transition-colors">How to Help</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} Accident Free Auroville Initiative.</p>
                    <p>Phase 1: Awareness & Action</p>
                </div>
            </div>
        </footer>
    );
}
