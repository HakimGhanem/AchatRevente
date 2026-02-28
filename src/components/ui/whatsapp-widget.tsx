'use client'

import { useState, useEffect } from 'react'
import { X, MessageCircle, Send, Car } from 'lucide-react'

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '33612345678'
  const message = encodeURIComponent('Bonjour, je vous contacte depuis votre site AnisAuto.')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Popup */}
      <div
        className={`absolute bottom-20 right-0 w-[340px] bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
          isOpen
            ? 'opacity-100 visible translate-y-0 scale-100'
            : 'opacity-0 invisible translate-y-4 scale-95'
        }`}
        style={{ transformOrigin: 'bottom right' }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#25d366] to-[#128c7e] p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center">
              <Car className="w-6 h-6 text-white" />
            </div>
            <div>
              <strong className="text-white text-[15px] block">AnisAuto</strong>
              <span className="text-white/85 text-xs">Répond généralement rapidement</span>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 bg-white/15 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Body - WhatsApp style background */}
        <div 
          className="p-4 min-h-[80px]"
          style={{
            backgroundColor: '#e5ddd5',
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 50l-25-15v30z' fill='%23d4cdc5' fill-opacity='0.3'/%3E%3C/svg%3E")`,
          }}
        >
          <div className="bg-white p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl shadow-sm max-w-[85%] relative">
            <div 
              className="absolute top-0 -left-2 w-0 h-0"
              style={{
                borderStyle: 'solid',
                borderWidth: '0 8px 10px 0',
                borderColor: 'transparent white transparent transparent',
              }}
            />
            <p className="text-dark-900 text-sm leading-relaxed mb-1">
              👋 Bonjour ! Intéressé par un véhicule ? Posez-nous vos questions !
            </p>
            <span className="text-dark-400 text-[11px] block text-right">Maintenant</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#f0f2f5]">
          <a
            href={`https://wa.me/${whatsappNumber}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 bg-[#25d366] text-white rounded-full font-semibold hover:bg-[#1da851] transition-all hover:scale-[1.02]"
          >
            <span>Démarrer la conversation</span>
            <Send className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-[60px] h-[60px] rounded-full bg-gradient-to-br from-[#25d366] to-[#128c7e] flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all duration-300"
        style={{ boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)' }}
        aria-label="Contacter via WhatsApp"
      >
        {/* Pulse animation */}
        <span className="absolute inset-0 rounded-full bg-[#25d366] animate-ping opacity-30" />
        
        <MessageCircle 
          className={`w-8 h-8 text-white transition-all duration-300 absolute ${
            isOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
          }`} 
        />
        <X 
          className={`w-6 h-6 text-white transition-all duration-300 absolute ${
            isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
          }`} 
        />
      </button>
    </div>
  )
}

