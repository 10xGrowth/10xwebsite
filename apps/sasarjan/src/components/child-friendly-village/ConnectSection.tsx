import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';

const WHATSAPP_LINK =
    'https://wa.me/919820020753?text=I%20am%20interested%20in%20the%20Child%20Friendly%20Village%20initiative%20and%20would%20like%20to%20know%20more.';

export default function ConnectSection() {
    return (
        <section className="py-24 bg-[#1F2937] text-white">
            <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
                <div className="inline-flex items-center rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3 py-1 text-sm text-[#FCD34D] mb-8">
                    <span className="flex h-2 w-2 rounded-full bg-[#F59E0B] mr-2"></span>
                    Join the Movement
                </div>

                <h2 className="text-3xl md:text-4xl font-bold mb-5">
                    Ready to make your village <span className="text-[#F59E0B]">child friendly</span>?
                </h2>

                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                    Whether you represent a village, an organisation, or simply care about children — your participation matters.
                    Reach out, share your context, and let's find the right entry point together.
                </p>
                <p className="text-gray-400 text-base leading-relaxed mb-10">
                    This is not a top-down programme. It is a co-created commitment — one village, one family, one child at a time.
                    Every person who joins strengthens the network. Every action, however small, adds up.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-[#1ebe5a] hover:shadow-xl transition-all duration-300"
                    >
                        <MessageCircle className="h-5 w-5" />
                        Connect on WhatsApp
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>

                <p className="mt-6 text-gray-500 text-sm">
                    Message{' '}
                    <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F59E0B] hover:underline"
                    >
                        +91 98200 20753
                    </a>{' '}
                    to connect with the SaSarjan team coordinating this initiative.
                </p>
            </div>
        </section>
    );
}
