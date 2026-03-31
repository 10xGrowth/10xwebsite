'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatWidget as SharedChatWidget } from '@platform/llm';
import { chatConfig } from '@/chat-config';
import { MessageSquare, X } from 'lucide-react';
import { playfair, inter } from '@/data/fonts';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className={`fixed bottom-8 right-8 z-[100] ${inter.className}`}>
      {/* Premium Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 bg-gradient-to-r from-[#FF6B6B] to-[#E8507A] rounded-full flex items-center justify-center text-white shadow-2xl overflow-hidden group border border-white/10"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <X className="w-8 h-8" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <MessageSquare className="w-8 h-8" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Animated Glow Halo */}
        <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        <div className="absolute inset-0 rounded-full bg-[#FF6B6B] opacity-0 group-hover:opacity-10 scale-150 blur-xl transition-all duration-500" />
      </motion.button>

      {/* Pulse Ripple Effect */}
      {!isOpen && (
        <span className="absolute inset-0 -z-10 rounded-full bg-[#FF6B6B]/20 animate-ping pointer-events-none" />
      )}

      {/* Custom Chat Window Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="absolute bottom-20 right-0 w-[400px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[calc(100vh-8rem)] rounded-[2rem] overflow-hidden shadow-[0_0_50px_-12px_rgba(255,107,107,0.4)] border border-white/10 bg-[#1A1040]/30 backdrop-blur-3xl"
          >
            {/* Header Overlay to match theme */}
            <div className="absolute inset-0 z-[0] bg-gradient-to-br from-[#FF6B6B]/10 via-transparent to-[#00D4AA]/5 pointer-events-none" />
            
            <div className="relative z-10 w-full h-full flex flex-col">
              <SharedChatWidget config={chatConfig} variant="inline" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Global Styles for the shared widget internal UI */}
      <style jsx global>{`
        .platform-chat-widget {
          background: transparent !important;
          --chat-primary: #FF6B6B !important;
          --chat-bg: transparent !important;
          --chat-text: #F5F0FF !important;
          --chat-muted: #B8B0D8 !important;
          height: 100% !important;
          font-family: inherit !important;
        }
        .platform-chat-header {
          display: none !important;
        }
        .platform-chat-input-container {
          background: rgba(255, 255, 255, 0.05) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          margin: 1.5rem !important;
          border-radius: 1.25rem !important;
          backdrop-blur: 10px !important;
        }
        .platform-chat-message-user {
          background: linear-gradient(135deg, #FF6B6B, #E8507A) !important;
          color: white !important;
          border-radius: 1.25rem 1.25rem 0 1.25rem !important;
        }
        .platform-chat-message-bot {
          background: rgba(255, 255, 255, 0.05) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          color: #F5F0FF !important;
          border-radius: 1.25rem 1.25rem 1.25rem 0 !important;
        }
      `}</style>
    </div>
  );
}
