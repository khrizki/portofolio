'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Role = 'user' | 'assistant';

interface Message {
  role: Role;
  content: string;
}

const INITIAL_MESSAGE: Message = {
  role: 'assistant',
  content:
    'Halo! Saya asisten AI Khairul Rizky. Tanyakan apa saja tentang pengalaman, keahlian, proyek, atau cara menghubungi saya.',
};

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, open]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.filter((m) => m.role === 'user' || m.role === 'assistant'),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const msg =
          (data as any)?.error || `Gagal mendapatkan jawaban (${res.status}).`;
        setError(msg);
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: 'Maaf, saya sedang tidak bisa merespons. Coba lagi sebentar ya.',
          },
        ]);
        return;
      }

      const reply = (data as any)?.reply?.toString?.().trim?.();
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: reply || 'Maaf, tidak ada jawaban yang bisa ditampilkan.',
        },
      ]);
    } catch {
      setError('Tidak bisa terhubung ke server.');
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Koneksi bermasalah. Silakan coba lagi.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 flex w-[min(22rem,calc(100vw-3rem))] flex-col overflow-hidden rounded-2xl border border-border bg-background-secondary/95 shadow-2xl backdrop-blur-xl"
            aria-label="Chat asisten AI"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-background-tertiary/60 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-tertiary">
                  <i className="fas fa-robot" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">Asisten AI</p>
                  <p className="text-[11px] text-text-muted">Tanya tentang Khairul</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-background-primary hover:text-text-primary"
                aria-label="Tutup chat"
              >
                <i className="fas fa-times" />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} className="max-h-80 min-h-56 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'rounded-br-md bg-accent-primary text-white'
                        : 'rounded-bl-md border border-border bg-background-primary/70 text-text-secondary'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-border bg-background-primary/70 px-4 py-3 text-sm text-text-muted">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-tertiary [animation-delay:-0.2s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-tertiary [animation-delay:-0.1s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-tertiary" />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <p className="px-4 pb-2 text-[11px] text-red-400">{error}</p>
            )}

            {/* Input */}
            <div className="border-t border-border bg-background-tertiary/30 p-3">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Ketik pertanyaan..."
                  maxLength={1000}
                  className="min-w-0 flex-1 rounded-xl border border-border bg-background-primary/70 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors focus:border-accent-primary"
                />
                <button
                  onClick={sendMessage}
                  disabled={loading || !input.trim()}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-primary text-white transition-all hover:bg-accent-secondary disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Kirim pesan"
                >
                  <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-paper-plane'} text-sm`} />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-text-muted">
                Powered by Ariaseta Router API
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-primary text-white shadow-lg shadow-accent-primary/20 transition-colors hover:bg-accent-secondary"
        aria-label={open ? 'Tutup asisten AI' : 'Buka asisten AI'}
        aria-expanded={open}
      >
        <i className={`fas ${open ? 'fa-times' : 'fa-robot'} text-lg`} />
      </motion.button>
    </>
  );
}
