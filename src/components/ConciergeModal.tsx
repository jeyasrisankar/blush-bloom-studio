import { useEffect, useState } from 'react';
import { Send, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

interface ConciergeModalProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_TOPICS = [
  'Bridal party suite availability',
  'Gift certificate enquiry',
  'Skincare consultation advice',
] as const;

export function ConciergeModal({ open, onClose }: ConciergeModalProps) {
  const [text, setText] = useState('');
  const [sentMessages, setSentMessages] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSend = (msg: string) => {
    const trimmed = msg.trim();
    if (!trimmed) return;
    setSentMessages((prev) => [...prev, trimmed]);
    setText('');
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-4 bg-deep-warm-brown/50 backdrop-blur-[2px] animate-atelier-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="concierge-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-warm-ivory rounded-3xl border border-champagne-gold/65 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-deep-warm-brown text-white px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h3 id="concierge-modal-title" className="font-headline text-xl font-medium">
              Studio Concierge
            </h3>
            <p className="font-body text-xs text-blush-pink tabular-nums">
              {STUDIO_CONTACT.phone}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close concierge chat"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Conversation Body */}
        <div className="p-5 flex flex-col gap-3 max-h-80 overflow-y-auto">
          <div className="rounded-2xl rounded-tl-sm bg-white border border-champagne-gold/40 p-3.5 max-w-[88%]">
            <p className="font-body text-xs leading-relaxed text-deep-warm-brown">
              Welcome to Blush &amp; Bloom Studio. How may our concierge assist with your upcoming
              visit?
            </p>
          </div>

          {sentMessages.map((msg, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <div className="self-end rounded-2xl rounded-tr-sm bg-deep-warm-brown text-white p-3.5 max-w-[85%]">
                <p className="font-body text-xs leading-relaxed">{msg}</p>
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-blush-pink/75 border border-champagne-gold/45 p-3.5 max-w-[88%]">
                <p className="font-body text-xs leading-relaxed text-deep-warm-brown">
                  Thank you for reaching out. Our concierge has noted your message and can also
                  reserve your preferred slot through the booking form below.
                </p>
              </div>
            </div>
          ))}

          {sentMessages.length === 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleSend(topic)}
                  className="px-3.5 py-1.5 rounded-full bg-blush-pink/70 border border-champagne-gold/45 font-body text-xs text-deep-warm-brown hover:bg-blush-pink transition-colors cursor-pointer"
                >
                  {topic}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(text);
          }}
          className="p-4 bg-white border-t border-champagne-gold/30 flex items-center gap-2"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a message to our concierge..."
            className="flex-1 rounded-full px-4 py-2.5 bg-warm-ivory border border-outline-soft focus:border-champagne-gold focus:outline-none font-body text-xs text-deep-warm-brown"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="w-10 h-10 rounded-full bg-deep-warm-brown text-white flex items-center justify-center hover:bg-rose-deep transition-colors shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
