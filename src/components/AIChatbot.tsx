/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import { 
  MessageSquare, X, Send, Sparkles, Trash2, 
  HelpCircle, Monitor, Ticket, Ship, RotateCcw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function AIChatbot() {
  const { 
    chatMessages, 
    sendUserChatMessage, 
    clearChat, 
    isChatbotOpen, 
    setIsChatbotOpen,
    isChatLoading,
    language 
  } = useStore();

  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "" || isChatLoading) return;
    const txt = input;
    setInput("");
    await sendUserChatMessage(txt);
  };

  const handleSuggestionClick = async (prompt: string) => {
    if (isChatLoading) return;
    await sendUserChatMessage(prompt);
  };

  // Multi-language translation labels
  const chatTranslations = {
    English: {
      title: "Assistant Intelligence",
      sub: "BenQ Store Expert Bot",
      placeholder: "Ask about monitors, orders, coupons...",
      submitting: "AI is thinking...",
      cleanChat: "Erase Chat Log",
      suggestionsHeader: "Common Inquiry Prompts",
    },
    हिन्दी: {
      title: "एआई सहायक",
      sub: "BenQ टीम एक्सपर्ट",
      placeholder: "मॉनिटर, ऑर्डर, कूपन के बारे में पूछें...",
      submitting: "एआई सोच रहा है...",
      cleanChat: "चैट मिटाएं",
      suggestionsHeader: "सहायता संकेत",
    },
    Español: {
      title: "Asistente Virtual IA",
      sub: "Experto en BenQ Store",
      placeholder: "Pregunta sobre monitores, cupones...",
      submitting: "Procesando respuesta...",
      cleanChat: "Limpiar Historial",
      suggestionsHeader: "Temas de Ayuda",
    }
  }[language];

  // Suggestions chips
  const suggestionQueries = [
    { text: "Recommend a monitor", icon: <Monitor size={12} className="text-blue-500" /> },
    { text: "Active promo coupons", icon: <Ticket size={12} className="text-amber-500" /> },
    { text: "Free delivery rules", icon: <Ship size={12} className="text-emerald-500" /> },
    { text: "Return guidelines", icon: <RotateCcw size={12} className="text-rose-500" /> }
  ];

  return (
    <>
      {/* Floating Action Launch Trigger */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsChatbotOpen(!isChatbotOpen)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="h-14 w-14 rounded-full bg-gradient-to-tr from-primary to-indigo-600 text-white shadow-2xl flex items-center justify-center relative group cursor-pointer"
        >
          {isChatbotOpen ? <X size={22} /> : <MessageSquare size={22} />}
          
          {/* Notification blue ping */}
          <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-indigo-400 border-2 border-white dark:border-slate-900 animate-ping" />
          <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-indigo-400 border-2 border-white dark:border-slate-900" />
        </motion.button>
      </div>

      {/* Floating Chat Panel overlay */}
      <AnimatePresence>
        {isChatbotOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="fixed bottom-24 right-6 w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl z-50 overflow-hidden flex flex-col h-140 max-w-[calc(100vw-2rem)]"
          >
            
            {/* Header portion */}
            <div className="bg-gradient-to-r from-primary via-blue-700 to-indigo-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 bg-white/20 rounded-xl flex items-center justify-center text-white font-medium shadow-inner animate-pulse">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="text-xs font-bold leading-non tracking-wider uppercase flex items-center gap-1.5">
                    <span>{chatTranslations.title}</span>
                    <span className="text-[9px] bg-emerald-500 text-white px-1.5 py-0.5 rounded font-black tracking-widest uppercase">LIVE</span>
                  </h3>
                  <p className="text-[10px] text-blue-105 mt-0.5">{chatTranslations.sub}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={clearChat}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-white/80 hover:text-white transition-colors"
                  title={chatTranslations.cleanChat}
                >
                  <Trash2 size={14} />
                </button>
                <button
                  onClick={() => setIsChatbotOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-white/80 hover:text-white transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Chat message listing scroll sheet */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
              {chatMessages.map((msg) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isBot ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-3.5 text-xs font-normal leading-relaxed ${
                        isBot
                          ? "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-100 dark:border-slate-700/60 shadow-sm"
                          : "bg-primary text-white shadow-md shadow-blue-500/10"
                      }`}
                    >
                      {/* Formulated text with basic simulated markdown check for lists or bold stars */}
                      <div className="space-y-1 whitespace-pre-line text-[11px] font-normal leading-relaxed">
                        {msg.text.split("\n").map((line, lIdx) => {
                          const isBullet = line.trim().startsWith("-");
                          let lineContent = isBullet ? line.trim().substring(1).trim() : line;

                          const parts = lineContent.split("**");
                          const elements = parts.map((part, pIdx) => {
                            if (pIdx % 2 === 1) {
                              return <strong key={pIdx} className="font-extrabold text-slate-900 dark:text-white">{part}</strong>;
                            }
                            return part;
                          });

                          if (isBullet) {
                            return (
                              <div key={lIdx} className="pl-4 relative my-1 text-slate-700 dark:text-slate-300">
                                <span className={`absolute left-1 top-1.5 h-1.5 w-1.5 rounded-full ${isBot ? "bg-indigo-500" : "bg-white"}`} />
                                <span>{elements}</span>
                              </div>
                            );
                          }

                          return <p key={lIdx} className={`min-h-[1rem] ${isBot ? "text-slate-700 dark:text-slate-300" : "text-white"}`}>{elements}</p>;
                        })}
                      </div>

                      <span className="block text-[8px] text-right text-slate-400 mt-1.5 font-mono">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Bot thinking indicator */}
              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 rounded-2xl p-3.5 text-xs text-slate-400 border border-slate-100 dark:border-slate-750 flex items-center gap-2 shadow-sm shrink-0">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    <span className="text-[10px] leading-none ml-1 uppercase font-bold tracking-wider">{chatTranslations.submitting}</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Prompt Suggestion Pill chips */}
            {chatMessages.length <= 2 && !isChatLoading && (
              <div className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1 justify-center sm:justify-start">
                  <HelpCircle size={11} />
                  {chatTranslations.suggestionsHeader}
                </p>
                <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start">
                  {suggestionQueries.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(chip.text)}
                      className="px-2.5 py-1.5 bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 hover:scale-103 rounded-lg border border-slate-205 dark:border-slate-700 text-[10px] font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                    >
                      {chip.icon}
                      <span>{chip.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message input submitting form */}
            <form onSubmit={handleSend} className="p-3 border-t border-slate-105 dark:border-slate-800 flex gap-2 bg-white dark:bg-slate-900 shrink-0">
              <input
                type="text"
                required
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={chatTranslations.placeholder}
                className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs dark:text-white outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-normal"
              />
              <button
                type="submit"
                disabled={isChatLoading}
                className="p-3 bg-primary text-white rounded-xl hover:bg-blue-600 disabled:bg-slate-100 dark:disabled:bg-slate-850 disabled:text-slate-400 hover:scale-105 transition-all cursor-pointer flex items-center justify-center shrink-0"
              >
                <Send size={14} />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
