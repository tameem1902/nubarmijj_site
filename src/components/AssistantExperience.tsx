import React, { useEffect, useRef, useState } from 'react';
import {
  Brain,
  ExternalLink,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/knowledgeBase';
import { buildWhatsAppLink, createInitialGreeting, generateVerifiedAIResponse } from '../engine/aiEngine';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedData } from '../i18n/translations';
import type { ChatMessage, MascotState, VisitorMemory } from '../types';
import { Mascot3D } from './Mascot3D';

interface AssistantConsoleProps {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  memory: VisitorMemory;
  setMemory: (m: VisitorMemory) => void;
  mascotState: MascotState;
  setMascotState: (s: MascotState) => void;
  mode: 'page' | 'drawer';
  onClose?: () => void;
  pendingPrompt?: string | null;
  onConsumedPrompt?: () => void;
}

function renderFormattedText(text: string): React.ReactNode {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return (
      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={j} className="font-semibold text-white">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('*') && part.endsWith('*')) {
            return (
              <em key={j} className="italic text-[#DCE3EF]">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <React.Fragment key={j}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

export const AssistantConsole: React.FC<AssistantConsoleProps> = ({
  messages,
  setMessages,
  memory,
  setMemory,
  mascotState,
  setMascotState,
  mode,
  onClose,
  pendingPrompt,
  onConsumedPrompt,
}) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: clean,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => {
      const base = prev.length > 0 ? prev : [createInitialGreeting(memory, lang)];
      return [...base, userMsg];
    });
    setInput('');
    setIsTyping(true);
    setMascotState('THINKING');

    window.setTimeout(() => {
      setMascotState('TYPING');
      window.setTimeout(() => {
        const reply = generateVerifiedAIResponse(clean, memory, lang);
        setMemory(reply.updatedMemory);
        setMessages((prev) => [...prev, reply.message]);
        setIsTyping(false);
        setMascotState(reply.mascotState);

        window.setTimeout(() => {
          setMascotState('IDLE');
        }, 3200);
      }, 450);
    }, 550);
  };

  useEffect(() => {
    if (pendingPrompt && pendingPrompt.trim()) {
      const timer = window.setTimeout(() => {
        sendMessage(pendingPrompt);
        onConsumedPrompt?.();
      }, 0);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt]);

  const stateBadges: MascotState[] = [
    'IDLE',
    'GREETING',
    'LISTENING',
    'THINKING',
    'TYPING',
    'SPEAKING',
    'HAPPY',
    'ATTENTION',
    'GOODBYE',
  ];

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border border-[#246BCE]/40 bg-[#080D19]/95 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl ${
        mode === 'drawer' ? 'h-[560px] w-[92vw] max-w-[430px]' : 'h-[660px] w-full'
      }`}
    >
      <div className="flex items-center justify-between border-b border-[#DCE3EF]/12 bg-[#101A2D]/90 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center rounded-xl bg-[#080D19] border border-[#246BCE]/40 p-1">
            <Mascot3D state={mascotState} size={mode === 'drawer' ? 56 : 72} interactive={false} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-display text-sm font-bold text-white">{data.assistantUi.title}</h4>
              <span className="h-2 w-2 rounded-full bg-[#246BCE] animate-pulse" />
            </div>
            <p className="font-mono text-[10px] tracking-wider text-[#246BCE] uppercase">
              {data.assistantUi.stateLabel}: {mascotState} • {data.assistantUi.verifiedKb}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            title="Open WhatsApp (+20 109 791 2642)"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#246BCE]/20 border border-[#246BCE]/50 px-3 py-1.5 font-mono text-[10px] text-white hover:bg-[#246BCE] transition"
          >
            <MessageCircle className="h-3 w-3" />
            {data.assistantUi.whatsappBtn}
          </a>
          {onClose && (
            <button
              type="button"
              onClick={() => {
                setMascotState('GOODBYE');
                window.setTimeout(onClose, 260);
              }}
              aria-label="Close AI Assistant"
              className="rounded-lg p-1.5 text-[#DCE3EF]/70 hover:bg-[#080D19] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {(memory.businessType || memory.challenges.length > 0 || memory.interestedServices.length > 0) && (
        <div className="flex flex-wrap items-center gap-2 border-b border-[#DCE3EF]/10 bg-[#080D19] px-4 py-2 text-[11px] text-[#DCE3EF]/80">
          <Brain className="h-3.5 w-3.5 text-[#246BCE] shrink-0" />
          <span className="font-mono text-[10px] uppercase text-[#246BCE]">{data.assistantUi.sessionMemory}</span>
          {memory.businessType && (
            <span className="rounded bg-[#101A2D] px-2 py-0.5 border border-[#DCE3EF]/15 text-white">
              {memory.businessType}
            </span>
          )}
          {memory.challenges.slice(0, 2).map((c) => (
            <span key={c} className="rounded bg-[#101A2D] px-2 py-0.5 border border-[#246BCE]/30 truncate max-w-[190px]">
              {c}
            </span>
          ))}
        </div>
      )}

      {mode === 'page' && (
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#DCE3EF]/10 bg-[#101A2D]/40 px-4 py-2">
          <span className="font-mono text-[10px] text-[#DCE3EF]/60 uppercase me-1 shrink-0">
            {data.assistantUi.testStates}
          </span>
          {stateBadges.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setMascotState(st)}
              className={`rounded px-2 py-0.5 font-mono text-[10px] transition shrink-0 cursor-pointer ${
                mascotState === st
                  ? 'bg-[#246BCE] text-white'
                  : 'bg-[#080D19] text-[#DCE3EF]/65 hover:text-white border border-[#DCE3EF]/10'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs md:text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-[#246BCE] text-white rounded-ee-sm'
                  : 'bg-[#101A2D] text-[#DCE3EF] border border-[#DCE3EF]/12 rounded-es-sm'
              }`}
            >
              {renderFormattedText(msg.content)}

              {msg.showContactCard && (
                <div className="mt-3 rounded-xl border border-[#246BCE]/50 bg-[#080D19]/90 p-3 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[10px] uppercase text-[#246BCE]">
                      {data.assistantUi.officialChannels}
                    </span>
                    <span className="text-[#DCE3EF] font-mono" dir="ltr">
                      {COMPANY_INFO.phoneDisplay}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#DCE3EF]/75">{data.assistantUi.whatsappNotice}</p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppLink(msg.whatsappPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#246BCE] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2d77de] transition"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {data.assistantUi.openWhatsappNow}
                    </a>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3EF]/25 px-3.5 py-2 text-xs text-[#DCE3EF] hover:border-[#246BCE] hover:text-white transition"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {data.assistantUi.callLabel} <span dir="ltr">{COMPANY_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {msg.role === 'assistant' && msg.quickReplies && msg.quickReplies.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                {msg.quickReplies.map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    onClick={() => sendMessage(qr)}
                    className="rounded-full border border-[#246BCE]/40 bg-[#101A2D]/80 px-3 py-1 text-[11px] text-[#DCE3EF] hover:bg-[#246BCE] hover:text-white transition cursor-pointer"
                  >
                    {qr}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-[#DCE3EF]/70">
            <div className="rounded-2xl bg-[#101A2D] border border-[#DCE3EF]/12 px-4 py-2.5 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#246BCE] animate-bounce" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#246BCE] animate-bounce [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#246BCE] animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="border-t border-[#DCE3EF]/12 bg-[#101A2D]/70 p-3 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onFocus={() => setMascotState('LISTENING')}
          onBlur={() => !isTyping && setMascotState('IDLE')}
          onChange={(e) => setInput(e.target.value)}
          placeholder={data.assistantUi.placeholder}
          className="flex-1 rounded-xl border border-[#DCE3EF]/15 bg-[#080D19] px-3.5 py-2.5 text-xs md:text-sm text-white placeholder-[#DCE3EF]/40 focus:border-[#246BCE] focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          aria-label="Send message"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#246BCE] text-white transition hover:bg-[#2d77de] disabled:opacity-40 cursor-pointer"
        >
          <Send className="h-4 w-4 rtl:rotate-180" />
        </button>
      </form>
    </div>
  );
};

interface FloatingMascotLauncherProps {
  isOpen: boolean;
  onToggle: () => void;
  mascotState: MascotState;
  attentionMessage: string | null;
  onDismissAttention: () => void;
}

export const FloatingMascotLauncher: React.FC<FloatingMascotLauncherProps> = ({
  isOpen,
  onToggle,
  mascotState,
  attentionMessage,
  onDismissAttention,
}) => {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);

  if (isOpen) return null;

  return (
    <div className="fixed bottom-5 end-5 z-50 flex flex-col items-end gap-2">
      {attentionMessage && (
        <div className="max-w-[260px] rounded-2xl border border-[#246BCE]/50 bg-[#101A2D]/95 p-3 shadow-2xl backdrop-blur-md text-xs text-[#DCE3EF]">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[#246BCE] font-mono text-[10px] uppercase">
              <Sparkles className="h-3 w-3" />
              {data.assistantUi.tipLabel}
            </div>
            <button
              type="button"
              onClick={onDismissAttention}
              aria-label="Dismiss tip"
              className="text-[#DCE3EF]/50 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1 leading-relaxed text-white">{attentionMessage}</p>
        </div>
      )}

      <button
        type="button"
        onClick={onToggle}
        aria-label="Open NUBARMIJ 3D AI Mascot Assistant"
        className="group relative flex items-center justify-center rounded-full border border-[#246BCE]/60 bg-[#080D19]/90 p-1 shadow-[0_14px_40px_rgba(36,107,206,0.45)] backdrop-blur-md transition-transform duration-300 hover:scale-105 cursor-pointer"
      >
        <span className="pointer-events-none absolute -inset-1 rounded-full bg-[#246BCE]/20 blur-md group-hover:bg-[#246BCE]/35 transition" />
        <Mascot3D state={mascotState} size={86} interactive />
        <span className="absolute -top-1 -start-1 rounded-full bg-[#246BCE] px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white shadow">
          AI
        </span>
      </button>
    </div>
  );
};
