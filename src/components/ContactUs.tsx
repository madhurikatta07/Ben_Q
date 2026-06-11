/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { 
  Mail, Phone, MapPin, Send, HelpCircle, 
  MessageSquare, ShieldCheck, CheckCircle2, Sparkles, Clock
} from "lucide-react";
import { motion } from "motion/react";

export default function ContactUs() {
  const { setIsChatbotOpen, language } = useStore();

  // Form coordinates
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [ticketState, setTicketState] = useState<{ id: string } | null>(null);

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail || !userMessage) return;

    // Generate simulated ticket
    const ticketId = `TCK-${Math.floor(10000 + Math.random() * 90000)}`;
    setTicketState({ id: ticketId });
    setUserName("");
    setUserEmail("");
    setUserMessage("");
  };

  const contactLabels = {
    English: {
      tag: "Support Desk Available • 24/7/365",
      title: "Submit a Certified Customer Support Ticket",
      promptBtn: "Submit Registered Ticket",
      successHeader: "Ticket Submitted Successfully!",
      successBody: "An onsite customer engineer has been allocated. Anticipate email communications within 4 operational hours.",
      detailsHeader: "Headquarters Contacts"
    },
    हिन्दी: {
      tag: "सहायता डेस्क • 24/7 खुली है",
      title: "ग्राहक सहायता टिकट जमा करें",
      promptBtn: "सहायता टिकट जमा करें",
      successHeader: "टिकट सफलतापूर्वक जमा हुआ!",
      successBody: "एक सहायता इंजीनियर आवंटित कर दिया गया है। 4 घंटे के भीतर ईमेल सूचना प्राप्त करेंगे।",
      detailsHeader: "मुख्यालय संपर्क"
    },
    Español: {
      tag: "Centro de Soporte Activo • 24/7",
      title: "Enviar un Ticket de Soporte Certificado",
      promptBtn: "Enviar Ticket de Soporte",
      successHeader: "¡Ticket Enviado Exitosamente!",
      successBody: "Se ha asignado un ingeniero de soporte. Recibirás respuesta en tu correo en menos de 4 horas hábiles.",
      detailsHeader: "Sedes Regionales"
    }
  }[language];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Intro upper summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Column 1-2: Interactive ticket entry */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm">
          <div className="text-left">
            <span className="text-[10px] bg-blue-50 text-primary dark:bg-blue-350/10 dark:text-blue-300 font-extrabold tracking-widest px-3 py-1 rounded-full uppercase">
              {contactLabels.tag}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-905 dark:text-white mt-3">
              {contactLabels.title}
            </h2>
          </div>

          {ticketState ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-100 text-emerald-600 rounded-2xl space-y-3 text-left"
            >
              <div className="h-10 w-10 bg-emerald-100 dark:bg-emerald-900/60 rounded-full flex items-center justify-center text-emerald-500 shrink-0">
                <CheckCircle2 size={20} className="stroke-[2.5]" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-wider">{contactLabels.successHeader}</p>
                <p className="text-xs font-mono font-bold mt-1 text-slate-800 dark:text-slate-100">Ticket ID Key: {ticketState.id}</p>
                <p className="text-xs text-slate-550 dark:text-slate-400 mt-2 leading-relaxed">
                  {contactLabels.successBody}
                </p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmitTicket} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="text-[10px] font-bold text-slate-450 uppercase">Your Name</label>
                  <input
                    type="text"
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Aditya Sharma"
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-855 rounded-xl text-xs dark:text-white outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-450 uppercase">Email Contact</label>
                  <input
                    type="email"
                    required
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="aditya@example.com"
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-855 rounded-xl text-xs dark:text-white outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="text-left font-normal">
                <label className="text-[10px] font-bold text-slate-450 uppercase">Inquiry Message</label>
                <textarea
                  required
                  rows={4}
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  placeholder="Detail your inquiry regarding specific monitor specs, model delivery speeds, or warranty registrations..."
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-855 rounded-xl text-xs dark:text-white outline-none focus:border-primary"
                />
              </div>

              <div className="pt-2 text-left">
                <button
                  type="submit"
                  className="px-6 py-3 bg-primary hover:bg-blue-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 hover:scale-103 active:scale-97 cursor-pointer transition-all shadow-lg shadow-blue-500/10"
                >
                  <Send size={13} />
                  <span>{contactLabels.promptBtn}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Column 3: Contact coordinates details */}
        <div className="space-y-6">
          
          {/* Main Headquarters list */}
          <div className="bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-800 p-6 rounded-3xl space-y-4 shadow-sm text-left">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b pb-3 border-slate-100 dark:border-slate-800">
              <Sparkles size={14} className="text-primary" />
              {contactLabels.detailsHeader}
            </h3>

            <div className="space-y-4">
              <div className="flex gap-3 text-xs">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-white">Gurugram Core Office</h4>
                  <p className="text-slate-450 mt-1">BenQ Tower, Sector 43, Cyber City, Gurugram, India</p>
                </div>
              </div>

              <div className="flex gap-3 text-xs leading-none">
                <Mail size={16} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-880 dark:text-white">Email Helplines</h4>
                  <a href="mailto:support@benqstore.com" className="text-slate-500 hover:text-primary mt-1 block">support@benqstore.com</a>
                  <a href="mailto:corporate@benqstore.com" className="text-slate-500 hover:text-primary mt-1 block font-normal">corporate@benqstore.com</a>
                </div>
              </div>

              <div className="flex gap-3 text-xs leading-none">
                <Phone size={16} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-880 dark:text-white">Toll Free Support</h4>
                  <p className="text-slate-500 mt-1">1800-201-8899 (India standard toll free)</p>
                  <p className="text-[10px] text-slate-400 mt-1 font-normal flex items-center gap-1 leading-none">
                    <Clock size={11} />
                    Mon-Sat: 09:00 AM - 06:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick AI Help card */}
          <div className="p-6 bg-gradient-to-br from-indigo-900 to-primary text-white rounded-3xl space-y-4 shadow-lg text-left">
            <div className="space-y-1">
              <p className="text-[9px] bg-white/20 text-white font-extrabold tracking-widest px-2.5 py-0.5 rounded uppercase w-fit">Expert Assistance</p>
              <h4 className="text-xs font-black uppercase font-display select-none">Need Instant Technical Advice?</h4>
              <p className="text-[11px] text-indigo-100 font-normal leading-relaxed">
                Connect directly with our customized BenQ tech consultant bot below to compare display dimensions, review panel refresh cycles, and resolve coupon structures automatically.
              </p>
            </div>
            <button
              onClick={() => setIsChatbotOpen(true)}
              className="w-full py-2.5 bg-white text-primary text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-transform active:scale-95 cursor-pointer uppercase tracking-wider"
            >
              <MessageSquare size={13} />
              Open Assistant Chatbot
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
